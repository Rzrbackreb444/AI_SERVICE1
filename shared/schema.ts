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

// Full customer management system
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  phone: text("phone"),
  company: text("company"),
  stripeCustomerId: text("stripe_customer_id").unique(),
  stripeSubscriptionId: text("stripe_subscription_id"),
  subscriptionStatus: text("subscription_status").default("none"), // none, active, canceled, past_due
  role: text("role").default("customer"), // customer, admin
  isVerified: boolean("is_verified").default(true), // Auto-verified with magic links
  lastLogin: timestamp("last_login"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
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

// Location analysis orders with real payment tracking
export const locationAnalysisOrders = pgTable("location_analysis_orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  stripePaymentIntentId: text("stripe_payment_intent_id").unique(),
  packageType: text("package_type").notNull(), // quick, professional, enterprise
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  currency: text("currency").default("usd").notNull(),
  status: text("status").default("pending").notNull(), // pending, paid, processing, completed, failed
  locationAddress: text("location_address").notNull(),
  locationCity: text("location_city").notNull(),
  locationState: text("location_state").notNull(),
  locationZip: text("location_zip").notNull(),
  analysisData: jsonb("analysis_data"), // Stores real Census API results
  reportUrl: text("report_url"), // PDF report location
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Service requests for diagnostics and consultations
export const serviceRequests = pgTable("service_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  serviceType: text("service_type").notNull(), // consultation, diagnostic, emergency
  priority: text("priority").default("normal").notNull(), // low, normal, high, emergency
  subject: text("subject").notNull(),
  description: text("description").notNull(),
  equipmentInfo: jsonb("equipment_info"), // Equipment details for diagnostics
  status: text("status").default("open").notNull(), // open, in_progress, resolved, closed
  assignedTo: text("assigned_to"), // Technician/consultant name
  resolution: text("resolution"),
  estimatedCost: decimal("estimated_cost", { precision: 10, scale: 2 }),
  actualCost: decimal("actual_cost", { precision: 10, scale: 2 }),
  resolvedAt: timestamp("resolved_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const consultations = pgTable("consultations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  consultationType: text("consultation_type").notNull(), // funding, location, business
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  currentSituation: text("current_situation").notNull(),
  interests: text("interests").array(),
  message: text("message"),
  status: text("status").default("pending").notNull(),
  scheduledAt: timestamp("scheduled_at"),
  completedAt: timestamp("completed_at"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const connections = pgTable("connections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyName: text("company_name").notNull(),
  contactName: text("contact_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  website: text("website"),
  connectionType: text("connection_type").notNull(),
  businessType: text("business_type"),
  description: text("description").notNull(),
  status: text("status").default("pending").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const fundingApplications = pgTable("funding_applications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  fundingType: text("funding_type").notNull(), // startup, business, acquisition
  amount: decimal("amount", { precision: 12, scale: 2 }),
  purpose: text("purpose"),
  creditScore: integer("credit_score"),
  businessExperience: text("business_experience"),
  collateral: text("collateral"),
  downPayment: decimal("down_payment", { precision: 12, scale: 2 }),
  status: text("status").default("pending").notNull(), // pending, reviewing, approved, denied, funded
  approvalAmount: decimal("approval_amount", { precision: 12, scale: 2 }),
  interestRate: decimal("interest_rate", { precision: 5, scale: 2 }),
  termMonths: integer("term_months"),
  lenderName: text("lender_name"),
  notes: text("notes"),
  documentsRequired: text("documents_required").array(),
  documentsReceived: text("documents_received").array(),
  approvedAt: timestamp("approved_at"),
  fundedAt: timestamp("funded_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Parts orders from the diagnostic system
export const partsOrders = pgTable("parts_orders", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  serviceRequestId: varchar("service_request_id").references(() => serviceRequests.id),
  supplier: text("supplier").notNull(), // dextronics, continental, etc.
  orderItems: jsonb("order_items").notNull(), // Array of {partNumber, description, quantity, price}
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  shipping: decimal("shipping", { precision: 10, scale: 2 }).default("0"),
  tax: decimal("tax", { precision: 10, scale: 2 }).default("0"),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  status: text("status").default("pending").notNull(), // pending, ordered, shipped, delivered
  supplierOrderId: text("supplier_order_id"),
  trackingNumber: text("tracking_number"),
  estimatedDelivery: timestamp("estimated_delivery"),
  deliveredAt: timestamp("delivered_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  locationAnalysisOrders: many(locationAnalysisOrders),
  serviceRequests: many(serviceRequests),
  consultations: many(consultations),
  fundingApplications: many(fundingApplications),
  partsOrders: many(partsOrders),
}));

export const locationAnalysisOrdersRelations = relations(locationAnalysisOrders, ({ one }) => ({
  user: one(users, {
    fields: [locationAnalysisOrders.userId],
    references: [users.id],
  }),
}));

export const serviceRequestsRelations = relations(serviceRequests, ({ one, many }) => ({
  user: one(users, {
    fields: [serviceRequests.userId],
    references: [users.id],
  }),
  partsOrders: many(partsOrders),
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

export const partsOrdersRelations = relations(partsOrders, ({ one }) => ({
  user: one(users, {
    fields: [partsOrders.userId],
    references: [users.id],
  }),
  serviceRequest: one(serviceRequests, {
    fields: [partsOrders.serviceRequestId],
    references: [serviceRequests.id],
  }),
}));

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  locationAnalysisOrders: many(locationAnalysisOrders),
  serviceRequests: many(serviceRequests),
  consultations: many(consultations),
  fundingApplications: many(fundingApplications),
  partsOrders: many(partsOrders),
}));

// Schema exports
export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

export type MagicToken = typeof magicTokens.$inferSelect;
export type InsertMagicToken = typeof magicTokens.$inferInsert;

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  stripeCustomerId: true,
  stripeSubscriptionId: true,
  lastLogin: true,
}).extend({
  email: z.string().email(),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  phone: z.string().optional(),
  company: z.string().optional(),
});

// Magic link authentication schemas
export const magicLinkRequestSchema = z.object({
  email: z.string().email("Invalid email address"),
  firstName: z.string().min(1, "First name is required").optional(),
  lastName: z.string().min(1, "Last name is required").optional(),
  company: z.string().optional(),
});

export const magicLinkVerifySchema = z.object({
  token: z.string().min(1, "Token is required"),
});

export const insertLocationAnalysisOrderSchema = createInsertSchema(locationAnalysisOrders).omit({
  id: true,
  userId: true,
  stripePaymentIntentId: true,
  analysisData: true,
  reportUrl: true,
  completedAt: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  packageType: z.enum(["quick", "professional", "enterprise"]),
  amount: z.string().transform(val => parseFloat(val)),
});

export const insertServiceRequestSchema = createInsertSchema(serviceRequests).omit({
  id: true,
  userId: true,
  assignedTo: true,
  resolution: true,
  estimatedCost: true,
  actualCost: true,
  resolvedAt: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  serviceType: z.enum(["consultation", "diagnostic", "emergency"]),
  priority: z.enum(["low", "normal", "high", "emergency"]).default("normal"),
});

export const insertConsultationSchema = createInsertSchema(consultations).omit({
  id: true,
  userId: true,
  scheduledAt: true,
  completedAt: true,
  notes: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  consultationType: z.enum(["funding", "location", "business"]),
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  message: z.string().optional(),
  currentSituation: z.string().optional(),
});

export const insertFundingApplicationSchema = createInsertSchema(fundingApplications).omit({
  id: true,
  userId: true,
  approvalAmount: true,
  interestRate: true,
  termMonths: true,
  lenderName: true,
  notes: true,
  documentsRequired: true,
  documentsReceived: true,
  approvedAt: true,
  fundedAt: true,
  createdAt: true,
  updatedAt: true,
}).extend({
  name: z.string().min(1),
  email: z.string().email(),
  fundingType: z.enum(["startup", "business", "acquisition"]),
  phone: z.string().optional(),
  purpose: z.string().optional(),
  businessExperience: z.string().optional(),
  collateral: z.string().optional(),
  amount: z.coerce.number().optional(),
  downPayment: z.coerce.number().optional(),
});

// Authentication schemas
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

export const registerSchema = insertUserSchema.extend({
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

// Types
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
export type LocationAnalysisOrder = typeof locationAnalysisOrders.$inferSelect;
export type InsertLocationAnalysisOrder = z.infer<typeof insertLocationAnalysisOrderSchema>;
export type ServiceRequest = typeof serviceRequests.$inferSelect;
export type InsertServiceRequest = z.infer<typeof insertServiceRequestSchema>;
export type Consultation = typeof consultations.$inferSelect;
export type InsertConsultation = z.infer<typeof insertConsultationSchema>;
export type FundingApplication = typeof fundingApplications.$inferSelect;
export type InsertFundingApplication = z.infer<typeof insertFundingApplicationSchema>;
export type PartsOrder = typeof partsOrders.$inferSelect;
export type LoginData = z.infer<typeof loginSchema>;
export type RegisterData = z.infer<typeof registerSchema>;