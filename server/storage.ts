import { users, consultations, connections, fundingApplications, type User, type InsertUser, type Consultation, type InsertConsultation, type Connection, type InsertConnection, type FundingApplication, type InsertFundingApplication } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createConsultation(consultation: InsertConsultation): Promise<Consultation>;
  createConnection(connection: InsertConnection): Promise<Connection>;
  createFundingApplication(application: InsertFundingApplication): Promise<FundingApplication>;
  getConsultations(): Promise<Consultation[]>;
  getConnections(): Promise<Connection[]>;
  getFundingApplications(): Promise<FundingApplication[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createConsultation(consultation: InsertConsultation): Promise<Consultation> {
    const [result] = await db
      .insert(consultations)
      .values(consultation)
      .returning();
    return result;
  }

  async createConnection(connection: InsertConnection): Promise<Connection> {
    const [result] = await db
      .insert(connections)
      .values(connection)
      .returning();
    return result;
  }

  async createFundingApplication(application: InsertFundingApplication): Promise<FundingApplication> {
    const [result] = await db
      .insert(fundingApplications)
      .values(application)
      .returning();
    return result;
  }

  async getConsultations(): Promise<Consultation[]> {
    return await db.select().from(consultations);
  }

  async getConnections(): Promise<Connection[]> {
    return await db.select().from(connections);
  }

  async getFundingApplications(): Promise<FundingApplication[]> {
    return await db.select().from(fundingApplications);
  }
}

export const storage = new DatabaseStorage();