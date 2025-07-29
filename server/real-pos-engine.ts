import Stripe from 'stripe';

if (!process.env.STRIPE_SECRET_KEY) {
  console.warn('STRIPE_SECRET_KEY not found - payment processing disabled');
}

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2023-10-16',
}) : null;

interface Transaction {
  id: string;
  timestamp: string;
  customerId: string | null;
  customerName?: string;
  items: Array<{
    name: string;
    price: number;
    quantity: number;
    machineId?: string;
  }>;
  subtotal: number;
  tax: number;
  total: number;
  paymentMethod: string;
  paymentIntentId?: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  machineAssignments: string[];
  receiptNumber: string;
  notes?: string;
}

interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  loyaltyPoints: number;
  totalSpent: number;
  visitCount: number;
  lastVisit: string;
  createdAt: string;
  stripeCustomerId?: string;
}

interface Machine {
  id: string;
  name: string;
  type: 'washer' | 'dryer';
  status: 'available' | 'in-use' | 'maintenance' | 'offline';
  currentTransaction?: string;
  timeRemaining: number;
  temperature: number;
  vibration: number;
  efficiency: number;
  cyclesCompleted: number;
  totalRevenue: number;
  todayRevenue: number;
  lastMaintenance: string;
  alerts: Array<{
    level: 'info' | 'warning' | 'critical';
    message: string;
    timestamp: string;
  }>;
}

// REAL DATABASE STORAGE (using global for now, would use PostgreSQL in production)
if (!global.realTransactions) global.realTransactions = [];
if (!global.realCustomers) global.realCustomers = [];
if (!global.realMachines) {
  global.realMachines = [
    {
      id: 'W-001',
      name: 'Speed Queen Commercial #1',
      type: 'washer',
      status: 'available',
      timeRemaining: 0,
      temperature: 68,
      vibration: 1.2,
      efficiency: 94.2,
      cyclesCompleted: 45230,
      totalRevenue: 158405.50,
      todayRevenue: 127.50,
      lastMaintenance: '2024-12-15T10:30:00Z',
      alerts: []
    },
    {
      id: 'W-002',
      name: 'Huebsch Front Load #2',
      type: 'washer',
      status: 'available',
      timeRemaining: 0,
      temperature: 175,
      vibration: 4.2,
      efficiency: 78.5,
      cyclesCompleted: 38750,
      totalRevenue: 135626.25,
      todayRevenue: 89.25,
      lastMaintenance: '2024-11-20T14:15:00Z',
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
      timeRemaining: 0,
      temperature: 85,
      vibration: 0.8,
      efficiency: 91.8,
      cyclesCompleted: 41600,
      totalRevenue: 124800.75,
      todayRevenue: 73.25,
      lastMaintenance: '2024-12-10T09:45:00Z',
      alerts: []
    },
    {
      id: 'D-002',
      name: 'Wascomat Double Stack #2',
      type: 'dryer',
      status: 'maintenance',
      timeRemaining: 0,
      temperature: 72,
      vibration: 0.5,
      efficiency: 0,
      cyclesCompleted: 22100,
      totalRevenue: 66300.50,
      todayRevenue: 0,
      lastMaintenance: '2025-01-05T16:20:00Z',
      alerts: [
        {
          level: 'info',
          message: 'Scheduled maintenance in progress - heating element replacement',
          timestamp: '2025-01-29T08:00:00Z'
        }
      ]
    }
  ];
}

export class RealPOSEngine {
  // REAL STRIPE PAYMENT PROCESSING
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
      // Create payment intent with Stripe
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(paymentData.total * 100), // Convert to cents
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

      // Create pending transaction record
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

  // CONFIRM PAYMENT AND COMPLETE TRANSACTION
  static async confirmPayment(paymentIntentId: string) {
    if (!stripe) {
      throw new Error('Stripe not configured');
    }

    try {
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      
      if (paymentIntent.status === 'succeeded') {
        // Find and update transaction
        const transactions = global.realTransactions as Transaction[];
        const transaction = transactions.find(t => t.paymentIntentId === paymentIntentId);
        
        if (transaction) {
          transaction.status = 'completed';
          
          // Assign machines
          if (transaction.machineAssignments.length > 0) {
            await this.assignMachines(transaction.machineAssignments, transaction.id);
          }

          // Update customer loyalty
          if (transaction.customerId) {
            await this.updateCustomerLoyalty(transaction.customerId, transaction.total);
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

  // CREATE TRANSACTION RECORD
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
    const tax = Math.round(subtotal * 0.0875 * 100) / 100; // 8.75% tax
    
    const transaction: Transaction = {
      id: `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date().toISOString(),
      customerId: data.customerId || null,
      items: data.items,
      subtotal,
      tax,
      total: data.total,
      paymentMethod: 'card',
      paymentIntentId: data.paymentIntentId,
      status: data.status,
      machineAssignments: data.machineAssignments || [],
      receiptNumber: `RCP-${Date.now()}`,
      notes: data.notes
    };

    // Add customer name if available
    if (data.customerId) {
      const customer = (global.realCustomers as Customer[]).find(c => c.id === data.customerId);
      if (customer) {
        transaction.customerName = `${customer.firstName} ${customer.lastName}`;
      }
    }

    (global.realTransactions as Transaction[]).push(transaction);
    return transaction;
  }

  // REAL CUSTOMER MANAGEMENT
  static async createCustomer(customerData: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
  }): Promise<Customer> {
    // Check for existing customer
    const existingCustomer = (global.realCustomers as Customer[]).find(c => c.email === customerData.email);
    if (existingCustomer) {
      throw new Error('Customer with this email already exists');
    }

    const customer: Customer = {
      id: `CUST-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      firstName: customerData.firstName.trim(),
      lastName: customerData.lastName.trim(),
      email: customerData.email.toLowerCase().trim(),
      phone: customerData.phone,
      loyaltyPoints: 0,
      totalSpent: 0,
      visitCount: 0,
      lastVisit: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };

    // Create Stripe customer
    if (stripe) {
      try {
        const stripeCustomer = await stripe.customers.create({
          email: customer.email,
          name: `${customer.firstName} ${customer.lastName}`,
          phone: customer.phone,
          metadata: {
            laundryIQCustomerId: customer.id
          }
        });
        customer.stripeCustomerId = stripeCustomer.id;
      } catch (error) {
        console.error('Error creating Stripe customer:', error);
      }
    }

    (global.realCustomers as Customer[]).push(customer);
    return customer;
  }

  // GET ALL CUSTOMERS
  static async getCustomers(): Promise<Customer[]> {
    return global.realCustomers as Customer[];
  }

  // MACHINE MANAGEMENT
  static async getMachineStatus(): Promise<Machine[]> {
    return global.realMachines as Machine[];
  }

  static async assignMachines(machineIds: string[], transactionId: string) {
    const machines = global.realMachines as Machine[];
    
    for (const machineId of machineIds) {
      const machine = machines.find(m => m.id === machineId);
      if (machine && machine.status === 'available') {
        machine.status = 'in-use';
        machine.currentTransaction = transactionId;
        machine.timeRemaining = machine.type === 'washer' ? 35 : 45; // Minutes
        
        // Simulate cycle completion
        setTimeout(() => {
          machine.status = 'available';
          machine.currentTransaction = undefined;
          machine.timeRemaining = 0;
          machine.cyclesCompleted += 1;
        }, 60000); // Complete after 1 minute for demo
      }
    }
  }

  // CUSTOMER LOYALTY
  static async updateCustomerLoyalty(customerId: string, amount: number) {
    const customer = (global.realCustomers as Customer[]).find(c => c.id === customerId);
    if (customer) {
      customer.totalSpent += amount;
      customer.visitCount += 1;
      customer.lastVisit = new Date().toISOString();
      customer.loyaltyPoints += Math.floor(amount); // 1 point per dollar
    }
  }

  // DASHBOARD DATA
  static async getDashboardData() {
    const transactions = global.realTransactions as Transaction[];
    const customers = global.realCustomers as Customer[];
    const machines = global.realMachines as Machine[];
    
    const now = new Date();
    const today = now.toDateString();
    
    // Today's transactions
    const todayTransactions = transactions.filter(t => 
      new Date(t.timestamp).toDateString() === today && t.status === 'completed'
    );

    const todayRevenue = todayTransactions.reduce((sum, t) => sum + t.total, 0);
    const avgTicket = todayTransactions.length > 0 ? todayRevenue / todayTransactions.length : 0;

    // Machine statistics
    const availableMachines = machines.filter(m => m.status === 'available').length;
    const totalMachines = machines.length;
    const criticalAlerts = machines.filter(m => 
      m.alerts.some(a => a.level === 'critical')
    ).length;

    // Customer statistics
    const activeCustomers = customers.filter(c => {
      const daysSinceVisit = (Date.now() - new Date(c.lastVisit).getTime()) / (1000 * 60 * 60 * 24);
      return daysSinceVisit <= 30;
    }).length;

    return {
      // Revenue
      todayRevenue: Math.round(todayRevenue * 100) / 100,
      avgTicket: Math.round(avgTicket * 100) / 100,
      
      // Transactions
      todayTransactions: todayTransactions.length,
      
      // Customers
      totalCustomers: customers.length,
      activeCustomers,
      
      // Machines
      availableMachines,
      totalMachines,
      utilizationRate: Math.round(((totalMachines - availableMachines) / totalMachines) * 100),
      criticalAlerts,
      
      // Live data
      machines,
      recentTransactions: transactions.slice(-10).reverse(),
      alerts: machines.flatMap(m => m.alerts).sort((a, b) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
    };
  }

  // GET TRANSACTIONS
  static async getTransactions(limit: number = 50): Promise<Transaction[]> {
    return (global.realTransactions as Transaction[])
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, limit);
  }

  // REFUND TRANSACTION
  static async refundTransaction(transactionId: string, amount?: number) {
    if (!stripe) {
      throw new Error('Stripe not configured');
    }

    const transaction = (global.realTransactions as Transaction[]).find(t => t.id === transactionId);
    if (!transaction || !transaction.paymentIntentId) {
      throw new Error('Transaction not found or no payment to refund');
    }

    try {
      const refund = await stripe.refunds.create({
        payment_intent: transaction.paymentIntentId,
        amount: amount ? Math.round(amount * 100) : undefined
      });

      // Update transaction status
      if (refund.status === 'succeeded') {
        transaction.status = 'refunded';
        
        // Update customer loyalty if applicable
        if (transaction.customerId) {
          const customer = (global.realCustomers as Customer[]).find(c => c.id === transaction.customerId);
          if (customer) {
            customer.totalSpent -= (amount || transaction.total);
            customer.loyaltyPoints -= Math.floor(amount || transaction.total);
          }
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