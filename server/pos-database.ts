import { db } from "./db";
import { customers, machines, transactions, type Customer, type InsertCustomer, type Machine, type Transaction, type InsertTransaction } from "@shared/schema";
import { eq, desc, and, gte, sql } from "drizzle-orm";
import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  console.warn('STRIPE_SECRET_KEY not found - payment processing disabled');
}

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

export class POSDatabase {
  // STRIPE PAYMENT PROCESSING
  static async processPayment(paymentData: {
    total: number;
    customerId?: string;
    customerEmail?: string;
    items: Array<{name: string; price: number; quantity: number; machineId?: string}>;
    machineAssignments?: string[];
    notes?: string;
  }) {
    if (!stripe) {
      throw new Error('Stripe not configured - payment processing unavailable');
    }

    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(paymentData.total * 100),
        currency: 'usd',
        automatic_payment_methods: {
          enabled: true,
        },
        metadata: {
          customerId: paymentData.customerId || 'guest',
          customerEmail: paymentData.customerEmail || '',
          machineIds: JSON.stringify(paymentData.machineAssignments || []),
          items: JSON.stringify(paymentData.items)
        }
      });

      const transaction = await this.createTransaction({
        ...paymentData,
        paymentIntentId: paymentIntent.id,
        status: 'pending' as const
      });

      return {
        success: true,
        clientSecret: paymentIntent.client_secret,
        transaction,
        paymentIntentId: paymentIntent.id
      };

    } catch (error: any) {
      console.error('Payment processing error:', error);
      throw new Error(`Payment failed: ${error.message}`);
    }
  }

  static async confirmPayment(paymentIntentId: string) {
    if (!stripe) {
      throw new Error('Stripe not configured');
    }

    try {
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      
      if (paymentIntent.status === 'succeeded') {
        const [transaction] = await db
          .update(transactions)
          .set({ status: 'completed' })
          .where(eq(transactions.paymentIntentId, paymentIntentId))
          .returning();
        
        if (transaction) {
          const machineIds = transaction.machineAssignments as string[];
          if (machineIds && machineIds.length > 0) {
            await this.assignMachines(machineIds, transaction.id);
          }

          if (transaction.customerId) {
            await this.updateCustomerLoyalty(transaction.customerId, Number(transaction.total));
          }

          return {
            success: true,
            transaction
          };
        }
      }

      return {
        success: false,
        error: 'Payment not confirmed'
      };

    } catch (error: any) {
      console.error('Payment confirmation error:', error);
      throw new Error(`Payment confirmation failed: ${error.message}`);
    }
  }

  // DATABASE TRANSACTION OPERATIONS
  static async createTransaction(data: {
    total: number;
    customerId?: string;
    customerEmail?: string;
    items: Array<{name: string; price: number; quantity: number; machineId?: string}>;
    machineAssignments?: string[];
    paymentIntentId?: string;
    status: 'pending' | 'completed' | 'failed';
    notes?: string;
  }): Promise<Transaction> {
    const subtotal = data.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.0875 * 100) / 100;
    
    let customerName;
    if (data.customerId) {
      const [customer] = await db.select().from(customers).where(eq(customers.id, data.customerId));
      if (customer) {
        customerName = `${customer.firstName} ${customer.lastName}`;
      }
    }

    const transactionData: InsertTransaction = {
      id: `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      customerId: data.customerId || null,
      customerName,
      items: data.items,
      subtotal: subtotal.toString(),
      tax: tax.toString(),
      total: data.total.toString(),
      paymentMethod: 'card',
      paymentIntentId: data.paymentIntentId,
      status: data.status,
      machineAssignments: data.machineAssignments || [],
      receiptNumber: `RCP-${Date.now()}`,
      notes: data.notes
    };

    const [transaction] = await db.insert(transactions).values(transactionData).returning();
    return transaction;
  }

  // CUSTOMER MANAGEMENT
  static async createCustomer(customerData: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
  }): Promise<Customer> {
    const existingCustomer = await db.select().from(customers).where(eq(customers.email, customerData.email)).limit(1);
    if (existingCustomer.length > 0) {
      throw new Error('Customer with this email already exists');
    }

    const newCustomer: InsertCustomer = {
      firstName: customerData.firstName.trim(),
      lastName: customerData.lastName.trim(),
      email: customerData.email.toLowerCase().trim(),
      phone: customerData.phone,
      loyaltyPoints: 0,
      totalSpent: "0.00",
      visitCount: 0
    };

    if (stripe) {
      try {
        const stripeCustomer = await stripe.customers.create({
          email: newCustomer.email,
          name: `${newCustomer.firstName} ${newCustomer.lastName}`,
          phone: newCustomer.phone || undefined,
        });
        newCustomer.stripeCustomerId = stripeCustomer.id;
      } catch (error) {
        console.error('Error creating Stripe customer:', error);
      }
    }

    const [customer] = await db.insert(customers).values(newCustomer).returning();
    return customer;
  }

  static async getCustomers(): Promise<Customer[]> {
    return await db.select().from(customers).orderBy(desc(customers.createdAt));
  }

  // MACHINE MANAGEMENT  
  static async getMachineStatus(): Promise<Machine[]> {
    const machineList = await db.select().from(machines);
    
    // Initialize machines if empty
    if (machineList.length === 0) {
      await this.initializeMachines();
      return await db.select().from(machines);
    }
    
    return machineList;
  }

  static async initializeMachines() {
    const defaultMachines = [
      {
        id: 'W-001',
        name: 'Speed Queen Commercial #1',
        type: 'washer',
        status: 'available',
        temperature: "68.0",
        vibration: "1.2",
        efficiency: "94.2",
        cyclesCompleted: 45230,
        totalRevenue: "158405.50",
        todayRevenue: "127.50",
        lastMaintenance: new Date('2024-12-15T10:30:00Z'),
        alerts: []
      },
      {
        id: 'W-002',
        name: 'Huebsch Front Load #2',
        type: 'washer',
        status: 'available',
        temperature: "175.0",
        vibration: "4.2",
        efficiency: "78.5",
        cyclesCompleted: 38750,
        totalRevenue: "135626.25",
        todayRevenue: "89.25",
        lastMaintenance: new Date('2024-11-20T14:15:00Z'),
        alerts: [
          {
            level: 'critical',
            message: 'High vibration detected - inspect drum balance immediately',
            timestamp: new Date().toISOString()
          }
        ]
      },
      {
        id: 'D-001',
        name: 'Speed Queen Stack Dryer #1',
        type: 'dryer',
        status: 'available',
        temperature: "85.0",
        vibration: "0.8",
        efficiency: "91.8",
        cyclesCompleted: 41600,
        totalRevenue: "124800.75",
        todayRevenue: "73.25",
        lastMaintenance: new Date('2024-12-10T09:45:00Z'),
        alerts: []
      },
      {
        id: 'D-002',
        name: 'Wascomat Double Stack #2',
        type: 'dryer',
        status: 'maintenance',
        temperature: "72.0",
        vibration: "0.5",
        efficiency: "0.0",
        cyclesCompleted: 22100,
        totalRevenue: "66300.50",
        todayRevenue: "0.00",
        lastMaintenance: new Date('2025-01-05T16:20:00Z'),
        alerts: [
          {
            level: 'info',
            message: 'Scheduled maintenance in progress - heating element replacement',
            timestamp: '2025-01-29T08:00:00Z'
          }
        ]
      }
    ];

    await db.insert(machines).values(defaultMachines);
  }

  static async assignMachines(machineIds: string[], transactionId: string) {
    for (const machineId of machineIds) {
      await db
        .update(machines)
        .set({ 
          status: 'in-use',
          currentTransactionId: transactionId,
          timeRemaining: 35 // minutes
        })
        .where(and(eq(machines.id, machineId), eq(machines.status, 'available')));
      
      // Simulate cycle completion after 1 minute
      setTimeout(async () => {
        await db
          .update(machines)
          .set({
            status: 'available',
            currentTransactionId: null,
            timeRemaining: 0,
            cyclesCompleted: sql`${machines.cyclesCompleted} + 1`
          })
          .where(eq(machines.id, machineId));
      }, 60000);
    }
  }

  // CUSTOMER LOYALTY
  static async updateCustomerLoyalty(customerId: string, amount: number) {
    await db
      .update(customers)
      .set({
        totalSpent: sql`${customers.totalSpent} + ${amount}`,
        visitCount: sql`${customers.visitCount} + 1`,
        loyaltyPoints: sql`${customers.loyaltyPoints} + ${Math.floor(amount)}`,
        lastVisit: new Date()
      })
      .where(eq(customers.id, customerId));
  }

  // DASHBOARD DATA
  static async getDashboardData() {
    const allTransactions = await db.select().from(transactions).where(eq(transactions.status, 'completed'));
    const allCustomers = await db.select().from(customers);
    const allMachines = await db.select().from(machines);
    
    const now = new Date();
    const today = now.toDateString();
    
    const todayTransactions = allTransactions.filter(t => 
      new Date(t.timestamp!).toDateString() === today
    );

    const todayRevenue = todayTransactions.reduce((sum, t) => sum + Number(t.total), 0);
    const avgTicket = todayTransactions.length > 0 ? todayRevenue / todayTransactions.length : 0;

    const availableMachines = allMachines.filter(m => m.status === 'available').length;
    const totalMachines = allMachines.length;
    const criticalAlerts = allMachines.filter(m => {
      const alerts = m.alerts as any[];
      return alerts.some((a: any) => a.level === 'critical');
    }).length;

    const activeCustomers = allCustomers.filter(c => {
      const daysSinceVisit = (Date.now() - new Date(c.lastVisit!).getTime()) / (1000 * 60 * 60 * 24);
      return daysSinceVisit <= 30;
    }).length;

    return {
      todayRevenue: Math.round(todayRevenue * 100) / 100,
      avgTicket: Math.round(avgTicket * 100) / 100,
      todayTransactions: todayTransactions.length,
      totalCustomers: allCustomers.length,
      activeCustomers,
      availableMachines,
      totalMachines,
      utilizationRate: Math.round(((totalMachines - availableMachines) / totalMachines) * 100),
      criticalAlerts,
      machines: allMachines,
      recentTransactions: allTransactions.slice(-10).reverse(),
      alerts: allMachines.flatMap(m => {
        const alerts = m.alerts as any[];
        return alerts.map((alert: any) => ({
          ...alert,
          machineId: m.id,
          machineName: m.name
        }));
      }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    };
  }

  static async getTransactions(limit: number = 50): Promise<Transaction[]> {
    return await db
      .select()
      .from(transactions)
      .orderBy(desc(transactions.timestamp))
      .limit(limit);
  }

  static async refundTransaction(transactionId: string, amount?: number) {
    if (!stripe) {
      throw new Error('Stripe not configured');
    }

    const [transaction] = await db.select().from(transactions).where(eq(transactions.id, transactionId));
    if (!transaction || !transaction.paymentIntentId) {
      throw new Error('Transaction not found or no payment to refund');
    }

    try {
      const refund = await stripe.refunds.create({
        payment_intent: transaction.paymentIntentId,
        amount: amount ? Math.round(amount * 100) : undefined
      });

      if (refund.status === 'succeeded') {
        await db
          .update(transactions)
          .set({ status: 'refunded' })
          .where(eq(transactions.id, transactionId));
        
        if (transaction.customerId) {
          const refundAmount = amount || Number(transaction.total);
          await db
            .update(customers)
            .set({
              totalSpent: sql`${customers.totalSpent} - ${refundAmount}`,
              loyaltyPoints: sql`${customers.loyaltyPoints} - ${Math.floor(refundAmount)}`
            })
            .where(eq(customers.id, transaction.customerId));
        }
      }

      return {
        success: true,
        refund,
        transaction
      };

    } catch (error: any) {
      console.error('Refund error:', error);
      throw new Error(`Refund failed: ${error.message}`);
    }
  }
}