import { pgTable, text, integer, decimal, timestamp, boolean, uuid } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Customers table for POS system
export const customers = pgTable("customers", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  email: text("email").unique(),
  phone: text("phone"),
  loyaltyPoints: integer("loyalty_points").default(0),
  totalSpent: decimal("total_spent", { precision: 10, scale: 2 }).default("0.00"),
  visitCount: integer("visit_count").default(0),
  tier: text("tier").default("Bronze"),
  lastVisit: timestamp("last_visit"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Transactions for POS system
export const transactions = pgTable("transactions", {
  id: uuid("id").defaultRandom().primaryKey(),
  customerId: uuid("customer_id").references(() => customers.id),
  total: decimal("total", { precision: 10, scale: 2 }).notNull(),
  subtotal: decimal("subtotal", { precision: 10, scale: 2 }).notNull(),
  tax: decimal("tax", { precision: 10, scale: 2 }).default("0.00"),
  paymentMethod: text("payment_method").notNull(),
  items: text("items").notNull(), // JSON string
  receiptNumber: text("receipt_number").unique().notNull(),
  status: text("status").default("completed"),
  timestamp: timestamp("timestamp").defaultNow(),
});

// Equipment for diagnostics tracking
export const equipment = pgTable("equipment", {
  id: uuid("id").defaultRandom().primaryKey(),
  type: text("type").notNull(), // washer, dryer, etc
  model: text("model"),
  serialNumber: text("serial_number"),
  location: text("location"),
  status: text("status").default("operational"),
  lastMaintenance: timestamp("last_maintenance"),
  nextMaintenance: timestamp("next_maintenance"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Diagnostic reports from AI system
export const diagnostics = pgTable("diagnostics", {
  id: uuid("id").defaultRandom().primaryKey(),
  equipmentId: uuid("equipment_id").references(() => equipment.id),
  symptoms: text("symptoms").notNull(),
  diagnosis: text("diagnosis").notNull(),
  confidence: integer("confidence"),
  estimatedCost: text("estimated_cost"),
  urgency: text("urgency"),
  actionSteps: text("action_steps"), // JSON array
  preventionTips: text("prevention_tips"), // JSON array
  resolved: boolean("resolved").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

// Inventory management
export const inventory = pgTable("inventory", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  currentStock: integer("current_stock").default(0),
  reorderLevel: integer("reorder_level").default(5),
  unitCost: decimal("unit_cost", { precision: 10, scale: 2 }),
  supplier: text("supplier"),
  lastRestocked: timestamp("last_restocked"),
  status: text("status").default("in_stock"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Funding opportunities tracking
export const fundingOpportunities = pgTable("funding_opportunities", {
  id: uuid("id").defaultRandom().primaryKey(),
  lenderName: text("lender_name").notNull(),
  loanType: text("loan_type").notNull(),
  maxAmount: integer("max_amount"),
  interestRate: text("interest_rate"),
  term: text("term"),
  requirements: text("requirements"), // JSON array
  processingTime: text("processing_time"),
  referralCommission: decimal("referral_commission", { precision: 5, scale: 2 }),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Schema types
export const insertCustomerSchema = createInsertSchema(customers);
export const insertTransactionSchema = createInsertSchema(transactions);
export const insertEquipmentSchema = createInsertSchema(equipment);
export const insertDiagnosticSchema = createInsertSchema(diagnostics);
export const insertInventorySchema = createInsertSchema(inventory);
export const insertFundingSchema = createInsertSchema(fundingOpportunities);

export type Customer = typeof customers.$inferSelect;
export type InsertCustomer = z.infer<typeof insertCustomerSchema>;
export type Transaction = typeof transactions.$inferSelect;
export type InsertTransaction = z.infer<typeof insertTransactionSchema>;
export type Equipment = typeof equipment.$inferSelect;
export type InsertEquipment = z.infer<typeof insertEquipmentSchema>;
export type Diagnostic = typeof diagnostics.$inferSelect;
export type InsertDiagnostic = z.infer<typeof insertDiagnosticSchema>;
export type Inventory = typeof inventory.$inferSelect;
export type InsertInventory = z.infer<typeof insertInventorySchema>;
export type FundingOpportunity = typeof fundingOpportunities.$inferSelect;
export type InsertFundingOpportunity = z.infer<typeof insertFundingSchema>;