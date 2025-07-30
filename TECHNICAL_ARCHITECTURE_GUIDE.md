# LaundryIQ™ Technical Architecture Guide

## System Overview

LaundryIQ™ is built as a modern, scalable web application using enterprise-grade technologies and best practices. The architecture follows a clean separation of concerns with a React frontend, Express.js backend, and PostgreSQL database.

---

## Frontend Architecture

### Core Technologies
```typescript
// Primary Stack
- React 18.2.0 with TypeScript
- Vite build system with HMR
- Tailwind CSS for styling
- shadcn/ui component library
- Wouter for routing
- TanStack React Query for state management
```

### Component Structure
```
client/src/
├── components/ui/          # shadcn/ui components
├── pages/                  # Page components
│   ├── dexter-optimization-suite.tsx
│   ├── equipment-intelligence-center.tsx
│   ├── unified-equipment-dashboard.tsx
│   └── service-guy-ai.tsx
├── lib/                    # Utility functions
├── hooks/                  # Custom React hooks
└── App.tsx                 # Main application component
```

### Key Frontend Features

#### 1. Equipment Intelligence Center
```typescript
interface EquipmentComparison {
  machineId: string;
  model: string;
  currentPerformance: {
    efficiency: number;
    maintenanceScore: number;
    uptime: number;
  };
  competitorAnalysis: {
    dexterAlternative: string;
    costDifference: string;
    migrationComplexity: string;
  };
  businessCase: {
    stayWithContinental: string;
    switchToDexter: string;
    hybridApproach: string;
  };
  strategicRecommendation: string;
}
```

#### 2. Real-time Dashboard Updates
```typescript
// WebSocket integration for live equipment data
const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
const wsUrl = `${protocol}//${window.location.host}/ws`;
const socket = new WebSocket(wsUrl);

socket.onmessage = (event) => {
  const data = JSON.parse(event.data);
  updateEquipmentStatus(data);
};
```

#### 3. AI Diagnostic Interface
```typescript
interface DiagnosticRequest {
  equipmentType: string;
  symptoms: string[];
  realTimeData: EquipmentTelemetry;
  businessImpact: 'low' | 'medium' | 'high' | 'critical';
  urgency: 'routine' | 'priority' | 'urgent' | 'emergency';
}

interface DiagnosticResponse {
  diagnosis: string;
  confidence: number;
  recommendations: string[];
  costImpact: number;
  timeframe: string;
  nextSteps: string[];
}
```

---

## Backend Architecture

### Core Technologies
```typescript
// Primary Stack
- Node.js with Express.js framework
- TypeScript for type safety
- PostgreSQL with Drizzle ORM
- OpenAI GPT-4o integration
- WebSocket server for real-time updates
```

### Server Structure
```
server/
├── routes.ts                           # Main API routes
├── dexter-optimization-engine.ts       # Dexter equipment logic
├── continental-integration-engine.ts   # Continental equipment logic
├── enterprise-ai-engine.ts            # AI processing system
├── equipment-integration.ts            # Universal equipment interface
├── db.ts                              # Database connection
└── storage.ts                         # Data persistence layer
```

### Key Backend Components

#### 1. Dexter Optimization Engine
```typescript
export class DexterOptimizationEngine {
  private machines: Map<string, DexterMachine>;
  private recommendations: OptimizationRecommendation[];

  async analyzeFleetPerformance(): Promise<FleetAnalysis> {
    const fleetData = Array.from(this.machines.values());
    
    return {
      fleetHealth: {
        totalMachines: fleetData.length,
        avgEfficiency: this.calculateAverageEfficiency(fleetData),
        upgradeOpportunities: this.identifyUpgrades(fleetData),
        predictiveMaintenanceActive: true
      },
      costSavings: {
        monthly: this.calculateMonthlySavings(fleetData),
        annual: this.calculateAnnualSavings(fleetData),
        source: 'Water optimization + energy efficiency + predictive maintenance'
      }
    };
  }

  async optimizeMachineSettings(
    machineId: string, 
    approvedByUser: boolean = false
  ): Promise<OptimizationResult> {
    const machine = this.machines.get(machineId);
    if (!machine) throw new Error('Machine not found');

    const optimizedSettings = {
      waterLevel: Math.max(65, machine.currentSettings.waterLevel - 8),
      temperature: machine.currentSettings.temperature,
      cycleTime: Math.max(25, machine.currentSettings.cycleTime - 2),
      spinSpeed: Math.min(220, machine.currentSettings.spinSpeed + 10),
      powerConsumption: machine.currentSettings.powerConsumption * 0.92
    };

    return {
      machineId,
      currentSettings: machine.currentSettings,
      optimizedSettings,
      impact: this.calculateImpact(machine, optimizedSettings),
      implementation: {
        requiresApproval: !approvedByUser,
        estimatedDowntime: '15 minutes',
        reversible: true,
        userControl: 'Full override authority maintained'
      }
    };
  }
}
```

#### 2. Continental Integration Engine
```typescript
export class ContinentalIntegrationEngine {
  async generateComprehensiveComparison(): Promise<EquipmentComparison[]> {
    const continentalMachines = this.getContinentalFleet();
    
    return continentalMachines.map(machine => ({
      machineId: machine.id,
      model: machine.model,
      currentPerformance: {
        efficiency: machine.performance.efficiency,
        maintenanceScore: machine.performance.maintenanceScore,
        uptime: machine.performance.uptime
      },
      competitorAnalysis: {
        dexterAlternative: this.findDexterAlternative(machine),
        costDifference: this.calculateCostDifference(machine, 'dexter'),
        migrationComplexity: this.getMigrationComplexity(machine, 'dexter')
      },
      businessCase: {
        stayWithContinental: this.getContinentalBusinessCase(machine),
        switchToDexter: this.getDexterBusinessCase(machine),
        hybridApproach: this.getHybridBusinessCase(machine)
      },
      strategicRecommendation: this.generateStrategicRecommendation(machine)
    }));
  }
}
```

#### 3. Enterprise AI Engine
```typescript
export class EnterpriseAIEngine {
  private openai: OpenAI;

  async processRequest(request: AIRequest): Promise<AIResponse> {
    const { type, data, businessImpact, urgency, accuracyRequired } = request;

    // Determine processing complexity based on requirements
    const processingLevel = this.determineProcessingLevel(
      businessImpact, 
      urgency, 
      accuracyRequired
    );

    let prompt: string;
    let model: string;

    switch (processingLevel) {
      case 'enterprise':
        model = 'gpt-4o';
        prompt = this.buildEnterprisePrompt(data, accuracyRequired);
        break;
      case 'professional':
        model = 'gpt-4o';
        prompt = this.buildProfessionalPrompt(data);
        break;
      default:
        model = 'gpt-4o';
        prompt = this.buildStandardPrompt(data);
    }

    const response = await this.openai.chat.completions.create({
      model,
      messages: [{ role: 'user', content: prompt }],
      max_tokens: processingLevel === 'enterprise' ? 2000 : 1000,
      temperature: 0.1 // Low temperature for consistent technical analysis
    });

    return {
      diagnosis: response.choices[0].message.content,
      processing: {
        level: processingLevel,
        model: model,
        confidence: this.calculateConfidence(response, accuracyRequired),
        complexity: this.assessComplexity(data)
      },
      businessImpact: {
        costAvoidance: this.calculateCostAvoidance(data),
        timeframe: this.estimateTimeframe(data),
        urgency: urgency
      }
    };
  }
}
```

---

## Database Architecture

### Schema Design
```typescript
// Database schema using Drizzle ORM
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  username: text('username').notNull().unique(),
  email: text('email').notNull().unique(),
  passwordHash: text('password_hash').notNull(),
  businessType: text('business_type'),
  trialEndsAt: timestamp('trial_ends_at'),
  subscriptionTier: text('subscription_tier'),
  createdAt: timestamp('created_at').defaultNow(),
  lastLoginAt: timestamp('last_login_at')
});

export const equipmentData = pgTable('equipment_data', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  machineId: text('machine_id').notNull(),
  manufacturer: text('manufacturer').notNull(),
  model: text('model').notNull(),
  serialNumber: text('serial_number'),
  installDate: timestamp('install_date'),
  lastMaintenanceDate: timestamp('last_maintenance_date'),
  currentSettings: json('current_settings'),
  performanceMetrics: json('performance_metrics'),
  healthScore: integer('health_score'),
  status: text('status').notNull().default('operational'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow()
});

export const aiRecommendations = pgTable('ai_recommendations', {
  id: serial('id').primaryKey(),
  userId: integer('user_id').references(() => users.id),
  equipmentId: integer('equipment_id').references(() => equipmentData.id),
  type: text('type').notNull(), // 'maintenance', 'optimization', 'replacement'
  title: text('title').notNull(),
  description: text('description').notNull(),
  impact: text('impact'),
  confidence: integer('confidence'), // 0-100
  estimatedSavings: integer('estimated_savings'),
  urgency: text('urgency').notNull(),
  status: text('status').notNull().default('pending'), // 'pending', 'approved', 'rejected', 'implemented'
  createdAt: timestamp('created_at').defaultNow(),
  implementedAt: timestamp('implemented_at')
});
```

### Data Flow
```typescript
// Equipment data processing pipeline
1. Real-time telemetry collection from equipment APIs
2. Data validation and normalization
3. Storage in PostgreSQL with timestamp indexing
4. AI analysis using OpenAI for pattern recognition
5. Recommendation generation with confidence scores
6. User notification through multi-channel alerts
7. Implementation tracking and outcome measurement
```

---

## API Architecture

### RESTful Endpoints
```typescript
// Core API routes
GET  /api/dexter-fleet-analysis      // Real-time Dexter equipment data
GET  /api/dexter-recommendations     // AI optimization suggestions
GET  /api/equipment-sales-opportunities // Revenue opportunity identification
GET  /api/continental-comparison     // Continental vs Dexter analysis
POST /api/diagnose-equipment         // AI diagnostic analysis
POST /api/optimize-settings          // Equipment optimization
POST /api/ai-assistant              // Conversational AI interface
```

### WebSocket Real-time Updates
```typescript
// Real-time communication
const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

wss.on('connection', (ws) => {
  console.log('Client connected to real-time updates');

  // Send equipment status every 5 seconds
  const interval = setInterval(() => {
    const status = {
      type: 'equipment-update',
      data: {
        timestamp: new Date().toISOString(),
        machines: this.getCurrentMachineStatus()
      }
    };
    
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(status));
    }
  }, 5000);

  ws.on('close', () => {
    clearInterval(interval);
  });
});
```

### Error Handling
```typescript
// Comprehensive error handling
export class APIError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public code?: string
  ) {
    super(message);
    this.name = 'APIError';
  }
}

// Error middleware
app.use((err: APIError, req: Request, res: Response, next: NextFunction) => {
  console.error(`API Error: ${err.message}`, {
    statusCode: err.statusCode,
    code: err.code,
    stack: err.stack,
    url: req.url,
    method: req.method
  });

  res.status(err.statusCode || 500).json({
    error: err.message,
    code: err.code,
    timestamp: new Date().toISOString()
  });
});
```

---

## Security Architecture

### Authentication & Authorization
```typescript
// Secure authentication system
export class AuthenticationService {
  async hashPassword(password: string): Promise<string> {
    const saltRounds = 12;
    return bcrypt.hash(password, saltRounds);
  }

  async verifyPassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  generateSession(userId: number): string {
    return crypto.randomBytes(32).toString('hex');
  }

  async validateSession(sessionId: string): Promise<User | null> {
    // Check session validity and return user data
    const session = await this.getSessionFromDatabase(sessionId);
    if (!session || this.isSessionExpired(session)) {
      return null;
    }
    return session.user;
  }
}
```

### Data Protection
```typescript
// Environment variables and secrets management
const requiredSecrets = [
  'DATABASE_URL',
  'OPENAI_API_KEY',
  'STRIPE_SECRET_KEY',
  'SESSION_SECRET'
];

// Validate all required secrets on startup
requiredSecrets.forEach(secret => {
  if (!process.env[secret]) {
    throw new Error(`Missing required environment variable: ${secret}`);
  }
});

// Database connection with SSL
export const pool = new Pool({ 
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});
```

---

## Performance Optimization

### Caching Strategy
```typescript
// Redis caching for frequent queries
export class CacheService {
  private redis: Redis;

  async getCachedResult<T>(key: string): Promise<T | null> {
    const cached = await this.redis.get(key);
    return cached ? JSON.parse(cached) : null;
  }

  async setCachedResult<T>(key: string, data: T, ttl: number = 300): Promise<void> {
    await this.redis.setex(key, ttl, JSON.stringify(data));
  }

  async invalidatePattern(pattern: string): Promise<void> {
    const keys = await this.redis.keys(pattern);
    if (keys.length > 0) {
      await this.redis.del(...keys);
    }
  }
}
```

### Database Optimization
```sql
-- Key database indexes for performance
CREATE INDEX idx_equipment_user_id ON equipment_data(user_id);
CREATE INDEX idx_equipment_status ON equipment_data(status);
CREATE INDEX idx_equipment_health_score ON equipment_data(health_score);
CREATE INDEX idx_recommendations_user_urgency ON ai_recommendations(user_id, urgency);
CREATE INDEX idx_recommendations_status ON ai_recommendations(status);
CREATE INDEX idx_recommendations_created_at ON ai_recommendations(created_at DESC);
```

### Load Balancing
```typescript
// Horizontal scaling configuration
export const loadBalancerConfig = {
  instances: process.env.NODE_ENV === 'production' ? 4 : 1,
  healthCheck: '/api/health',
  timeout: 30000,
  retries: 3,
  backoff: 'exponential'
};

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    database: 'connected' // Check actual database connection
  });
});
```

---

## Monitoring & Analytics

### Application Monitoring
```typescript
// Performance monitoring
export class MonitoringService {
  private metrics: Map<string, number> = new Map();

  trackAPICall(endpoint: string, duration: number, statusCode: number): void {
    const key = `api.${endpoint}.${statusCode}`;
    this.incrementCounter(key);
    this.recordDuration(`${key}.duration`, duration);
  }

  trackAIRequest(model: string, tokens: number, cost: number): void {
    this.incrementCounter(`ai.requests.${model}`);
    this.addToGauge(`ai.tokens.${model}`, tokens);
    this.addToGauge(`ai.cost.${model}`, cost);
  }

  private incrementCounter(key: string): void {
    this.metrics.set(key, (this.metrics.get(key) || 0) + 1);
  }

  private recordDuration(key: string, duration: number): void {
    // Record duration metrics for performance analysis
    const existing = this.metrics.get(key) || 0;
    this.metrics.set(key, (existing + duration) / 2); // Moving average
  }
}
```

### Business Analytics
```typescript
// User behavior tracking
export class AnalyticsService {
  async trackUserAction(userId: number, action: string, metadata: any): Promise<void> {
    await db.insert(userActions).values({
      userId,
      action,
      metadata: JSON.stringify(metadata),
      timestamp: new Date()
    });
  }

  async generateUsageReport(timeframe: 'daily' | 'weekly' | 'monthly'): Promise<UsageReport> {
    const startDate = this.getStartDate(timeframe);
    
    const [
      activeUsers,
      apiCalls,
      aiRequests,
      equipmentDiagnostics
    ] = await Promise.all([
      this.getActiveUsers(startDate),
      this.getAPICallCount(startDate),
      this.getAIRequestCount(startDate),
      this.getEquipmentDiagnosticCount(startDate)
    ]);

    return {
      timeframe,
      period: { start: startDate, end: new Date() },
      metrics: {
        activeUsers,
        apiCalls,
        aiRequests,
        equipmentDiagnostics
      }
    };
  }
}
```

---

## Deployment Configuration

### Production Environment
```typescript
// Production configuration
export const productionConfig = {
  server: {
    port: process.env.PORT || 5000,
    host: '0.0.0.0',
    cors: {
      origin: process.env.FRONTEND_URL,
      credentials: true
    }
  },
  database: {
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
    pool: {
      min: 2,
      max: 10,
      idleTimeoutMillis: 30000
    }
  },
  redis: {
    url: process.env.REDIS_URL,
    retryDelayOnFailover: 100,
    maxRetriesPerRequest: 3
  }
};
```

### Docker Configuration
```dockerfile
# Multi-stage Docker build
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS runtime
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY . .
RUN npm run build

EXPOSE 5000
CMD ["npm", "start"]
```

### Environment Variables
```bash
# Required environment variables
DATABASE_URL=postgresql://username:password@host:port/database
OPENAI_API_KEY=sk-...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_PUBLISHABLE_KEY=pk_live_...
SESSION_SECRET=your-session-secret-here
REDIS_URL=redis://localhost:6379

# Optional configurations
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://laundryiq.solutions
LOG_LEVEL=info
```

---

## Testing Strategy

### Unit Testing
```typescript
// Example unit test for Dexter optimization
describe('DexterOptimizationEngine', () => {
  let engine: DexterOptimizationEngine;
  
  beforeEach(() => {
    engine = new DexterOptimizationEngine();
  });

  describe('optimizeMachineSettings', () => {
    it('should reduce water usage while maintaining efficiency', async () => {
      const machineId = 'DXT-T450-001';
      const result = await engine.optimizeMachineSettings(machineId);
      
      expect(result.optimizedSettings.waterLevel).toBeLessThan(
        result.currentSettings.waterLevel
      );
      expect(result.impact.efficiencyGain).toBeGreaterThan(0);
      expect(result.impact.monthlySavings).toBeGreaterThan(0);
    });

    it('should require approval for significant changes', async () => {
      const machineId = 'DXT-T900-003';
      const result = await engine.optimizeMachineSettings(machineId);
      
      expect(result.implementation.requiresApproval).toBe(true);
      expect(result.implementation.reversible).toBe(true);
    });
  });
});
```

### Integration Testing
```typescript
// API integration tests
describe('Equipment API Integration', () => {
  it('should return real-time fleet analysis', async () => {
    const response = await request(app)
      .get('/api/dexter-fleet-analysis')
      .expect(200);

    expect(response.body).toHaveProperty('fleetHealth');
    expect(response.body.fleetHealth.totalMachines).toBeGreaterThan(0);
    expect(response.body.fleetHealth.avgEfficiency).toBeGreaterThan(0);
  });

  it('should process AI diagnostic requests', async () => {
    const diagnosticRequest = {
      equipmentType: 'washer',
      symptoms: ['unusual noise', 'vibration'],
      businessImpact: 'high'
    };

    const response = await request(app)
      .post('/api/diagnose-equipment')
      .send(diagnosticRequest)
      .expect(200);

    expect(response.body).toHaveProperty('diagnosis');
    expect(response.body.processing.confidence).toBeGreaterThan(80);
  });
});
```

---

## Maintenance & Updates

### Automated Deployment
```typescript
// Continuous deployment pipeline
export const deploymentPipeline = {
  stages: [
    'test',           // Run all tests
    'build',          // Build production assets
    'security-scan',  // Security vulnerability scan
    'deploy-staging', // Deploy to staging environment
    'smoke-tests',    // Basic functionality tests
    'deploy-production' // Deploy to production
  ],
  rollback: {
    automatic: true,
    conditions: ['error-rate > 5%', 'response-time > 2s']
  }
};
```

### Database Migrations
```typescript
// Drizzle migration system
import { migrate } from 'drizzle-orm/postgres-js/migrator';

export async function runMigrations(): Promise<void> {
  console.log('Running database migrations...');
  
  try {
    await migrate(db, { migrationsFolder: './migrations' });
    console.log('Migrations completed successfully');
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}
```

---

This technical architecture guide provides the complete technical foundation for understanding, maintaining, and extending the LaundryIQ™ platform. The system is designed for enterprise-scale operations with proper error handling, security measures, and performance optimization.