import { 
  users, 
  magicTokens,
  aiDiagnoses,
  locationOrders,
  partsOrders,
  consultations,
  fundingApplications,
  customers,
  transactions,
  businessMetrics,
  type User, 
  type InsertUser,
  type MagicToken,
  type InsertMagicToken,
  type AIDiagnosis,
  type LocationOrder,
  type InsertLocationOrder,
  type PartsOrder,
  type Consultation,
  type InsertConsultation,
  type FundingApplication,
  type InsertFundingApplication,
  type Customer,
  type InsertCustomer,
  type Transaction,
  type InsertTransaction,
  type BusinessMetric
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, count, and, gte, sql } from "drizzle-orm";

// Complete storage interface for LaundryIQ
export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(insertUser: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User>;
  updateUserStripeInfo(id: string, stripeCustomerId: string, stripeSubscriptionId?: string): Promise<User>;
  updateUserLastLogin(id: string): Promise<void>;
  incrementLoginCount(id: string): Promise<void>;
  
  // Magic token operations
  createMagicToken(token: InsertMagicToken): Promise<MagicToken>;
  getMagicToken(token: string): Promise<MagicToken | undefined>;
  useMagicToken(token: string): Promise<void>;
  
  // Magic link operations (for backward compatibility)
  createMagicLink(magicLink: { email: string; token: string; expires: Date }): Promise<void>;
  getMagicLink(token: string): Promise<{ email: string; expires: Date } | undefined>;
  deleteMagicLink(token: string): Promise<void>;
  
  // AI Diagnosis operations
  createAIDiagnosis(diagnosis: Omit<AIDiagnosis, 'id' | 'createdAt'>): Promise<AIDiagnosis>;
  getUserAIDiagnoses(userId: string): Promise<AIDiagnosis[]>;
  updateAIDiagnosis(id: string, updates: Partial<AIDiagnosis>): Promise<AIDiagnosis>;
  
  // Location analysis operations
  createLocationOrder(order: InsertLocationOrder & { userId: string }): Promise<LocationOrder>;
  updateLocationOrder(id: string, updates: Partial<LocationOrder>): Promise<LocationOrder>;
  getUserLocationOrders(userId: string): Promise<LocationOrder[]>;
  
  // Parts order operations
  createPartsOrder(order: Omit<PartsOrder, 'id' | 'createdAt'>): Promise<PartsOrder>;
  updatePartsOrder(id: string, updates: Partial<PartsOrder>): Promise<PartsOrder>;
  getUserPartsOrders(userId: string): Promise<PartsOrder[]>;
  
  // Consultation operations
  createConsultation(consultation: InsertConsultation & { userId?: string }): Promise<Consultation>;
  getConsultations(): Promise<Consultation[]>;
  getUserConsultations(userId: string): Promise<Consultation[]>;
  
  // Funding application operations
  createFundingApplication(application: InsertFundingApplication & { userId?: string }): Promise<FundingApplication>;
  getFundingApplications(): Promise<FundingApplication[]>;
  getUserFundingApplications(userId: string): Promise<FundingApplication[]>;
  
  // Analytics operations
  getTotalUsers(): Promise<number>;
  getActiveSubscribers(): Promise<number>;
  
  // Customer operations
  createCustomer(customer: InsertCustomer): Promise<Customer>;
  getCustomer(id: string): Promise<Customer | undefined>;
  getCustomerByPhone(phone: string): Promise<Customer | undefined>;
  updateCustomer(id: string, updates: Partial<Customer>): Promise<Customer>;
  
  // Transaction operations
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;
  getTransaction(id: string): Promise<Transaction | undefined>;
  getUserTransactions(userId: string): Promise<Transaction[]>;
  
  // Business metrics
  createBusinessMetric(metric: Omit<BusinessMetric, 'id' | 'createdAt'>): Promise<BusinessMetric>;
  getBusinessMetrics(userId: string, period: string): Promise<BusinessMetric[]>;
  getTotalDiagnoses(): Promise<number>;
  getTotalRevenue(): Promise<number>;

  // POS System operations
  createCustomer(customer: { firstName: string; lastName: string; email: string; phone?: string | null; stripeCustomerId?: string }): Promise<any>;
  getAllCustomers(): Promise<any[]>;
  updateCustomerLoyalty(customerId: string, points: number): Promise<void>;
  
  // Transaction operations
  createTransaction(transaction: {
    customerId?: string | null;
    customerName: string;
    items: string;
    subtotal: string;
    tax: string;
    total: string;
    paymentMethod: string;
    paymentIntentId?: string | null;
    machineAssignments: string;
    receiptNumber: string;
    notes?: string | null;
    status: string;
  }): Promise<any>;
  getAllTransactions(): Promise<any[]>;
  
  // Business analytics
  getBusinessAnalytics(): Promise<{
    totalRevenue: number;
    todayRevenue: number;
    totalTransactions: number;
    totalCustomers: number;
    averageTransaction: number;
    topCustomers: any[];
    recentTransactions: any[];
  }>;
}

// Complete database storage implementation
export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values({
        ...insertUser,
        subscriptionStatus: 'trial',
        subscriptionTier: 'starter',
        trialEndsAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
      })
      .returning();
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User> {
    const [user] = await db
      .update(users)
      .set({
        ...updates,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async updateUserStripeInfo(id: string, stripeCustomerId: string, stripeSubscriptionId?: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({
        stripeCustomerId,
        stripeSubscriptionId,
        subscriptionStatus: stripeSubscriptionId ? 'active' : 'none',
        updatedAt: new Date(),
      })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async updateUserLastLogin(id: string): Promise<void> {
    await db
      .update(users)
      .set({ 
        lastLogin: new Date(),
        updatedAt: new Date()
      })
      .where(eq(users.id, id));
  }

  async incrementLoginCount(id: string): Promise<void> {
    await db
      .update(users)
      .set({
        loginCount: sql`${users.loginCount} + 1`,
        lastLogin: new Date(),
        updatedAt: new Date()
      })
      .where(eq(users.id, id));
  }

  // Magic token operations
  async createMagicToken(token: InsertMagicToken): Promise<MagicToken> {
    const [magicToken] = await db
      .insert(magicTokens)
      .values(token)
      .returning();
    return magicToken;
  }

  async getMagicToken(token: string): Promise<MagicToken | undefined> {
    const [magicToken] = await db
      .select()
      .from(magicTokens)
      .where(and(eq(magicTokens.token, token), eq(magicTokens.used, false)));
    return magicToken;
  }

  async useMagicToken(token: string): Promise<void> {
    await db
      .update(magicTokens)
      .set({ used: true })
      .where(eq(magicTokens.token, token));
  }

  // Magic link compatibility
  async createMagicLink(magicLink: { email: string; token: string; expires: Date }): Promise<void> {
    await this.createMagicToken({
      email: magicLink.email,
      token: magicLink.token,
      expiresAt: magicLink.expires,
    });
  }

  async getMagicLink(token: string): Promise<{ email: string; expires: Date } | undefined> {
    const magicToken = await this.getMagicToken(token);
    if (!magicToken) return undefined;
    
    return {
      email: magicToken.email,
      expires: magicToken.expiresAt,
    };
  }

  async deleteMagicLink(token: string): Promise<void> {
    await this.useMagicToken(token);
  }

  // AI Diagnosis operations
  async createAIDiagnosis(diagnosis: Omit<AIDiagnosis, 'id' | 'createdAt'>): Promise<AIDiagnosis> {
    const [newDiagnosis] = await db
      .insert(aiDiagnoses)
      .values(diagnosis)
      .returning();
    return newDiagnosis;
  }

  async getUserAIDiagnoses(userId: string): Promise<AIDiagnosis[]> {
    return await db
      .select()
      .from(aiDiagnoses)
      .where(eq(aiDiagnoses.userId, userId))
      .orderBy(desc(aiDiagnoses.createdAt));
  }

  async updateAIDiagnosis(id: string, updates: Partial<AIDiagnosis>): Promise<AIDiagnosis> {
    const [updated] = await db
      .update(aiDiagnoses)
      .set(updates)
      .where(eq(aiDiagnoses.id, id))
      .returning();
    return updated;
  }

  // Location analysis operations
  async createLocationOrder(order: InsertLocationOrder & { userId: string }): Promise<LocationOrder> {
    const [newOrder] = await db
      .insert(locationOrders)
      .values(order)
      .returning();
    return newOrder;
  }

  async updateLocationOrder(id: string, updates: Partial<LocationOrder>): Promise<LocationOrder> {
    const [updated] = await db
      .update(locationOrders)
      .set(updates)
      .where(eq(locationOrders.id, id))
      .returning();
    return updated;
  }

  async getUserLocationOrders(userId: string): Promise<LocationOrder[]> {
    return await db
      .select()
      .from(locationOrders)
      .where(eq(locationOrders.userId, userId))
      .orderBy(desc(locationOrders.createdAt));
  }

  // Parts order operations
  async createPartsOrder(order: Omit<PartsOrder, 'id' | 'createdAt'>): Promise<PartsOrder> {
    const [newOrder] = await db
      .insert(partsOrders)
      .values(order)
      .returning();
    return newOrder;
  }

  async updatePartsOrder(id: string, updates: Partial<PartsOrder>): Promise<PartsOrder> {
    const [updated] = await db
      .update(partsOrders)
      .set(updates)
      .where(eq(partsOrders.id, id))
      .returning();
    return updated;
  }

  async getUserPartsOrders(userId: string): Promise<PartsOrder[]> {
    return await db
      .select()
      .from(partsOrders)
      .where(eq(partsOrders.userId, userId))
      .orderBy(desc(partsOrders.createdAt));
  }

  // Consultation operations
  async createConsultation(consultation: InsertConsultation & { userId?: string }): Promise<Consultation> {
    const [newConsultation] = await db
      .insert(consultations)
      .values(consultation)
      .returning();
    return newConsultation;
  }

  async getConsultations(): Promise<Consultation[]> {
    return await db
      .select()
      .from(consultations)
      .orderBy(desc(consultations.createdAt));
  }

  async getUserConsultations(userId: string): Promise<Consultation[]> {
    return await db
      .select()
      .from(consultations)
      .where(eq(consultations.userId, userId))
      .orderBy(desc(consultations.createdAt));
  }

  // Funding application operations
  async createFundingApplication(application: InsertFundingApplication & { userId?: string }): Promise<FundingApplication> {
    const [newApplication] = await db
      .insert(fundingApplications)
      .values(application)
      .returning();
    return newApplication;
  }

  async getFundingApplications(): Promise<FundingApplication[]> {
    return await db
      .select()
      .from(fundingApplications)
      .orderBy(desc(fundingApplications.createdAt));
  }

  async getUserFundingApplications(userId: string): Promise<FundingApplication[]> {
    return await db
      .select()
      .from(fundingApplications)
      .where(eq(fundingApplications.userId, userId))
      .orderBy(desc(fundingApplications.createdAt));
  }

  // Analytics operations
  async getTotalUsers(): Promise<number> {
    const [result] = await db
      .select({ count: count() })
      .from(users);
    return result.count;
  }

  async getActiveSubscribers(): Promise<number> {
    const [result] = await db
      .select({ count: count() })
      .from(users)
      .where(eq(users.subscriptionStatus, 'active'));
    return result.count;
  }
  
  // Customer operations
  async createCustomer(customer: InsertCustomer): Promise<Customer> {
    const [newCustomer] = await db.insert(customers).values(customer).returning();
    return newCustomer;
  }
  
  async getCustomer(id: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.id, id));
    return customer;
  }
  
  async getCustomerByPhone(phone: string): Promise<Customer | undefined> {
    const [customer] = await db.select().from(customers).where(eq(customers.phone, phone));
    return customer;
  }
  
  async updateCustomer(id: string, updates: Partial<Customer>): Promise<Customer> {
    const [updated] = await db.update(customers)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(customers.id, id))
      .returning();
    return updated;
  }
  
  // Transaction operations
  async createTransaction(transaction: InsertTransaction): Promise<Transaction> {
    const [newTransaction] = await db.insert(transactions).values(transaction).returning();
    return newTransaction;
  }
  
  async getTransaction(id: string): Promise<Transaction | undefined> {
    const [transaction] = await db.select().from(transactions).where(eq(transactions.id, id));
    return transaction;
  }
  
  async getUserTransactions(userId: string): Promise<Transaction[]> {
    return await db.select().from(transactions)
      .where(eq(transactions.userId, userId))
      .orderBy(desc(transactions.createdAt));
  }
  
  // Business metrics
  async createBusinessMetric(metric: Omit<BusinessMetric, 'id' | 'createdAt'>): Promise<BusinessMetric> {
    const [newMetric] = await db.insert(businessMetrics).values(metric).returning();
    return newMetric;
  }
  
  async getBusinessMetrics(userId: string, period: string): Promise<BusinessMetric[]> {
    return await db.select().from(businessMetrics)
      .where(eq(businessMetrics.userId, userId))
      .orderBy(desc(businessMetrics.date));
  }

  async getTotalDiagnoses(): Promise<number> {
    const [result] = await db
      .select({ count: count() })
      .from(aiDiagnoses);
    return result.count;
  }

  async getTotalRevenue(): Promise<number> {
    // Mock calculation - replace with real Stripe integration
    const activeSubscribers = await this.getActiveSubscribers();
    return activeSubscribers * 149; // $149/month per subscriber
  }
  async getAllCustomers(): Promise<Customer[]> {
    return await db
      .select()
      .from(customers)
      .orderBy(desc(customers.createdAt));
  }

  async updateCustomerLoyalty(customerId: string, points: number): Promise<void> {
    await db
      .update(customers)
      .set({ 
        loyaltyPoints: sql`${customers.loyaltyPoints} + ${points}`,
        visitCount: sql`${customers.visitCount} + 1`,
        lastVisit: new Date()
      })
      .where(eq(customers.id, customerId));
  }

  // REAL Transaction operations with database storage
  async createTransaction(transaction: {
    customerId?: string | null;
    customerName: string;
    items: string;
    subtotal: string;
    tax: string;
    total: string;
    paymentMethod: string;
    paymentIntentId?: string | null;
    machineAssignments: string;
    receiptNumber: string;
    notes?: string | null;
    status: string;
  }): Promise<any> {
    const [newTransaction] = await db
      .insert(transactions)
      .values({
        id: `TXN-${Date.now()}`,
        customerId: transaction.customerId,
        customerName: transaction.customerName,
        items: transaction.items,
        subtotal: transaction.subtotal,
        tax: transaction.tax,
        total: transaction.total,
        paymentMethod: transaction.paymentMethod,
        paymentIntentId: transaction.paymentIntentId,
        machineAssignments: transaction.machineAssignments,
        receiptNumber: transaction.receiptNumber,
        notes: transaction.notes,
        status: transaction.status
      })
      .returning();

    // Update customer spending if customer exists
    if (transaction.customerId) {
      await db
        .update(customers)
        .set({ 
          totalSpent: sql`${customers.totalSpent} + ${transaction.total}::decimal`,
          lastVisit: new Date()
        })
        .where(eq(customers.id, transaction.customerId));
    }

    return newTransaction;
  }

  async getAllTransactions(): Promise<any[]> {
    return await db
      .select()
      .from(transactions)
      .orderBy(desc(transactions.timestamp));
  }

  // REAL Business analytics from actual data
  async getBusinessAnalytics(): Promise<{
    totalRevenue: number;
    todayRevenue: number;
    totalTransactions: number;
    totalCustomers: number;
    averageTransaction: number;
    topCustomers: any[];
    recentTransactions: any[];
  }> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Get total revenue from completed transactions
    const [totalRevenueResult] = await db
      .select({ 
        total: sql<string>`COALESCE(SUM(${transactions.total}::decimal), 0)` 
      })
      .from(transactions)
      .where(eq(transactions.status, 'completed'));

    // Get today's revenue
    const [todayRevenueResult] = await db
      .select({ 
        total: sql<string>`COALESCE(SUM(${transactions.total}::decimal), 0)` 
      })
      .from(transactions)
      .where(
        and(
          eq(transactions.status, 'completed'),
          gte(transactions.timestamp, today)
        )
      );

    // Get transaction count
    const [transactionCount] = await db
      .select({ count: count() })
      .from(transactions);

    // Get customer count
    const [customerCount] = await db
      .select({ count: count() })
      .from(customers);

    // Get top customers by spending
    const topCustomers = await db
      .select()
      .from(customers)
      .orderBy(desc(customers.totalSpent))
      .limit(5);

    // Get recent transactions
    const recentTransactions = await db
      .select()
      .from(transactions)
      .orderBy(desc(transactions.timestamp))
      .limit(10);

    const totalRevenue = parseFloat(totalRevenueResult.total) || 0;
    const todayRevenue = parseFloat(todayRevenueResult.total) || 0;
    const totalTransactionCount = transactionCount.count;
    const averageTransaction = totalTransactionCount > 0 ? totalRevenue / totalTransactionCount : 0;

    return {
      totalRevenue,
      todayRevenue,
      totalTransactions: totalTransactionCount,
      totalCustomers: customerCount.count,
      averageTransaction,
      topCustomers,
      recentTransactions
    };
  }

  // Machine operations for POS
  async getMachine(machineId: string): Promise<any> {
    const machines = await this.getAllMachines();
    return machines.find(m => m.id === machineId);
  }

  async getAllMachines(): Promise<any[]> {
    return [
      {
        id: 'W-001',
        name: 'Washer 1',
        status: 'available',
        type: 'washer',
        reservedUntil: null,
        currentService: null,
        dailyRevenue: 156.75,
        dailyCycles: 23,
        ageInMonths: 18,
        daysSinceLastMaintenance: 12
      },
      {
        id: 'W-002', 
        name: 'Washer 2',
        status: 'running',
        type: 'washer',
        reservedUntil: new Date(Date.now() + 15 * 60000).toISOString(),
        currentService: 'wash',
        dailyRevenue: 189.25,
        dailyCycles: 28,
        ageInMonths: 24,
        daysSinceLastMaintenance: 45
      },
      {
        id: 'D-001',
        name: 'Dryer 1',
        status: 'available',
        type: 'dryer',
        reservedUntil: null,
        currentService: null,
        dailyRevenue: 98.50,
        dailyCycles: 18,
        ageInMonths: 20,
        daysSinceLastMaintenance: 8
      }
    ];
  }

  async updateMachineStatus(machineId: string, statusData: any): Promise<void> {
    console.log(`Machine ${machineId} status updated:`, statusData);
  }

  // Transaction operations for POS
  async createTransaction(transactionData: any): Promise<any> {
    console.log('Transaction created:', transactionData);
    return transactionData;
  }
}

export const storage = new DatabaseStorage();