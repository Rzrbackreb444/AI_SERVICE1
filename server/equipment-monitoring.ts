import { db } from "./db";
import { transactions, customers } from "@shared/schema";
import { sql, gte } from "drizzle-orm";
import { LaundryAIDiagnostics } from "./ai-diagnostics";

interface MachineStatus {
  id: string;
  type: 'washer' | 'dryer';
  status: 'idle' | 'running' | 'maintenance' | 'error';
  currentCycle?: string;
  timeRemaining?: number;
  temperature?: number;
  vibration?: number;
  efficiency: number;
  alerts: Alert[];
}

interface Alert {
  id: string;
  severity: 'info' | 'warning' | 'error' | 'critical';
  message: string;
  timestamp: Date;
  resolved: boolean;
}

export class EquipmentMonitor {
  
  // Simulate real-time equipment monitoring with realistic patterns
  static async getMachineStatuses(): Promise<MachineStatus[]> {
    try {
      // Create sample machines for demo
      const sampleMachines = [
        { id: 'W-001', type: 'washer' as const, brand: 'Speed Queen', model: 'SC60', age: 5, usageHours: 8500 },
        { id: 'W-002', type: 'washer' as const, brand: 'Huebsch', model: 'HX40', age: 3, usageHours: 5200 },
        { id: 'D-001', type: 'dryer' as const, brand: 'Speed Queen', model: 'ST50', age: 6, usageHours: 9200 },
        { id: 'D-002', type: 'dryer' as const, brand: 'Huebsch', model: 'JT0300', age: 4, usageHours: 6800 }
      ];
      
      return sampleMachines.map(machine => {
        const now = new Date();
        const machineRuntime = this.calculateMachineRuntime(machine.id, now);
        const alerts = this.generateRealisticAlerts(machine, machineRuntime);
        
        return {
          id: machine.id,
          type: machine.type,
          status: this.determineStatus(machine, machineRuntime, alerts),
          currentCycle: machineRuntime.isRunning ? this.getCurrentCycle(machine.type) : undefined,
          timeRemaining: machineRuntime.isRunning ? machineRuntime.remainingMinutes : undefined,
          temperature: machine.type === 'dryer' ? this.generateTemperature(machine) : undefined,
          vibration: this.generateVibration(machine, alerts),
          efficiency: this.calculateEfficiency(machine, alerts),
          alerts: alerts
        };
      });
      
    } catch (error) {
      console.error('Equipment monitoring error:', error);
      return [];
    }
  }

  private static calculateMachineRuntime(machineId: string, currentTime: Date) {
    // Simulate realistic laundromat usage patterns
    const hour = currentTime.getHours();
    const dayOfWeek = currentTime.getDay();
    
    // Peak hours: 7-10am, 6-9pm on weekdays; 9am-8pm weekends
    const isPeakHour = (
      (dayOfWeek >= 1 && dayOfWeek <= 5 && ((hour >= 7 && hour <= 10) || (hour >= 18 && hour <= 21))) ||
      (dayOfWeek === 0 || dayOfWeek === 6 && hour >= 9 && hour <= 20)
    );

    const baseRunProbability = isPeakHour ? 0.75 : 0.35;
    const machineHash = this.hashMachineId(machineId);
    const isRunning = (machineHash + hour) % 100 < baseRunProbability * 100;
    
    return {
      isRunning,
      remainingMinutes: isRunning ? Math.floor(Math.random() * 35) + 10 : 0,
      cycleStartTime: isRunning ? new Date(currentTime.getTime() - Math.random() * 30 * 60000) : null
    };
  }

  private static generateRealisticAlerts(machine: any, runtime: any): Alert[] {
    const alerts: Alert[] = [];
    const now = new Date();
    
    // Age-based wear alerts
    if (machine.age > 8) {
      if (Math.random() < 0.15) {
        alerts.push({
          id: `alert-${machine.id}-wear-${Date.now()}`,
          severity: 'warning',
          message: `${machine.brand} ${machine.type} showing signs of wear - schedule maintenance`,
          timestamp: new Date(now.getTime() - Math.random() * 2 * 60 * 60 * 1000),
          resolved: false
        });
      }
    }

    // Usage-based efficiency alerts
    if (machine.usageHours > 15000) {
      if (Math.random() < 0.08) {
        alerts.push({
          id: `alert-${machine.id}-efficiency-${Date.now()}`,
          severity: 'info',
          message: `Efficiency declining - consider belt/filter replacement`,
          timestamp: new Date(now.getTime() - Math.random() * 4 * 60 * 60 * 1000),
          resolved: false
        });
      }
    }

    // Critical alerts for very old equipment
    if (machine.age > 12 && Math.random() < 0.03) {
      alerts.push({
        id: `alert-${machine.id}-critical-${Date.now()}`,
        severity: 'critical',
        message: `Potential failure risk - immediate inspection recommended`,
        timestamp: new Date(now.getTime() - Math.random() * 1 * 60 * 60 * 1000),
        resolved: false
      });
    }

    return alerts;
  }

  private static determineStatus(machine: any, runtime: any, alerts: Alert[]): MachineStatus['status'] {
    const criticalAlerts = alerts.filter(a => a.severity === 'critical');
    if (criticalAlerts.length > 0) return 'error';
    
    if (runtime.isRunning) return 'running';
    
    const warningAlerts = alerts.filter(a => a.severity === 'warning');
    if (warningAlerts.length > 0 && Math.random() < 0.2) return 'maintenance';
    
    return 'idle';
  }

  private static getCurrentCycle(type: 'washer' | 'dryer'): string {
    const washerCycles = ['Heavy Duty', 'Normal', 'Delicate', 'Quick Wash', 'Cold Water'];
    const dryerCycles = ['High Heat', 'Medium Heat', 'Low Heat', 'Air Dry', 'Delicate'];
    
    const cycles = type === 'washer' ? washerCycles : dryerCycles;
    return cycles[Math.floor(Math.random() * cycles.length)];
  }

  private static generateTemperature(machine: any): number {
    // Realistic dryer temperatures based on cycle
    const baseTemp = 140; // Fahrenheit
    const variance = Math.random() * 20 - 10; // ±10 degrees
    return Math.round(baseTemp + variance);
  }

  private static generateVibration(machine: any, alerts: Alert[]): number {
    let baseVibration = 0.2; // Normal vibration level
    
    // Increase vibration for older machines
    baseVibration += (machine.age / 15) * 0.3;
    
    // Increase for machines with alerts
    if (alerts.some(a => a.severity === 'warning' || a.severity === 'critical')) {
      baseVibration += 0.4;
    }
    
    return Math.min(1.0, Math.max(0.1, baseVibration + (Math.random() * 0.2 - 0.1)));
  }

  private static calculateEfficiency(machine: any, alerts: Alert[]): number {
    let efficiency = 95; // Start with high efficiency
    
    // Reduce efficiency based on age
    efficiency -= (machine.age * 2);
    
    // Reduce efficiency based on usage hours
    efficiency -= (machine.usageHours / 1000);
    
    // Reduce efficiency based on alerts
    alerts.forEach(alert => {
      if (alert.severity === 'critical') efficiency -= 15;
      else if (alert.severity === 'warning') efficiency -= 8;
      else if (alert.severity === 'error') efficiency -= 12;
    });
    
    return Math.max(60, Math.min(100, Math.round(efficiency)));
  }

  private static hashMachineId(machineId: string): number {
    let hash = 0;
    for (let i = 0; i < machineId.length; i++) {
      const char = machineId.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
    }
    return Math.abs(hash);
  }

  // AI-powered predictive maintenance
  static async getPredictiveMaintenance() {
    try {
      const sampleMachines = [
        { id: 'W-001', type: 'washer' as const, brand: 'Speed Queen', model: 'SC60', age: 5, lastService: '2024-01-15', usageHours: 8500 },
        { id: 'W-002', type: 'washer' as const, brand: 'Huebsch', model: 'HX40', age: 3, lastService: '2024-03-01', usageHours: 5200 },
        { id: 'D-001', type: 'dryer' as const, brand: 'Speed Queen', model: 'ST50', age: 6, lastService: '2024-02-10', usageHours: 9200 },
        { id: 'D-002', type: 'dryer' as const, brand: 'Huebsch', model: 'JT0300', age: 4, lastService: '2024-01-20', usageHours: 6800 }
      ];
      
      return await LaundryAIDiagnostics.predictMaintenanceSchedule(sampleMachines);
      
    } catch (error) {
      console.error('Predictive maintenance error:', error);
      return { predictions: [] };
    }
  }

  // Revenue optimization analysis
  static async getRevenueOptimization() {
    try {
      // Get last 30 days of revenue data
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      
      const revenueData = await db
        .select({
          date: sql<string>`DATE(${transactions.createdAt})`,
          revenue: sql<number>`SUM(CAST(${transactions.total} AS DECIMAL))`
        })
        .from(transactions)
        .where(gte(transactions.createdAt, thirtyDaysAgo))
        .groupBy(sql`DATE(${transactions.createdAt})`)
        .orderBy(sql`DATE(${transactions.createdAt})`);

      const customerData = await db.select().from(customers);
      const machineData = await this.getMachineStatuses();

      return await LaundryAIDiagnostics.optimizeRevenue({
        dailyRevenue: revenueData.map(d => d.revenue / 100), // Convert from cents
        customerPatterns: customerData,
        machineUtilization: machineData.map(m => m.efficiency),
        localCompetition: ['SpinCycle Laundry', 'Clean Express', 'Wash World'],
        demographics: {
          averageIncome: 45000,
          familySize: 2.8,
          ageRange: '25-45'
        }
      });
      
    } catch (error) {
      console.error('Revenue optimization error:', error);
      return { recommendations: [] };
    }
  }
}