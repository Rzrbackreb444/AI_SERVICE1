import { pgTable, text, integer, timestamp, boolean, decimal, jsonb, serial, varchar } from 'drizzle-orm/pg-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';

// User Management for All Platforms
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  username: varchar('username', { length: 100 }).notNull().unique(),
  passwordHash: text('password_hash'),
  firstName: varchar('first_name', { length: 100 }),
  lastName: varchar('last_name', { length: 100 }),
  businessType: varchar('business_type', { length: 50 }), // 'laundromat', 'author', 'stroke_recovery', 'loan_seeker'
  subscriptionTier: varchar('subscription_tier', { length: 20 }).default('free'), // 'free', 'starter', 'professional', 'enterprise'
  subscriptionStatus: varchar('subscription_status', { length: 20 }).default('active'),
  stripeCustomerId: varchar('stripe_customer_id', { length: 100 }),
  stripeSubscriptionId: varchar('stripe_subscription_id', { length: 100 }),
  trialEndsAt: timestamp('trial_ends_at'),
  createdAt: timestamp('created_at').defaultNow(),
  lastLoginAt: timestamp('last_login_at'),
  isActive: boolean('is_active').default(true)
});

// Epiphony - Laundry Business Intelligence
export const laundryBusinesses = pgTable('laundry_businesses', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  businessName: varchar('business_name', { length: 200 }).notNull(),
  address: text('address'),
  city: varchar('city', { length: 100 }),
  state: varchar('state', { length: 2 }),
  zipCode: varchar('zip_code', { length: 10 }),
  phoneNumber: varchar('phone_number', { length: 20 }),
  equipmentCount: integer('equipment_count').default(0),
  monthlyRevenue: decimal('monthly_revenue', { precision: 10, scale: 2 }),
  businessType: varchar('business_type', { length: 50 }), // 'self_service', 'full_service', 'wash_fold'
  settings: jsonb('settings'),
  createdAt: timestamp('created_at').defaultNow()
});

export const laundryEquipment = pgTable('laundry_equipment', {
  id: serial('id').primaryKey(),
  businessId: integer('business_id').references(() => laundryBusinesses.id),
  serialNumber: varchar('serial_number', { length: 100 }).notNull(),
  manufacturer: varchar('manufacturer', { length: 50 }), // 'dexter', 'continental', 'alliance', 'electrolux'
  model: varchar('model', { length: 100 }),
  equipmentType: varchar('equipment_type', { length: 20 }), // 'washer', 'dryer', 'stacker'
  installDate: timestamp('install_date'),
  lastMaintenanceDate: timestamp('last_maintenance_date'),
  nextMaintenanceDate: timestamp('next_maintenance_date'),
  currentStatus: varchar('current_status', { length: 20 }).default('operational'), // 'operational', 'warning', 'error', 'offline'
  healthScore: integer('health_score').default(100),
  cycleCount: integer('cycle_count').default(0),
  revenue: decimal('revenue', { precision: 10, scale: 2 }).default('0'),
  diagnosticData: jsonb('diagnostic_data'),
  createdAt: timestamp('created_at').defaultNow()
});

export const equipmentAlerts = pgTable('equipment_alerts', {
  id: serial('id').primaryKey(),
  equipmentId: integer('equipment_id').references(() => laundryEquipment.id),
  alertType: varchar('alert_type', { length: 50 }), // 'maintenance', 'error', 'efficiency', 'revenue'
  severity: varchar('severity', { length: 20 }), // 'low', 'medium', 'high', 'critical'
  title: varchar('title', { length: 200 }),
  description: text('description'),
  aiAnalysis: text('ai_analysis'),
  costImpact: decimal('cost_impact', { precision: 8, scale: 2 }),
  resolvedAt: timestamp('resolved_at'),
  createdAt: timestamp('created_at').defaultNow()
});

// Kreaitorverse - Literary Marketplace
export const bookProjects = pgTable('book_projects', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  title: varchar('title', { length: 300 }).notNull(),
  author: varchar('author', { length: 200 }),
  genre: varchar('genre', { length: 100 }),
  targetAudience: varchar('target_audience', { length: 200 }),
  description: text('description'),
  currentWordCount: integer('current_word_count').default(0),
  targetWordCount: integer('target_word_count'),
  status: varchar('status', { length: 20 }).default('planning'), // 'planning', 'writing', 'editing', 'formatting', 'published'
  aiModels: jsonb('ai_models'), // ['claude', 'gpt4o', 'dual']
  publishingPlatforms: jsonb('publishing_platforms'),
  marketingStrategy: jsonb('marketing_strategy'),
  salesData: jsonb('sales_data'),
  createdAt: timestamp('created_at').defaultNow(),
  publishedAt: timestamp('published_at')
});

export const bookChapters = pgTable('book_chapters', {
  id: serial('id').primaryKey(),
  bookId: integer('book_id').references(() => bookProjects.id),
  chapterNumber: integer('chapter_number'),
  title: varchar('title', { length: 300 }),
  content: text('content'),
  wordCount: integer('word_count').default(0),
  status: varchar('status', { length: 20 }).default('planned'), // 'planned', 'draft', 'complete'
  aiGenerated: boolean('ai_generated').default(false),
  aiModel: varchar('ai_model', { length: 20 }),
  qualityScore: integer('quality_score'),
  lastEdited: timestamp('last_edited').defaultNow(),
  createdAt: timestamp('created_at').defaultNow()
});

export const kindlePublications = pgTable('kindle_publications', {
  id: serial('id').primaryKey(),
  bookId: integer('book_id').references(() => bookProjects.id),
  asin: varchar('asin', { length: 20 }),
  isbn: varchar('isbn', { length: 20 }),
  publishingStatus: varchar('publishing_status', { length: 20 }), // 'pending', 'live', 'rejected'
  price: decimal('price', { precision: 5, scale: 2 }),
  royaltyRate: decimal('royalty_rate', { precision: 3, scale: 2 }),
  salesRank: integer('sales_rank'),
  categories: jsonb('categories'),
  keywords: jsonb('keywords'),
  coverImageUrl: text('cover_image_url'),
  manuscriptUrl: text('manuscript_url'),
  publishedAt: timestamp('published_at'),
  createdAt: timestamp('created_at').defaultNow()
});

// Enterprise Loan Engine
export const loanApplications = pgTable('loan_applications', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  applicationNumber: varchar('application_number', { length: 50 }).notNull().unique(),
  loanType: varchar('loan_type', { length: 50 }), // 'sba', 'equipment', 'business_line_credit', 'merchant_cash_advance'
  requestedAmount: decimal('requested_amount', { precision: 12, scale: 2 }),
  businessName: varchar('business_name', { length: 200 }),
  businessType: varchar('business_type', { length: 100 }),
  timeInBusiness: integer('time_in_business'), // months
  annualRevenue: decimal('annual_revenue', { precision: 12, scale: 2 }),
  creditScore: integer('credit_score'),
  businessDescription: text('business_description'),
  loanPurpose: text('loan_purpose'),
  status: varchar('status', { length: 20 }).default('draft'), // 'draft', 'submitted', 'under_review', 'approved', 'rejected'
  aiScore: integer('ai_score'), // AI-calculated approval probability
  recommendedLenders: jsonb('recommended_lenders'),
  submittedDocuments: jsonb('submitted_documents'),
  lenderResponses: jsonb('lender_responses'),
  createdAt: timestamp('created_at').defaultNow(),
  submittedAt: timestamp('submitted_at')
});

export const lenderPartners = pgTable('lender_partners', {
  id: serial('id').primaryKey(),
  lenderName: varchar('lender_name', { length: 200 }).notNull(),
  lenderType: varchar('lender_type', { length: 50 }), // 'bank', 'credit_union', 'online_lender', 'alternative'
  specialties: jsonb('specialties'), // loan types they specialize in
  minLoanAmount: decimal('min_loan_amount', { precision: 10, scale: 2 }),
  maxLoanAmount: decimal('max_loan_amount', { precision: 12, scale: 2 }),
  minCreditScore: integer('min_credit_score'),
  averageRate: decimal('average_rate', { precision: 5, scale: 4 }),
  averageTerms: varchar('average_terms', { length: 100 }),
  approvalRate: decimal('approval_rate', { precision: 3, scale: 2 }),
  referralCommission: decimal('referral_commission', { precision: 5, scale: 4 }),
  apiEndpoint: text('api_endpoint'),
  contactInfo: jsonb('contact_info'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow()
});

// Stroke Recovery AI Platform
export const recoveryProfiles = pgTable('recovery_profiles', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  strokeType: varchar('stroke_type', { length: 50 }), // 'ischemic', 'hemorrhagic', 'tia'
  strokeDate: timestamp('stroke_date'),
  affectedSide: varchar('affected_side', { length: 10 }), // 'left', 'right', 'both'
  severityLevel: integer('severity_level'), // 1-10 scale
  currentDisabilities: jsonb('current_disabilities'),
  recoveryGoals: jsonb('recovery_goals'),
  therapyHistory: jsonb('therapy_history'),
  medications: jsonb('medications'),
  dailyRoutine: text('daily_routine'),
  supportSystem: jsonb('support_system'),
  insuranceStatus: varchar('insurance_status', { length: 50 }),
  preferredCommunication: varchar('preferred_communication', { length: 20 }), // 'text', 'voice', 'video'
  createdAt: timestamp('created_at').defaultNow()
});

export const recoveryPlans = pgTable('recovery_plans', {
  id: serial('id').primaryKey(),
  profileId: integer('profile_id').references(() => recoveryProfiles.id),
  planName: varchar('plan_name', { length: 200 }),
  planType: varchar('plan_type', { length: 50 }), // 'physical', 'cognitive', 'speech', 'comprehensive'
  aiGenerated: boolean('ai_generated').default(true),
  exercises: jsonb('exercises'),
  milestones: jsonb('milestones'),
  expectedDuration: integer('expected_duration'), // weeks
  progressTracking: jsonb('progress_tracking'),
  adaptationRules: jsonb('adaptation_rules'),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow()
});

export const recoveryProgress = pgTable('recovery_progress', {
  id: serial('id').primaryKey(),
  planId: integer('plan_id').references(() => recoveryPlans.id),
  userId: integer('user_id').references(() => users.id),
  exerciseId: varchar('exercise_id', { length: 100 }),
  completedAt: timestamp('completed_at'),
  performanceScore: integer('performance_score'), // 1-100
  duration: integer('duration'), // minutes
  difficulty: integer('difficulty'), // 1-10
  notes: text('notes'),
  aiAnalysis: text('ai_analysis'),
  recommendations: text('recommendations'),
  createdAt: timestamp('created_at').defaultNow()
});

// Cross-Platform Analytics
export const platformAnalytics = pgTable('platform_analytics', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  platform: varchar('platform', { length: 50 }), // 'epiphony', 'kreaitorverse', 'loan_engine', 'recovery_ai'
  eventType: varchar('event_type', { length: 50 }), // 'login', 'feature_use', 'subscription', 'revenue'
  eventData: jsonb('event_data'),
  sessionId: varchar('session_id', { length: 100 }),
  revenue: decimal('revenue', { precision: 10, scale: 2 }),
  timestamp: timestamp('timestamp').defaultNow()
});

// AI Chat History (Cross-Platform)
export const aiChatHistory = pgTable('ai_chat_history', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  platform: varchar('platform', { length: 50 }),
  aiModel: varchar('ai_model', { length: 20 }), // 'claude', 'gpt4o'
  userMessage: text('user_message'),
  aiResponse: text('ai_response'),
  context: jsonb('context'),
  tokens: integer('tokens'),
  cost: decimal('cost', { precision: 6, scale: 4 }),
  createdAt: timestamp('created_at').defaultNow()
});

// Create insert and select schemas
export const insertUser = createInsertSchema(users).omit({ id: true, createdAt: true });
export const selectUser = createSelectSchema(users);
export type InsertUser = z.infer<typeof insertUser>;
export type User = typeof users.$inferSelect;

export const insertLaundryBusiness = createInsertSchema(laundryBusinesses).omit({ id: true, createdAt: true });
export const selectLaundryBusiness = createSelectSchema(laundryBusinesses);
export type InsertLaundryBusiness = z.infer<typeof insertLaundryBusiness>;
export type LaundryBusiness = typeof laundryBusinesses.$inferSelect;

export const insertLaundryEquipment = createInsertSchema(laundryEquipment).omit({ id: true, createdAt: true });
export const selectLaundryEquipment = createSelectSchema(laundryEquipment);
export type InsertLaundryEquipment = z.infer<typeof insertLaundryEquipment>;
export type LaundryEquipment = typeof laundryEquipment.$inferSelect;

export const insertBookProject = createInsertSchema(bookProjects).omit({ id: true, createdAt: true });
export const selectBookProject = createSelectSchema(bookProjects);
export type InsertBookProject = z.infer<typeof insertBookProject>;
export type BookProject = typeof bookProjects.$inferSelect;

export const insertBookChapter = createInsertSchema(bookChapters).omit({ id: true, createdAt: true });
export const selectBookChapter = createSelectSchema(bookChapters);
export type InsertBookChapter = z.infer<typeof insertBookChapter>;
export type BookChapter = typeof bookChapters.$inferSelect;

export const insertLoanApplication = createInsertSchema(loanApplications).omit({ id: true, createdAt: true });
export const selectLoanApplication = createSelectSchema(loanApplications);
export type InsertLoanApplication = z.infer<typeof insertLoanApplication>;
export type LoanApplication = typeof loanApplications.$inferSelect;

export const insertRecoveryProfile = createInsertSchema(recoveryProfiles).omit({ id: true, createdAt: true });
export const selectRecoveryProfile = createSelectSchema(recoveryProfiles);
export type InsertRecoveryProfile = z.infer<typeof insertRecoveryProfile>;
export type RecoveryProfile = typeof recoveryProfiles.$inferSelect;

export const insertRecoveryPlan = createInsertSchema(recoveryPlans).omit({ id: true, createdAt: true });
export const selectRecoveryPlan = createSelectSchema(recoveryPlans);
export type InsertRecoveryPlan = z.infer<typeof insertRecoveryPlan>;
export type RecoveryPlan = typeof recoveryPlans.$inferSelect;