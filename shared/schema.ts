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

// Customer management for POS system
export const customers = pgTable("customers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id), // business owner
  phone: text("phone").notNull().unique(),
  name: text("name"),
  email: text("email"),
  address: text("address"),
  city: text("city"),
  state: text("state"),
  zipCode: text("zip_code"),
  loyaltyPoints: integer("loyalty_points").default(0),
  totalSpent: decimal("total_spent", { precision: 10, scale: 2 }).default("0.00"),
  visitCount: integer("visit_count").default(0),
  lastVisit: timestamp("last_visit"),
  notes: text("notes"),
  status: text("status").default("active"), // active, inactive, blocked
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Real POS transactions with Stripe integration
export const transactions = pgTable("transactions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id), // business owner
  customerId: varchar("customer_id").references(() => customers.id),
  receiptNumber: text("receipt_number").notNull().unique(),
  items: jsonb("items").notNull(), // array of items with service, quantity, price
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  taxRate: decimal("tax_rate", { precision: 5, scale: 4 }).notNull(),
  taxAmount: decimal("tax_amount", { precision: 10, scale: 2 }).notNull(),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  paymentMethod: text("payment_method").notNull(), // card, cash, check
  paymentIntentId: text("payment_intent_id"), // Stripe payment intent ID
  status: text("status").default("completed"), // pending, completed, refunded, failed
  notes: text("notes"),
  loyaltyPointsEarned: integer("loyalty_points_earned").default(0),
  loyaltyPointsUsed: integer("loyalty_points_used").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  processedAt: timestamp("processed_at"),
});

// Business analytics tracking
export const businessMetrics = pgTable("business_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  date: timestamp("date").defaultNow().notNull(),
  dailyRevenue: decimal("daily_revenue", { precision: 10, scale: 2 }).default("0.00"),
  transactionCount: integer("transaction_count").default(0),
  customerCount: integer("customer_count").default(0),
  avgTransactionValue: decimal("avg_transaction_value", { precision: 10, scale: 2 }).default("0.00"),
  equipmentUptime: decimal("equipment_uptime", { precision: 5, scale: 2 }).default("100.00"),
  serviceCalls: integer("service_calls").default(0),
  maintenanceCost: decimal("maintenance_cost", { precision: 10, scale: 2 }).default("0.00"),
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

// Enterprise AI diagnostics with full audit trail
export const aiDiagnoses = pgTable("ai_diagnoses", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id),
  companyId: varchar("company_id"), // For enterprise multi-tenant
  equipmentType: text("equipment_type").notNull(),
  equipmentModel: text("equipment_model"),
  equipmentSerialNumber: text("equipment_serial_number"),
  symptoms: jsonb("symptoms").notNull(),
  diagnosis: jsonb("diagnosis").notNull(),
  confidence: integer("confidence").notNull(),
  estimatedCost: decimal("estimated_cost", { precision: 10, scale: 2 }),
  urgency: text("urgency").notNull(), // low, medium, high, critical
  status: text("status").default("pending"), // pending, in_progress, resolved, escalated
  technicianAssigned: text("technician_assigned"),
  actualCost: decimal("actual_cost", { precision: 10, scale: 2 }),
  resolutionTime: integer("resolution_time_hours"),
  customerSatisfaction: integer("customer_satisfaction"), // 1-5 rating
  followUpRequired: boolean("follow_up_required").default(false),
  followUpDate: timestamp("follow_up_date"),
  aiModelUsed: text("ai_model_used").default("gpt-4o"),
  processingTime: integer("processing_time_ms"),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  parts: jsonb("parts"), // recommended parts
  resolved: boolean("resolved").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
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
  customers: many(customers),
  transactions: many(transactions),
  businessMetrics: many(businessMetrics),
  aiDiagnoses: many(aiDiagnoses),
  locationOrders: many(locationOrders),
  partsOrders: many(partsOrders),
  consultations: many(consultations),
  fundingApplications: many(fundingApplications),
}));

export const customersRelations = relations(customers, ({ one, many }) => ({
  user: one(users, { fields: [customers.userId], references: [users.id] }),
  transactions: many(transactions),
}));

export const transactionsRelations = relations(transactions, ({ one }) => ({
  user: one(users, { fields: [transactions.userId], references: [users.id] }),
  customer: one(customers, { fields: [transactions.customerId], references: [customers.id] }),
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
export type DatingProfile = typeof datingProfiles.$inferSelect;
export type InsertDatingProfile = typeof datingProfiles.$inferInsert;
export type DatingSwipe = typeof datingSwipes.$inferSelect;
export type InsertDatingSwipe = typeof datingSwipes.$inferInsert;
export type DatingMatch = typeof datingMatches.$inferSelect;
export type InsertDatingMatch = typeof datingMatches.$inferInsert;
export type DatingMessage = typeof datingMessages.$inferSelect;
export type InsertDatingMessage = typeof datingMessages.$inferInsert;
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
export type Customer = typeof customers.$inferSelect;
export type InsertCustomer = typeof customers.$inferInsert;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = typeof transactions.$inferInsert;
export type BusinessMetric = typeof businessMetrics.$inferSelect;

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

// Dating Platform Tables
export const datingProfiles = pgTable("dating_profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  age: integer("age").notNull(),
  bio: text("bio"),
  location: varchar("location"),
  photos: varchar("photos").array().default(sql`'{}'`),
  interests: varchar("interests").array().default(sql`'{}'`),
  occupation: varchar("occupation"),
  education: varchar("education"),
  height: varchar("height"),
  lookingFor: varchar("looking_for"), // relationship, casual, friends
  ageRangeMin: integer("age_range_min").default(18),
  ageRangeMax: integer("age_range_max").default(50),
  maxDistance: integer("max_distance").default(50), // km
  isVisible: boolean("is_visible").default(true),
  isPremium: boolean("is_premium").default(false),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const datingSwipes = pgTable("dating_swipes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  swiperId: varchar("swiper_id").references(() => users.id).notNull(),
  swipedId: varchar("swiped_id").references(() => users.id).notNull(),
  direction: varchar("direction").notNull(), // 'left', 'right', 'super'
  createdAt: timestamp("created_at").defaultNow(),
});

export const datingMatches = pgTable("dating_matches", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  user1Id: varchar("user1_id").references(() => users.id).notNull(),
  user2Id: varchar("user2_id").references(() => users.id).notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const datingMessages = pgTable("dating_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  matchId: varchar("match_id").references(() => datingMatches.id).notNull(),
  senderId: varchar("sender_id").references(() => users.id).notNull(),
  content: text("content").notNull(),
  messageType: varchar("message_type").default("text"), // text, image, gif
  isRead: boolean("is_read").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Dating platform relations  
export const datingProfilesRelations = relations(datingProfiles, ({ one }) => ({
  user: one(users, {
    fields: [datingProfiles.userId],
    references: [users.id],
  }),
}));

export const datingSwipesRelations = relations(datingSwipes, ({ one }) => ({
  swiper: one(users, {
    fields: [datingSwipes.swiperId],
    references: [users.id],
  }),
  swiped: one(users, {
    fields: [datingSwipes.swipedId],
    references: [users.id],
  }),
}));

export const datingMatchesRelations = relations(datingMatches, ({ one, many }) => ({
  user1: one(users, {
    fields: [datingMatches.user1Id],
    references: [users.id],
  }),
  user2: one(users, {
    fields: [datingMatches.user2Id],
    references: [users.id],
  }),
  messages: many(datingMessages),
}));

export const datingMessagesRelations = relations(datingMessages, ({ one }) => ({
  match: one(datingMatches, {
    fields: [datingMessages.matchId],
    references: [datingMatches.id],
  }),
  sender: one(users, {
    fields: [datingMessages.senderId],
    references: [users.id],
  }),
}));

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

// POS SYSTEM TABLES (reusing enhanced customers table from above)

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

// Reusing enhanced transactions table from above

// ENTERPRISE SUBSCRIPTION MANAGEMENT TABLES

// Subscription plans - comprehensive tier management
export const subscriptionPlans = pgTable("subscription_plans", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(), // Starter, Professional, Enterprise
  description: text("description"),
  stripePriceId: text("stripe_price_id").unique().notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  currency: text("currency").default('usd'),
  interval: text("interval").notNull(), // monthly, yearly
  intervalCount: integer("interval_count").default(1),
  trialPeriodDays: integer("trial_period_days").default(10),
  features: jsonb("features").notNull(), // Array of feature names
  limits: jsonb("limits").notNull(), // Usage limits per feature
  isActive: boolean("is_active").default(true),
  displayOrder: integer("display_order").default(0),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Enhanced user subscriptions
export const subscriptions = pgTable("subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  planId: varchar("plan_id").references(() => subscriptionPlans.id).notNull(),
  stripeSubscriptionId: text("stripe_subscription_id").unique().notNull(),
  stripeCustomerId: text("stripe_customer_id").notNull(),
  status: text("status").notNull(), // active, canceled, past_due, trialing, incomplete
  currentPeriodStart: timestamp("current_period_start"),
  currentPeriodEnd: timestamp("current_period_end"),
  trialStart: timestamp("trial_start"),
  trialEnd: timestamp("trial_end"),
  canceledAt: timestamp("canceled_at"),
  cancelAtPeriodEnd: boolean("cancel_at_period_end").default(false),
  cancelReason: text("cancel_reason"),
  metadata: jsonb("metadata"), // Additional subscription data
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Payment methods management
export const paymentMethods = pgTable("payment_methods", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  stripePaymentMethodId: text("stripe_payment_method_id").unique().notNull(),
  type: text("type").notNull(), // card, bank_account, etc.
  last4: text("last4"),
  brand: text("brand"), // visa, mastercard, etc.
  expMonth: integer("exp_month"),
  expYear: integer("exp_year"),
  isDefault: boolean("is_default").default(false),
  isActive: boolean("is_active").default(true),
  billingDetails: jsonb("billing_details"), // Name, address, etc.
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Comprehensive billing history
export const invoices = pgTable("invoices", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  subscriptionId: varchar("subscription_id").references(() => subscriptions.id),
  stripeInvoiceId: text("stripe_invoice_id").unique().notNull(),
  number: text("number").notNull(),
  amount: decimal("amount", { precision: 10, scale: 2 }).notNull(),
  amountPaid: decimal("amount_paid", { precision: 10, scale: 2 }).default("0.00"),
  currency: text("currency").default('usd'),
  status: text("status").notNull(), // paid, open, void, uncollectible
  paidAt: timestamp("paid_at"),
  dueDate: timestamp("due_date"),
  periodStart: timestamp("period_start"),
  periodEnd: timestamp("period_end"),
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }),
  tax: decimal("tax", { precision: 10, scale: 2 }),
  discount: decimal("discount", { precision: 10, scale: 2 }),
  invoiceUrl: text("invoice_url"),
  pdfUrl: text("pdf_url"),
  metadata: jsonb("metadata"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Usage tracking and analytics
export const usageRecords = pgTable("usage_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  subscriptionId: varchar("subscription_id").references(() => subscriptions.id),
  feature: text("feature").notNull(), // ai_diagnostics, reports_generated, api_calls
  quantity: integer("quantity").default(1),
  unit: text("unit").default('count'), // count, hours, gb
  metadata: jsonb("metadata"),
  billingPeriod: text("billing_period"), // 2025-01, 2025-02
  recordedAt: timestamp("recorded_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Customer support tickets
export const supportTickets = pgTable("support_tickets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  ticketNumber: text("ticket_number").unique().notNull(),
  subject: text("subject").notNull(),
  description: text("description").notNull(),
  status: text("status").default('open'), // open, in_progress, resolved, closed
  priority: text("priority").default('medium'), // low, medium, high, urgent
  category: text("category"), // billing, technical, general, cancellation
  assignedTo: text("assigned_to"),
  tags: jsonb("tags"), // Array of tags
  attachments: jsonb("attachments"), // File attachments
  resolutionTime: integer("resolution_time"), // Minutes to resolution
  satisfaction: integer("satisfaction"), // 1-5 rating
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
  resolvedAt: timestamp("resolved_at"),
});

// Support ticket messages
export const ticketMessages = pgTable("ticket_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  ticketId: varchar("ticket_id").references(() => supportTickets.id).notNull(),
  senderId: varchar("sender_id").references(() => users.id),
  senderType: text("sender_type").notNull(), // customer, agent, system
  message: text("message").notNull(),
  isInternal: boolean("is_internal").default(false),
  attachments: jsonb("attachments"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Webhook events log for audit trail
export const webhookEvents = pgTable("webhook_events", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  stripeEventId: text("stripe_event_id").unique().notNull(),
  eventType: text("event_type").notNull(),
  processed: boolean("processed").default(false),
  processingAttempts: integer("processing_attempts").default(0),
  lastError: text("last_error"),
  data: jsonb("data").notNull(),
  relatedUserId: varchar("related_user_id").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  processedAt: timestamp("processed_at"),
});

// Business metrics and analytics
// Reusing enhanced businessMetrics table from above

// Subscription plan changes audit
export const planChanges = pgTable("plan_changes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").references(() => users.id).notNull(),
  subscriptionId: varchar("subscription_id").references(() => subscriptions.id).notNull(),
  fromPlanId: varchar("from_plan_id").references(() => subscriptionPlans.id),
  toPlanId: varchar("to_plan_id").references(() => subscriptionPlans.id).notNull(),
  changeType: text("change_type").notNull(), // upgrade, downgrade, cancel
  effectiveDate: timestamp("effective_date").notNull(),
  proratedAmount: decimal("prorated_amount", { precision: 10, scale: 2 }),
  reason: text("reason"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Enhanced relations
export const subscriptionPlansRelations = relations(subscriptionPlans, ({ many }) => ({
  subscriptions: many(subscriptions),
  planChangesFrom: many(planChanges, { relationName: "fromPlan" }),
  planChangesTo: many(planChanges, { relationName: "toPlan" }),
}));

export const subscriptionsRelations = relations(subscriptions, ({ one, many }) => ({
  user: one(users, {
    fields: [subscriptions.userId],
    references: [users.id],
  }),
  plan: one(subscriptionPlans, {
    fields: [subscriptions.planId],
    references: [subscriptionPlans.id],
  }),
  invoices: many(invoices),
  usageRecords: many(usageRecords),
  planChanges: many(planChanges),
}));

export const paymentMethodsRelations = relations(paymentMethods, ({ one }) => ({
  user: one(users, {
    fields: [paymentMethods.userId],
    references: [users.id],
  }),
}));

export const invoicesRelations = relations(invoices, ({ one }) => ({
  user: one(users, {
    fields: [invoices.userId],
    references: [users.id],
  }),
  subscription: one(subscriptions, {
    fields: [invoices.subscriptionId],
    references: [subscriptions.id],
  }),
}));

export const usageRecordsRelations = relations(usageRecords, ({ one }) => ({
  user: one(users, {
    fields: [usageRecords.userId],
    references: [users.id],
  }),
  subscription: one(subscriptions, {
    fields: [usageRecords.subscriptionId],
    references: [subscriptions.id],
  }),
}));

export const supportTicketsRelations = relations(supportTickets, ({ one, many }) => ({
  user: one(users, {
    fields: [supportTickets.userId],
    references: [users.id],
  }),
  messages: many(ticketMessages),
}));

export const ticketMessagesRelations = relations(ticketMessages, ({ one }) => ({
  ticket: one(supportTickets, {
    fields: [ticketMessages.ticketId],
    references: [supportTickets.id],
  }),
  sender: one(users, {
    fields: [ticketMessages.senderId],
    references: [users.id],
  }),
}));

// Type definitions for subscription management
export type SubscriptionPlan = typeof subscriptionPlans.$inferSelect;
export type InsertSubscriptionPlan = typeof subscriptionPlans.$inferInsert;
export type Subscription = typeof subscriptions.$inferSelect;
export type InsertSubscription = typeof subscriptions.$inferInsert;
export type PaymentMethod = typeof paymentMethods.$inferSelect;
export type InsertPaymentMethod = typeof paymentMethods.$inferInsert;
export type Invoice = typeof invoices.$inferSelect;
export type InsertInvoice = typeof invoices.$inferInsert;
export type UsageRecord = typeof usageRecords.$inferSelect;
export type InsertUsageRecord = typeof usageRecords.$inferInsert;
export type SupportTicket = typeof supportTickets.$inferSelect;
export type InsertSupportTicket = typeof supportTickets.$inferInsert;
export type TicketMessage = typeof ticketMessages.$inferSelect;
export type InsertTicketMessage = typeof ticketMessages.$inferInsert;
export type WebhookEvent = typeof webhookEvents.$inferSelect;
export type InsertWebhookEvent = typeof webhookEvents.$inferInsert;
export type BusinessMetric = typeof businessMetrics.$inferSelect;
export type InsertBusinessMetric = typeof businessMetrics.$inferInsert;
export type PlanChange = typeof planChanges.$inferSelect;
export type InsertPlanChange = typeof planChanges.$inferInsert;

export type Customer = typeof customers.$inferSelect;
export type InsertCustomer = typeof customers.$inferInsert;
export type Machine = typeof machines.$inferSelect;
export type InsertMachine = typeof machines.$inferInsert;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = typeof transactions.$inferInsert;