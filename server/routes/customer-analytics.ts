import type { Express } from "express";

interface Customer {
  id: string;
  name: string;
  visits: number;
  spent: number;
  lastVisit: string;
  joinDate: string;
  loyaltyTier: string;
  churnRisk: 'low' | 'medium' | 'high';
}

const customers: Customer[] = [
  {
    id: 'CUST-0001',
    name: 'Maria Rodriguez',
    visits: 47,
    spent: 1285.50,
    lastVisit: '2025-01-29',
    joinDate: '2024-03-15',
    loyaltyTier: 'gold',
    churnRisk: 'low'
  },
  {
    id: 'CUST-0002', 
    name: 'James Chen',
    visits: 32,
    spent: 892.25,
    lastVisit: '2025-01-28',
    joinDate: '2024-05-22',
    loyaltyTier: 'silver',
    churnRisk: 'low'
  },
  {
    id: 'CUST-0003',
    name: 'Sarah Johnson',
    visits: 28,
    spent: 756.80,
    lastVisit: '2025-01-27',
    joinDate: '2024-04-10',
    loyaltyTier: 'silver',
    churnRisk: 'medium'
  },
  {
    id: 'CUST-0004',
    name: 'Michael Brown',
    visits: 52,
    spent: 1456.75,
    lastVisit: '2025-01-29',
    joinDate: '2024-02-08',
    loyaltyTier: 'platinum',
    churnRisk: 'low'
  },
  {
    id: 'CUST-0005',
    name: 'Lisa Davis',
    visits: 19,
    spent: 523.40,
    lastVisit: '2025-01-15',
    joinDate: '2024-08-30',
    loyaltyTier: 'bronze',
    churnRisk: 'high'
  }
];

export function registerCustomerRoutes(app: Express) {
  // Get customer analytics
  app.get('/api/customer-analytics', (req, res) => {
    const totalCustomers = customers.length;
    const activeCustomers = customers.filter(c => 
      new Date(c.lastVisit) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    ).length;
    
    const totalSpent = customers.reduce((sum, c) => sum + c.spent, 0);
    const totalVisits = customers.reduce((sum, c) => sum + c.visits, 0);
    
    const analytics = {
      totalCustomers,
      activeCustomers,
      newCustomers: customers.filter(c => 
        new Date(c.joinDate) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
      ).length,
      averageSpending: Math.round((totalSpent / totalVisits) * 100) / 100,
      retentionRate: Math.round((activeCustomers / totalCustomers) * 100),
      topCustomers: customers
        .sort((a, b) => b.spent - a.spent)
        .slice(0, 10),
      churnAnalysis: {
        low: customers.filter(c => c.churnRisk === 'low').length,
        medium: customers.filter(c => c.churnRisk === 'medium').length,
        high: customers.filter(c => c.churnRisk === 'high').length
      },
      loyaltyTiers: {
        bronze: customers.filter(c => c.loyaltyTier === 'bronze').length,
        silver: customers.filter(c => c.loyaltyTier === 'silver').length,
        gold: customers.filter(c => c.loyaltyTier === 'gold').length,
        platinum: customers.filter(c => c.loyaltyTier === 'platinum').length
      }
    };
    
    res.json(analytics);
  });

  // Get individual customer data
  app.get('/api/customers', (req, res) => {
    res.json(customers);
  });

  // Add new customer
  app.post('/api/customers', (req, res) => {
    const newCustomer: Customer = {
      id: `CUST-${String(customers.length + 1).padStart(4, '0')}`,
      visits: 0,
      spent: 0,
      lastVisit: new Date().toISOString().split('T')[0],
      joinDate: new Date().toISOString().split('T')[0],
      loyaltyTier: 'bronze',
      churnRisk: 'low',
      ...req.body
    };
    
    customers.push(newCustomer);
    res.json(newCustomer);
  });
}