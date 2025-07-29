import { db } from "./db";
import { customers, transactions, machines } from "@shared/schema";
import { eq, sql, and, gte } from "drizzle-orm";

export class BusinessEngine {
  
  // Get real daily sales from actual transactions
  static async getDailySales() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const result = await db
      .select({
        totalSales: sql<number>`COALESCE(SUM(CAST(${transactions.total} AS DECIMAL)), 0)`,
        transactionCount: sql<number>`COUNT(*)`,
        avgTicket: sql<number>`COALESCE(AVG(CAST(${transactions.total} AS DECIMAL)), 0)`
      })
      .from(transactions)
      .where(
        and(
          gte(transactions.createdAt, today),
          eq(transactions.status, 'completed')
        )
      );

    return result[0] || { totalSales: 0, transactionCount: 0, avgTicket: 0 };
  }

  // Get customer statistics from real data
  static async getCustomerStats() {
    const totalCustomers = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(customers);

    const recentCustomers = await db
      .select({ count: sql<number>`COUNT(*)` })
      .from(customers)
      .where(gte(customers.createdAt, sql`NOW() - INTERVAL '30 days'`));

    return {
      total: totalCustomers[0]?.count || 0,
      recent: recentCustomers[0]?.count || 0
    };
  }

  // Get machine utilization from real data
  static async getMachineUtilization() {
    const allMachines = await db.select().from(machines);
    const activeMachines = allMachines.filter(m => m.status === 'in-use').length;
    
    return {
      total: allMachines.length,
      active: activeMachines,
      utilizationRate: allMachines.length > 0 ? (activeMachines / allMachines.length) * 100 : 0
    };
  }

  // Get recent transactions - real data only
  static async getRecentTransactions(limit = 10) {
    return await db
      .select()
      .from(transactions)
      .orderBy(sql`${transactions.createdAt} DESC`)
      .limit(limit);
  }

  // Calculate weekly revenue trend from real data
  static async getWeeklyRevenue() {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);

    const result = await db
      .select({
        date: sql<string>`DATE(${transactions.createdAt})`,
        revenue: sql<number>`COALESCE(SUM(CAST(${transactions.total} AS DECIMAL)), 0)`
      })
      .from(transactions)
      .where(
        and(
          gte(transactions.createdAt, weekAgo),
          eq(transactions.status, 'completed')
        )
      )
      .groupBy(sql`DATE(${transactions.createdAt})`)
      .orderBy(sql`DATE(${transactions.createdAt})`);

    return result;
  }

  // Get top customers by spending - real data
  static async getTopCustomers(limit = 5) {
    return await db
      .select({
        id: customers.id,
        name: sql<string>`${customers.firstName} || ' ' || ${customers.lastName}`,
        email: customers.email,
        totalSpent: customers.totalSpent,
        visitCount: customers.visitCount
      })
      .from(customers)
      .orderBy(sql`CAST(${customers.totalSpent} AS DECIMAL) DESC`)
      .limit(limit);
  }

  // Simple business metrics - no fake data
  static async getBusinessMetrics() {
    const sales = await this.getDailySales();
    const customerStats = await this.getCustomerStats();
    const machineStats = await this.getMachineUtilization();
    const recentTransactions = await this.getRecentTransactions(5);
    
    return {
      todayRevenue: sales.totalSales,
      todayTransactions: sales.transactionCount,
      avgTicket: sales.avgTicket,
      totalCustomers: customerStats.total,
      newCustomersThisMonth: customerStats.recent,
      machineUtilization: machineStats.utilizationRate,
      activeMachines: machineStats.active,
      totalMachines: machineStats.total,
      recentTransactions
    };
  }
}