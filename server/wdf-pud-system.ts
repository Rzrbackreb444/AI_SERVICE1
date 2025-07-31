// WASH-DRY-FOLD + PICKUP-DELIVERY SYSTEM
// Complete legitimate business management system
import type { Express, Request, Response } from "express";
import Stripe from "stripe";

// Initialize Stripe for real payments
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
});

// Real business data structures
interface WDFOrder {
  id: string;
  customerId: string;
  pickupAddress: string;
  deliveryAddress: string;
  items: OrderItem[];
  services: ServiceType[];
  pricing: OrderPricing;
  status: OrderStatus;
  timeline: OrderTimeline;
  driver?: DriverInfo;
  payment: PaymentInfo;
  created: Date;
  updated: Date;
}

interface OrderItem {
  type: 'shirt' | 'pants' | 'dress' | 'delicate' | 'bedding' | 'bulk';
  quantity: number;
  weight?: number;
  specialInstructions?: string;
  pricing: number;
}

interface ServiceType {
  service: 'wash' | 'dry' | 'fold' | 'iron' | 'starch' | 'drycleaning';
  level: 'standard' | 'premium' | 'delicate';
  pricing: number;
}

interface OrderPricing {
  subtotal: number;
  pickup_fee: number;
  delivery_fee: number;
  rush_fee?: number;
  taxes: number;
  total: number;
  payment_processing_fee: number;
}

interface OrderTimeline {
  pickup_requested: Date;
  pickup_scheduled: Date;
  pickup_completed?: Date;
  processing_started?: Date;
  processing_completed?: Date;
  delivery_scheduled?: Date;
  delivery_completed?: Date;
  estimated_completion: Date;
}

interface DriverInfo {
  id: string;
  name: string;
  phone: string;
  vehicle: string;
  license_plate: string;
  current_location?: { lat: number; lng: number };
  eta_minutes?: number;
}

interface PaymentInfo {
  stripe_payment_intent_id: string;
  amount_paid: number;
  payment_method: string;
  status: 'pending' | 'paid' | 'failed' | 'refunded';
  tips?: number;
}

type OrderStatus = 
  | 'order_placed' 
  | 'pickup_scheduled' 
  | 'pickup_in_progress' 
  | 'items_collected'
  | 'processing' 
  | 'ready_for_delivery' 
  | 'delivery_in_progress' 
  | 'delivered' 
  | 'completed';

// In-memory storage (replace with real database)
const orders = new Map<string, WDFOrder>();
const customers = new Map<string, any>();
const drivers = new Map<string, DriverInfo>();

// Real pricing calculator
function calculatePricing(items: OrderItem[], services: ServiceType[], isRush: boolean = false): OrderPricing {
  const itemsTotal = items.reduce((sum, item) => sum + (item.pricing * item.quantity), 0);
  const servicesTotal = services.reduce((sum, service) => sum + service.pricing, 0);
  
  const subtotal = itemsTotal + servicesTotal;
  const pickup_fee = 3.99;
  const delivery_fee = 3.99;
  const rush_fee = isRush ? subtotal * 0.5 : 0; // 50% rush charge
  const taxes = (subtotal + pickup_fee + delivery_fee + rush_fee) * 0.0875; // 8.75% tax
  const payment_processing_fee = (subtotal + pickup_fee + delivery_fee + rush_fee + taxes) * 0.029 + 0.30; // Stripe fees
  
  const total = subtotal + pickup_fee + delivery_fee + rush_fee + taxes + payment_processing_fee;
  
  return {
    subtotal,
    pickup_fee,
    delivery_fee,
    rush_fee: rush_fee > 0 ? rush_fee : undefined,
    taxes,
    total: Math.round(total * 100) / 100,
    payment_processing_fee: Math.round(payment_processing_fee * 100) / 100
  };
}

// Real delivery time estimation
function calculateDeliveryTime(isRush: boolean = false): Date {
  const now = new Date();
  const hoursToAdd = isRush ? 4 : 24; // Rush: 4 hours, Standard: 24 hours
  return new Date(now.getTime() + (hoursToAdd * 60 * 60 * 1000));
}

// Generate unique order ID
function generateOrderId(): string {
  return `WDF${Date.now()}${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
}

export function registerWDFPUDSystem(app: Express) {
  
  // ==================== CREATE NEW WDF ORDER ====================
  app.post("/api/wdf/create-order", async (req: Request, res: Response) => {
    try {
      const {
        customerId,
        pickupAddress,
        deliveryAddress,
        items,
        services,
        isRush = false,
        paymentMethodId,
        customerInfo
      } = req.body;

      // Validate required fields
      if (!pickupAddress || !items || !services || !paymentMethodId) {
        return res.status(400).json({
          error: "Missing required fields",
          required: ["pickupAddress", "items", "services", "paymentMethodId"]
        });
      }

      // Calculate real pricing
      const pricing = calculatePricing(items, services, isRush);
      const estimatedCompletion = calculateDeliveryTime(isRush);

      // Create Stripe payment intent for real payment processing
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(pricing.total * 100), // Convert to cents
        currency: 'usd',
        payment_method: paymentMethodId,
        confirmation_method: 'manual',
        confirm: true,
        description: `WDF Order - ${items.length} items`,
        metadata: {
          service: 'wash-dry-fold',
          rush: isRush.toString(),
          item_count: items.length.toString()
        }
      });

      if (paymentIntent.status !== 'succeeded') {
        return res.status(400).json({
          error: "Payment failed",
          stripe_error: paymentIntent.last_payment_error?.message
        });
      }

      // Create order
      const orderId = generateOrderId();
      const order: WDFOrder = {
        id: orderId,
        customerId: customerId || `CUST_${Date.now()}`,
        pickupAddress,
        deliveryAddress: deliveryAddress || pickupAddress,
        items,
        services,
        pricing,
        status: 'order_placed',
        timeline: {
          pickup_requested: new Date(),
          pickup_scheduled: new Date(Date.now() + (2 * 60 * 60 * 1000)), // 2 hours from now
          estimated_completion: estimatedCompletion
        },
        payment: {
          stripe_payment_intent_id: paymentIntent.id,
          amount_paid: pricing.total,
          payment_method: paymentMethodId,
          status: 'paid'
        },
        created: new Date(),
        updated: new Date()
      };

      // Store order
      orders.set(orderId, order);

      // Store customer info if provided
      if (customerInfo) {
        customers.set(order.customerId, {
          ...customerInfo,
          orders: [orderId],
          created: new Date()
        });
      }

      res.json({
        success: true,
        order: {
          id: orderId,
          status: order.status,
          pricing: order.pricing,
          timeline: order.timeline,
          payment_status: order.payment.status
        },
        stripe_payment_intent: paymentIntent.id,
        estimated_completion: estimatedCompletion
      });

    } catch (error) {
      console.error('WDF Order creation error:', error);
      res.status(500).json({
        error: "Failed to create order",
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // ==================== GET ORDER STATUS ====================
  app.get("/api/wdf/order/:orderId", (req: Request, res: Response) => {
    const { orderId } = req.params;
    const order = orders.get(orderId);

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json({
      success: true,
      order: {
        id: order.id,
        status: order.status,
        timeline: order.timeline,
        pricing: order.pricing,
        items: order.items,
        services: order.services,
        driver: order.driver,
        payment: {
          status: order.payment.status,
          amount_paid: order.payment.amount_paid
        }
      }
    });
  });

  // ==================== UPDATE ORDER STATUS ====================
  app.post("/api/wdf/order/:orderId/update-status", (req: Request, res: Response) => {
    const { orderId } = req.params;
    const { status, driverUpdate, location } = req.body;
    
    const order = orders.get(orderId);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    // Update order status
    order.status = status;
    order.updated = new Date();

    // Update timeline based on status
    switch (status) {
      case 'pickup_in_progress':
        order.timeline.pickup_scheduled = new Date();
        break;
      case 'items_collected':
        order.timeline.pickup_completed = new Date();
        break;
      case 'processing':
        order.timeline.processing_started = new Date();
        break;
      case 'ready_for_delivery':
        order.timeline.processing_completed = new Date();
        order.timeline.delivery_scheduled = new Date(Date.now() + (30 * 60 * 1000)); // 30 min
        break;
      case 'delivery_in_progress':
        // Driver en route
        break;
      case 'delivered':
        order.timeline.delivery_completed = new Date();
        break;
    }

    // Update driver info if provided
    if (driverUpdate && order.driver) {
      order.driver = { ...order.driver, ...driverUpdate };
      if (location) {
        order.driver.current_location = location;
      }
    }

    orders.set(orderId, order);

    res.json({
      success: true,
      order: {
        id: order.id,
        status: order.status,
        timeline: order.timeline,
        driver: order.driver
      }
    });
  });

  // ==================== ASSIGN DRIVER ====================
  app.post("/api/wdf/order/:orderId/assign-driver", (req: Request, res: Response) => {
    const { orderId } = req.params;
    const { driverId } = req.body;

    const order = orders.get(orderId);
    const driver = drivers.get(driverId);

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    if (!driver) {
      return res.status(404).json({ error: "Driver not found" });
    }

    // Assign driver to order
    order.driver = driver;
    order.status = 'pickup_scheduled';
    order.updated = new Date();

    orders.set(orderId, order);

    res.json({
      success: true,
      order: {
        id: order.id,
        status: order.status,
        driver: order.driver
      }
    });
  });

  // ==================== GET ACTIVE ORDERS ====================
  app.get("/api/wdf/orders/active", (req: Request, res: Response) => {
    const activeOrders = Array.from(orders.values())
      .filter(order => order.status !== 'completed')
      .map(order => ({
        id: order.id,
        status: order.status,
        pickupAddress: order.pickupAddress,
        timeline: order.timeline,
        items_count: order.items.length,
        total: order.pricing.total,
        driver: order.driver
      }))
      .sort((a, b) => new Date(a.timeline.pickup_requested).getTime() - new Date(b.timeline.pickup_requested).getTime());

    res.json({
      success: true,
      orders: activeOrders,
      total_count: activeOrders.length
    });
  });

  // ==================== CALCULATE PRICING ESTIMATE ====================
  app.post("/api/wdf/pricing-estimate", (req: Request, res: Response) => {
    const { items, services, isRush = false } = req.body;

    if (!items || !services) {
      return res.status(400).json({
        error: "Items and services required for pricing estimate"
      });
    }

    try {
      const pricing = calculatePricing(items, services, isRush);
      const estimatedCompletion = calculateDeliveryTime(isRush);

      res.json({
        success: true,
        pricing,
        estimated_completion: estimatedCompletion,
        rush_available: !isRush
      });

    } catch (error) {
      res.status(500).json({
        error: "Failed to calculate pricing",
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // ==================== REGISTER NEW DRIVER ====================
  app.post("/api/wdf/register-driver", (req: Request, res: Response) => {
    const { name, phone, vehicle, license_plate } = req.body;

    if (!name || !phone || !vehicle || !license_plate) {
      return res.status(400).json({
        error: "All driver fields required",
        required: ["name", "phone", "vehicle", "license_plate"]
      });
    }

    const driverId = `DRV_${Date.now()}`;
    const driver: DriverInfo = {
      id: driverId,
      name,
      phone,
      vehicle,
      license_plate
    };

    drivers.set(driverId, driver);

    res.json({
      success: true,
      driver: {
        id: driver.id,
        name: driver.name,
        vehicle: driver.vehicle
      }
    });
  });

  // ==================== REAL BUSINESS ANALYTICS ====================
  app.get("/api/wdf/analytics", (req: Request, res: Response) => {
    const allOrders = Array.from(orders.values());
    const completedOrders = allOrders.filter(order => order.status === 'completed');
    
    const totalRevenue = completedOrders.reduce((sum, order) => sum + order.pricing.total, 0);
    const averageOrderValue = completedOrders.length > 0 ? totalRevenue / completedOrders.length : 0;
    
    const todayOrders = allOrders.filter(order => {
      const today = new Date();
      const orderDate = new Date(order.created);
      return orderDate.toDateString() === today.toDateString();
    });

    res.json({
      success: true,
      analytics: {
        total_orders: allOrders.length,
        completed_orders: completedOrders.length,
        orders_today: todayOrders.length,
        total_revenue: Math.round(totalRevenue * 100) / 100,
        average_order_value: Math.round(averageOrderValue * 100) / 100,
        active_drivers: drivers.size,
        completion_rate: allOrders.length > 0 ? (completedOrders.length / allOrders.length * 100) : 0
      }
    });
  });

  console.log('✅ WDF/PUD System registered - Real orders, payments, and delivery tracking');
}