import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, decimal, jsonb, boolean, index } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { relations } from "drizzle-orm";
import { z } from "zod";

// Session storage table for authentication
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Users table - core authentication and customer management
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password"), // Optional - for traditional auth
  firstName: text("first_name"),
  lastName: text("last_name"),
  phone: text("phone"),
  company: text("company"),
  businessType: text("business_type"), // laundromat, car_wash, restaurant, etc.
  profileImageUrl: text("profile_image_url"),
  stripeCustomerId: text("stripe_customer_id").unique(),
  stripeSubscriptionId: text("stripe_subscription_id"),
  subscriptionStatus: text("subscription_status").default("trial"), // trial, active, canceled, past_due
  subscriptionTier: text("subscription_tier").default("starter"), // starter, professional, enterprise
  trialEndsAt: timestamp("trial_ends_at").default(sql`now() + interval '10 days'`),
  role: text("role").default("customer"), // customer, admin
  isVerified: boolean("is_verified").default(true),
  loginCount: integer("login_count").default(0),
  lastLogin: timestamp("last_login"),
  ipAddress: text("ip_address"), // Track IP for abuse prevention
  userAgent: text("user_agent"), // Track device for abuse prevention
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Trial abuse tracking
export const trialAttempts = pgTable("trial_attempts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  ipAddress: text("ip_address").notNull(),
  userAgent: text("user_agent"),
  phone: text("phone"),
  blocked: boolean("blocked").default(false),
  blockReason: text("block_reason"),
  attemptCount: integer("attempt_count").default(1),
  lastAttempt: timestamp("last_attempt").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Magic link tokens for secure authentication
export const magicTokens = pgTable("magic_tokens", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull(),
  token: text("token").notNull().unique(),
  expiresAt: timestamp("expires_at").notNull(),
  used: boolean("used").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Service Guy AI diagnostics history
export const aiDiagnoses = pgTable("ai_diagnoses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  equipmentType: text("equipment_type").notNull(), // washer, dryer, etc
  symptoms: jsonb("symptoms").notNull(), // array of symptoms
  diagnosis: jsonb("diagnosis").notNull(), // AI diagnosis result
  confidence: integer("confidence").notNull(), // 0-100
  estimatedCost: text("estimated_cost"),
  parts: jsonb("parts"), // recommended parts
  resolved: boolean("resolved").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Location analysis orders
export const locationOrders = pgTable("location_orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  packageType: text("package_type").notNull(), // quick, professional, enterprise
  amount: text("amount").notNull(), // Store as string to avoid decimal issues
  status: text("status").default("pending").notNull(),
  address: text("address").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  zipCode: text("zip_code").notNull(),
  analysisData: jsonb("analysis_data"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
});

// Parts orders for Service Guy AI
export const partsOrders = pgTable("parts_orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  diagnosisId: varchar("diagnosis_id").references(() => aiDiagnoses.id),
  parts: jsonb("parts").notNull(), // array of parts with prices
  totalAmount: text("total_amount").notNull(),
  status: text("status").default("pending").notNull(),
  supplierOrderId: text("supplier_order_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Business consultations
export const consultations = pgTable("consultations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  company: text("company"),
  consultationType: text("consultation_type").notNull(), // funding, location, business
  message: text("message"),
  status: text("status").default("pending").notNull(),
  scheduledAt: timestamp("scheduled_at"),
  completedAt: timestamp("completed_at"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Funding applications
export const fundingApplications = pgTable("funding_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  fundingType: text("funding_type").notNull(), // startup, business, acquisition
  amount: text("amount"), // Store as string
  purpose: text("purpose"),
  businessExperience: text("business_experience"),
  collateral: text("collateral"),
  status: text("status").default("pending").notNull(),
  score: integer("score").default(0), // qualification score 0-100
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  aiDiagnoses: many(aiDiagnoses),
  locationOrders: many(locationOrders),
  partsOrders: many(partsOrders),
  consultations: many(consultations),
  fundingApplications: many(fundingApplications),
}));

export const aiDiagnosesRelations = relations(aiDiagnoses, ({ one, many }) => ({
  user: one(users, {
    fields: [aiDiagnoses.userId],
    references: [users.id],
  }),
  partsOrders: many(partsOrders),
}));

export const locationOrdersRelations = relations(locationOrders, ({ one }) => ({
  user: one(users, {
    fields: [locationOrders.userId],
    references: [users.id],
  }),
}));

export const partsOrdersRelations = relations(partsOrders, ({ one }) => ({
  user: one(users, {
    fields: [partsOrders.userId],
    references: [users.id],
  }),
  diagnosis: one(aiDiagnoses, {
    fields: [partsOrders.diagnosisId],
    references: [aiDiagnoses.id],
  }),
}));

export const consultationsRelations = relations(consultations, ({ one }) => ({
  user: one(users, {
    fields: [consultations.userId],
    references: [users.id],
  }),
}));

export const fundingApplicationsRelations = relations(fundingApplications, ({ one }) => ({
  user: one(users, {
    fields: [fundingApplications.userId],
    references: [users.id],
  }),
}));

// Type definitions
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type MagicToken = typeof magicTokens.$inferSelect;
export type InsertMagicToken = typeof magicTokens.$inferInsert;
export type TrialAttempt = typeof trialAttempts.$inferSelect;
export type InsertTrialAttempt = typeof trialAttempts.$inferInsert;
export type AIDiagnosis = typeof aiDiagnoses.$inferSelect;
export type LocationOrder = typeof locationOrders.$inferSelect;
export type InsertLocationOrder = typeof locationOrders.$inferInsert;
export type PartsOrder = typeof partsOrders.$inferSelect;
export type Consultation = typeof consultations.$inferSelect;
export type InsertConsultation = typeof consultations.$inferInsert;
export type FundingApplication = typeof fundingApplications.$inferSelect;
export type InsertFundingApplication = typeof fundingApplications.$inferInsert;

// Zod schemas for validation
export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  stripeCustomerId: true,
  stripeSubscriptionId: true,
  lastLogin: true,
  loginCount: true,
  trialEndsAt: true,
}).extend({
  email: z.string().email(),
  password: z.string().min(8, "Password must be at least 8 characters").optional(),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z.string().optional(),
  company: z.string().optional(),
  businessType: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  company: z.string().optional(),
  businessType: z.string().optional(),
});

export const magicLinkRequestSchema = z.object({
  email: z.string().email("Invalid email address"),
  firstName: z.string().min(1, "First name is required").optional(),
  lastName: z.string().min(1, "Last name is required").optional(),
  company: z.string().optional(),
});

export const insertLocationOrderSchema = createInsertSchema(locationOrders).omit({
  id: true,
  userId: true,
  analysisData: true,
  createdAt: true,
  completedAt: true,
}).extend({
  packageType: z.enum(["quick", "professional", "enterprise"]),
  amount: z.string(),
});

export const insertConsultationSchema = createInsertSchema(consultations).omit({
  id: true,
  userId: true,
  scheduledAt: true,
  completedAt: true,
  notes: true,
  createdAt: true,
}).extend({
  consultationType: z.enum(["funding", "location", "business"]),
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().optional(),
});

export const insertFundingApplicationSchema = createInsertSchema(fundingApplications).omit({
  id: true,
  userId: true,
  status: true,
  score: true,
  notes: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(1),
  fundingType: z.enum(["startup", "business", "acquisition"]),
  amount: z.string().optional(),
  purpose: z.string().optional(),
  businessExperience: z.string().optional(),
  collateral: z.string().optional(),
});

export const insertTrialAttemptSchema = createInsertSchema(trialAttempts).omit({
  id: true,
  createdAt: true,
  blocked: true,
  blockReason: true,
  attemptCount: true,
  lastAttempt: true,
});

export type InsertTrialAttemptType = z.infer<typeof insertTrialAttemptSchema>;

export type InsertFundingApplicationType = z.infer<typeof insertFundingApplicationSchema>;

// POS SYSTEM TABLES
export const customers = pgTable("customers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: varchar("first_name").notNull(),
  lastName: varchar("last_name").notNull(),
  email: varchar("email").unique().notNull(),
  phone: varchar("phone"),
  loyaltyPoints: integer("loyalty_points").default(0),
  totalSpent: decimal("total_spent", { precision: 10, scale: 2 }).default("0.00"),
  visitCount: integer("visit_count").default(0),
  lastVisit: timestamp("last_visit").defaultNow(),
  stripeCustomerId: varchar("stripe_customer_id"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const machines = pgTable("machines", {
  id: varchar("id").primaryKey(),
  name: varchar("name").notNull(),
  type: varchar("type").notNull(),
  status: varchar("status").notNull().default("available"),
  currentTransactionId: varchar("current_transaction_id"),
  timeRemaining: integer("time_remaining").default(0),
  temperature: decimal("temperature", { precision: 5, scale: 2 }).default("0.00"),
  vibration: decimal("vibration", { precision: 5, scale: 2 }).default("0.00"),
  efficiency: decimal("efficiency", { precision: 5, scale: 2 }).default("0.00"),
  cyclesCompleted: integer("cycles_completed").default(0),
  totalRevenue: decimal("total_revenue", { precision: 10, scale: 2 }).default("0.00"),
  todayRevenue: decimal("today_revenue", { precision: 10, scale: 2 }).default("0.00"),
  lastMaintenance: timestamp("last_maintenance"),
  alerts: jsonb("alerts").default("[]"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey(),
  timestamp: timestamp("timestamp").defaultNow(),
  customerId: varchar("customer_id").references(() => customers.id),
  customerName: varchar("customer_name"),
  items: jsonb("items").notNull(),
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  tax: decimal("tax", { precision: 10, scale: 2 }).notNull(),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  paymentMethod: varchar("payment_method").notNull(),
  paymentIntentId: varchar("payment_intent_id"),
  status: varchar("status").notNull().default("pending"),
  machineAssignments: jsonb("machine_assignments").default("[]"),
  receiptNumber: varchar("receipt_number").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export type Customer = typeof customers.$inferSelect;
export type InsertCustomer = typeof customers.$inferInsert;
export type Machine = typeof machines.$inferSelect;
export type InsertMachine = typeof machines.$inferInsert;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = typeof transactions.$inferInsert;