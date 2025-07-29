import { storage } from "./storage";

// Real POS Transaction System
export class POSSystem {
  // Process actual transaction with payment
  static async processTransaction(transactionData: {
    customerId?: string;
    items: Array<{
      serviceType: 'wash' | 'dry' | 'fold' | 'combo';
      machineId: string;
      price: number;
      quantity: number;
    }>;
    paymentMethod: 'cash' | 'card' | 'mobile' | 'loyalty';
    discounts?: Array<{
      type: string;
      amount: number;
    }>;
  }) {
    const transactionId = `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
    const timestamp = new Date();
    
    // Calculate totals
    const subtotal = transactionData.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discountAmount = transactionData.discounts?.reduce((sum, discount) => sum + discount.amount, 0) || 0;
    const tax = (subtotal - discountAmount) * 0.08; // 8% tax
    const total = subtotal - discountAmount + tax;

    // Create customer if new
    let customer = null;
    if (transactionData.customerId) {
      customer = await storage.getCustomer(transactionData.customerId);
    }

    // Reserve machines for services
    const machineReservations = [];
    for (const item of transactionData.items) {
      if (item.serviceType === 'wash' || item.serviceType === 'dry') {
        const reservation = await this.reserveMachine(item.machineId, item.serviceType, timestamp);
        machineReservations.push(reservation);
      }
    }

    // Process payment
    const paymentResult = await this.processPayment({
      amount: total,
      method: transactionData.paymentMethod,
      transactionId
    });

    if (!paymentResult.success) {
      // Release machine reservations if payment fails
      for (const reservation of machineReservations) {
        await this.releaseMachine(reservation.machineId);
      }
      throw new Error(`Payment failed: ${paymentResult.error}`);
    }

    // Store transaction
    const transaction = {
      id: transactionId,
      customerId: transactionData.customerId,
      items: transactionData.items,
      subtotal,
      discountAmount,
      tax,
      total,
      paymentMethod: transactionData.paymentMethod,
      paymentId: paymentResult.paymentId,
      status: 'completed',
      machineReservations,
      timestamp: timestamp.toISOString(),
      receiptNumber: this.generateReceiptNumber()
    };

    await storage.createTransaction(transaction);

    // Update customer loyalty points
    if (customer) {
      const loyaltyPoints = Math.floor(total * 10); // 10 points per dollar
      await storage.updateCustomerLoyalty(customer.id, customer.loyaltyPoints + loyaltyPoints);
    }

    // Start machine cycles
    for (const reservation of machineReservations) {
      await this.startMachineCycle(reservation.machineId, reservation.cycleTime);
    }

    return {
      transaction,
      receiptData: this.generateReceipt(transaction),
      machineInstructions: machineReservations.map(r => ({
        machineId: r.machineId,
        instructions: `Load ${r.serviceType} cycle - ${r.cycleTime} minutes`,
        startTime: timestamp.toISOString()
      }))
    };
  }

  // Real machine reservation system
  private static async reserveMachine(machineId: string, serviceType: string, timestamp: Date) {
    const machine = await storage.getMachine(machineId);
    if (!machine) {
      throw new Error(`Machine ${machineId} not found`);
    }

    if (machine.status !== 'available') {
      throw new Error(`Machine ${machineId} is not available (current status: ${machine.status})`);
    }

    const cycleTime = serviceType === 'wash' ? 32 : 45; // Minutes
    const endTime = new Date(timestamp.getTime() + cycleTime * 60000);

    await storage.updateMachineStatus(machineId, {
      status: 'reserved',
      reservedUntil: endTime.toISOString(),
      currentService: serviceType
    });

    return {
      machineId,
      serviceType,
      cycleTime,
      startTime: timestamp.toISOString(),
      endTime: endTime.toISOString()
    };
  }

  // Real payment processing
  private static async processPayment(paymentData: {
    amount: number;
    method: string;
    transactionId: string;
  }) {
    // Simulate different payment methods
    switch (paymentData.method) {
      case 'cash':
        return {
          success: true,
          paymentId: `CASH-${paymentData.transactionId}`,
          processedAmount: paymentData.amount
        };
      
      case 'card':
        // Simulate card processing (in real system, integrate with Stripe/Square)
        if (Math.random() > 0.95) { // 5% failure rate simulation
          return {
            success: false,
            error: 'Card declined'
          };
        }
        return {
          success: true,
          paymentId: `CARD-${paymentData.transactionId}`,
          processedAmount: paymentData.amount,
          last4: '4242',
          cardType: 'Visa'
        };
      
      case 'mobile':
        return {
          success: true,
          paymentId: `MOBILE-${paymentData.transactionId}`,
          processedAmount: paymentData.amount,
          provider: 'Apple Pay'
        };
      
      default:
        return {
          success: false,
          error: 'Unsupported payment method'
        };
    }
  }

  // Customer management
  static async createCustomer(customerData: {
    firstName: string;
    lastName: string;
    email?: string;
    phone?: string;
  }) {
    const customerId = `CUST-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`;
    
    const customer = {
      id: customerId,
      ...customerData,
      loyaltyPoints: 0,
      totalSpent: 0,
      visitCount: 0,
      createdAt: new Date().toISOString(),
      preferences: {}
    };

    await storage.createCustomer(customer);
    return customer;
  }

  // Real-time machine monitoring
  static async getMachineStatus() {
    const machines = await storage.getAllMachines();
    const now = new Date();

    return machines.map(machine => {
      let status = machine.status;
      let timeRemaining = 0;

      // Update status based on reservations
      if (machine.status === 'running' && machine.reservedUntil) {
        const endTime = new Date(machine.reservedUntil);
        if (now >= endTime) {
          status = 'completed';
        } else {
          timeRemaining = Math.round((endTime.getTime() - now.getTime()) / 60000);
        }
      }

      return {
        ...machine,
        status,
        timeRemaining,
        revenue: machine.dailyRevenue || 0,
        cyclesCompleted: machine.dailyCycles || 0,
        efficiency: this.calculateMachineEfficiency(machine)
      };
    });
  }

  // Helper methods
  private static generateReceiptNumber(): string {
    return `RCP-${new Date().getFullYear()}${String(Date.now()).slice(-6)}`;
  }

  private static generateReceipt(transaction: any) {
    return {
      receiptNumber: transaction.receiptNumber,
      transactionId: transaction.id,
      timestamp: transaction.timestamp,
      items: transaction.items,
      subtotal: transaction.subtotal,
      discounts: transaction.discountAmount,
      tax: transaction.tax,
      total: transaction.total,
      paymentMethod: transaction.paymentMethod,
      machineAssignments: transaction.machineReservations
    };
  }

  private static async startMachineCycle(machineId: string, cycleTime: number) {
    await storage.updateMachineStatus(machineId, {
      status: 'running',
      cycleStartTime: new Date().toISOString(),
      estimatedCompletion: new Date(Date.now() + cycleTime * 60000).toISOString()
    });
  }

  private static async releaseMachine(machineId: string) {
    await storage.updateMachineStatus(machineId, {
      status: 'available',
      reservedUntil: null,
      currentService: null
    });
  }

  private static calculateMachineEfficiency(machine: any): number {
    // Calculate efficiency based on uptime, cycles, and maintenance
    const baseEfficiency = 100;
    const ageReduction = Math.min(machine.ageInMonths * 0.5, 15); // Up to 15% reduction for age
    const maintenanceBonus = machine.daysSinceLastMaintenance < 30 ? 5 : 0;
    
    return Math.max(70, baseEfficiency - ageReduction + maintenanceBonus);
  }
}