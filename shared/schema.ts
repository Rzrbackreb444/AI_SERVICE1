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

// Automated funding applications with qualification scoring
export const fundingApplicationsNew = pgTable("funding_applications_v2", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  
  // Personal Information
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  
  // Business Information
  businessName: text("business_name"),
  businessType: text("business_type").notNull(),
  yearsInBusiness: text("years_in_business").notNull(),
  currentRevenue: text("current_revenue"),
  
  // Funding Details
  fundingType: text("funding_type").notNull(),
  requestedAmount: text("requested_amount").notNull(),
  purposeOfFunds: text("purpose_of_funds").notNull(),
  timeframe: text("timeframe"),
  
  // Financial Information
  creditScore: text("credit_score").notNull(),
  monthlyRevenue: text("monthly_revenue").notNull(),
  monthlyExpenses: text("monthly_expenses"),
  existingDebt: text("existing_debt"),
  
  // Property Information
  propertyAddress: text("property_address"),
  propertyStatus: text("property_status").notNull(),
  demographicsNotes: text("demographics_notes"),
  
  // Additional
  additionalInfo: text("additional_info"),
  referralSource: text("referral_source").default("The Laundromat Facebook Group"),
  
  // Agreements
  consentToContact: boolean("consent_to_contact").notNull(),
  privacyAgreement: boolean("privacy_agreement").notNull(),
  
  // Automatic Qualification
  qualificationScore: integer("qualification_score"), // 0-100 score
  qualificationLevel: text("qualification_level"), // hot, warm, cold, unqualified
  autoQualificationNotes: text("auto_qualification_notes"),
  
  // Processing Status
  status: text("status").default("pending").notNull(), // pending, qualified, contacted, approved, rejected
  contactedAt: timestamp("contacted_at"),
  assignedTo: text("assigned_to"), // Email of assigned agent
  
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
  fundingApplicationsNew: many(fundingApplicationsNew),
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

export const fundingApplicationsNewRelations = relations(fundingApplicationsNew, ({ one }) => ({
  user: one(users, {
    fields: [fundingApplicationsNew.firstName],
    references: [users.firstName],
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

export const insertFundingApplicationSchema = createInsertSchema(fundingApplicationsNew).omit({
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