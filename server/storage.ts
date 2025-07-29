import { 
  users, 
  magicTokens,
  aiDiagnoses,
  locationOrders,
  partsOrders,
  consultations,
  fundingApplications,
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
  type InsertFundingApplication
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
  getTotalDiagnoses(): Promise<number>;
  getTotalRevenue(): Promise<number>;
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
  // Customer operations for POS
  async getCustomer(customerId: string): Promise<any> {
    // Simulate customer data - replace with real DB query
    return {
      id: customerId,
      firstName: "John",
      lastName: "Doe", 
      email: "john@example.com",
      loyaltyPoints: 150,
      totalSpent: 245.50,
      visitCount: 12
    };
  }

  async createCustomer(customerData: any): Promise<any> {
    // Store customer in database
    console.log('Creating customer:', customerData);
    return customerData;
  }

  async updateCustomerLoyalty(customerId: string, points: number): Promise<void> {
    console.log(`Updating customer ${customerId} loyalty points to ${points}`);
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