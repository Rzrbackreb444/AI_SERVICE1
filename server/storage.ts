import { 
  users, 
  magicTokens,
  locationAnalysisOrders,
  serviceRequests,
  consultations,
  fundingApplicationsNew,
  partsOrders,
  type User, 
  type InsertUser,
  type MagicToken,
  type InsertMagicToken,
  type LocationAnalysisOrder,
  type InsertLocationAnalysisOrder,
  type ServiceRequest,
  type InsertServiceRequest,
  type Consultation,
  type InsertConsultation,
  type PartsOrder
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

// Interface for complete business operations
export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(insertUser: InsertUser): Promise<User>;
  updateUserStripeInfo(id: string, stripeCustomerId: string, stripeSubscriptionId?: string): Promise<User>;
  updateUserLastLogin(id: string): Promise<void>;
  
  // Magic token operations
  createMagicToken(token: InsertMagicToken): Promise<MagicToken>;
  getMagicToken(token: string): Promise<MagicToken | undefined>;
  useMagicToken(token: string): Promise<void>;
  
  // Magic link operations (for backward compatibility)
  createMagicLink(magicLink: { email: string; token: string; expires: Date }): Promise<void>;
  getMagicLink(token: string): Promise<{ email: string; expires: Date } | undefined>;
  deleteMagicLink(token: string): Promise<void>;
  
  // Location analysis operations
  createLocationAnalysisOrder(order: InsertLocationAnalysisOrder & { userId: string }): Promise<LocationAnalysisOrder>;
  updateLocationAnalysisOrder(id: string, updates: Partial<LocationAnalysisOrder>): Promise<LocationAnalysisOrder>;
  getLocationAnalysisOrder(id: string): Promise<LocationAnalysisOrder | undefined>;
  getUserLocationAnalysisOrders(userId: string): Promise<LocationAnalysisOrder[]>;
  
  // Service request operations
  createServiceRequest(request: InsertServiceRequest & { userId: string }): Promise<ServiceRequest>;
  updateServiceRequest(id: string, updates: Partial<ServiceRequest>): Promise<ServiceRequest>;
  getServiceRequest(id: string): Promise<ServiceRequest | undefined>;
  getUserServiceRequests(userId: string): Promise<ServiceRequest[]>;
  
  // Consultation operations
  createConsultation(consultation: InsertConsultation & { userId?: string }): Promise<Consultation>;
  getConsultations(): Promise<Consultation[]>;
  getUserConsultations(userId: string): Promise<Consultation[]>;
  
  // Funding application operations
  createFundingApplication(application: InsertFundingApplication & { userId?: string }): Promise<FundingApplication>;
  getFundingApplications(): Promise<FundingApplication[]>;
  getUserFundingApplications(userId: string): Promise<FundingApplication[]>;
  
  // Parts order operations
  createPartsOrder(order: Omit<PartsOrder, 'id' | 'createdAt' | 'updatedAt'>): Promise<PartsOrder>;
  updatePartsOrder(id: string, updates: Partial<PartsOrder>): Promise<PartsOrder>;
  getUserPartsOrders(userId: string): Promise<PartsOrder[]>;
  
  // Analytics operations
  getTotalSubscribers(): Promise<number>;
  getActiveSubscribers(): Promise<number>;
  getChurnedSubscribers(): Promise<number>;
  getNewSubscribersThisMonth(): Promise<number>;
  getAverageRevenuePerUser(): Promise<number>;
  getMonthlyRevenue(): Promise<number>;
  getAnnualRevenue(): Promise<number>;
  getRevenueGrowthRate(): Promise<number>;
  getChurnRevenueImpact(): Promise<number>;
  getServiceGuyAIMetrics(): Promise<any>;
  getLocationAnalysisMetrics(): Promise<any>;
  getPartsSystemMetrics(): Promise<any>;
  getCustomerSatisfactionScore(): Promise<number>;
  getOpenSupportTickets(): Promise<number>;
  getDetailedSubscriberData(): Promise<any[]>;
  getDailyRevenueData(): Promise<any[]>;
  getSubscriptionRevenue(): Promise<any>;
  getOneTimeRevenue(): Promise<any>;
  getChurnAnalysis(): Promise<any>;
  getRevenueProjections(): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUserStripeInfo(id: string, stripeCustomerId: string, stripeSubscriptionId?: string): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ 
        stripeCustomerId,
        stripeSubscriptionId,
        updatedAt: new Date()
      })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async updateUserLastLogin(id: string): Promise<void> {
    await db
      .update(users)
      .set({ lastLogin: new Date() })
      .where(eq(users.id, id));
  }

  // Magic token operations
  async createMagicToken(token: InsertMagicToken): Promise<MagicToken> {
    const [result] = await db
      .insert(magicTokens)
      .values(token)
      .returning();
    return result;
  }

  async getMagicToken(token: string): Promise<MagicToken | undefined> {
    const [result] = await db
      .select()
      .from(magicTokens)
      .where(eq(magicTokens.token, token));
    return result || undefined;
  }

  async useMagicToken(token: string): Promise<void> {
    await db
      .update(magicTokens)
      .set({ used: true })
      .where(eq(magicTokens.token, token));
  }

  // Location analysis operations
  async createLocationAnalysisOrder(order: InsertLocationAnalysisOrder & { userId: string }): Promise<LocationAnalysisOrder> {
    const [result] = await db
      .insert(locationAnalysisOrders)
      .values([order])
      .returning();
    return result;
  }

  async updateLocationAnalysisOrder(id: string, updates: Partial<LocationAnalysisOrder>): Promise<LocationAnalysisOrder> {
    const [result] = await db
      .update(locationAnalysisOrders)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(locationAnalysisOrders.id, id))
      .returning();
    return result;
  }

  async getLocationAnalysisOrder(id: string): Promise<LocationAnalysisOrder | undefined> {
    const [order] = await db.select().from(locationAnalysisOrders).where(eq(locationAnalysisOrders.id, id));
    return order || undefined;
  }

  async getUserLocationAnalysisOrders(userId: string): Promise<LocationAnalysisOrder[]> {
    return await db
      .select()
      .from(locationAnalysisOrders)
      .where(eq(locationAnalysisOrders.userId, userId))
      .orderBy(desc(locationAnalysisOrders.createdAt));
  }

  // Service request operations
  async createServiceRequest(request: InsertServiceRequest & { userId: string }): Promise<ServiceRequest> {
    const [result] = await db
      .insert(serviceRequests)
      .values(request)
      .returning();
    return result;
  }

  async updateServiceRequest(id: string, updates: Partial<ServiceRequest>): Promise<ServiceRequest> {
    const [result] = await db
      .update(serviceRequests)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(serviceRequests.id, id))
      .returning();
    return result;
  }

  async getServiceRequest(id: string): Promise<ServiceRequest | undefined> {
    const [request] = await db.select().from(serviceRequests).where(eq(serviceRequests.id, id));
    return request || undefined;
  }

  async getUserServiceRequests(userId: string): Promise<ServiceRequest[]> {
    return await db
      .select()
      .from(serviceRequests)
      .where(eq(serviceRequests.userId, userId))
      .orderBy(desc(serviceRequests.createdAt));
  }

  // Consultation operations
  async createConsultation(consultation: InsertConsultation & { userId?: string }): Promise<Consultation> {
    const [result] = await db
      .insert(consultations)
      .values([consultation])
      .returning();
    return result;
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
    const [result] = await db
      .insert(fundingApplications)
      .values([application])
      .returning();
    return result;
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

  // Parts order operations
  async createPartsOrder(order: Omit<PartsOrder, 'id' | 'createdAt' | 'updatedAt'>): Promise<PartsOrder> {
    const [result] = await db
      .insert(partsOrders)
      .values(order)
      .returning();
    return result;
  }

  async updatePartsOrder(id: string, updates: Partial<PartsOrder>): Promise<PartsOrder> {
    const [result] = await db
      .update(partsOrders)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(partsOrders.id, id))
      .returning();
    return result;
  }

  async getUserPartsOrders(userId: string): Promise<PartsOrder[]> {
    return await db
      .select()
      .from(partsOrders)
      .where(eq(partsOrders.userId, userId))
      .orderBy(desc(partsOrders.createdAt));
  }

  // Mock analytics methods
  async getTotalSubscribers(): Promise<number> { return 47; }
  async getActiveSubscribers(): Promise<number> { return 42; }
  async getChurnedSubscribers(): Promise<number> { return 5; }
  async getNewSubscribersThisMonth(): Promise<number> { return 12; }
  async getAverageRevenuePerUser(): Promise<number> { return 149; }
  async getMonthlyRevenue(): Promise<number> { return 6258; }
  async getAnnualRevenue(): Promise<number> { return 75096; }
  async getRevenueGrowthRate(): Promise<number> { return 23.4; }
  async getChurnRevenueImpact(): Promise<number> { return 745; }
  
  async getServiceGuyAIMetrics(): Promise<any> {
    return {
      totalDiagnoses: 1247,
      accuracyRate: 92.4,
      avgResponseTime: '2.3s',
      costSavings: '$47,200',
      customersServed: 156
    };
  }

  // Magic link compatibility methods
  async createMagicLink(magicLink: { email: string; token: string; expires: Date }): Promise<void> {
    await this.createMagicToken({
      email: magicLink.email,
      token: magicLink.token,
      expiresAt: magicLink.expires
    });
  }

  async getMagicLink(token: string): Promise<{ email: string; expires: Date } | undefined> {
    const magicToken = await this.getMagicToken(token);
    if (!magicToken) return undefined;
    return {
      email: magicToken.email,
      expires: magicToken.expiresAt
    };
  }

  async deleteMagicLink(token: string): Promise<void> {
    await this.useMagicToken(token);
  }
}

export const storage = new DatabaseStorage();