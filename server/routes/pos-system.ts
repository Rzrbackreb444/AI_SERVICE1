import type { Express } from "express";

interface Transaction {
  id: string;
  receiptNumber: string;
  customerId: string;
  items: string;
  total: number;
  paymentMethod: string;
  timestamp: string;
  status: 'completed' | 'pending' | 'failed';
}

const transactions: Transaction[] = [];

export function registerPOSRoutes(app: Express) {
  // Process POS transaction
  app.post('/api/pos/transaction', (req, res) => {
    try {
      const { customerId, items, total, paymentMethod } = req.body;
      
      const receiptNumber = `TXN-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      
      const transaction: Transaction = {
        id: `pos_${Date.now()}`,
        receiptNumber,
        customerId,
        items,
        total: parseFloat(total),
        paymentMethod,
        timestamp: new Date().toISOString(),
        status: 'completed'
      };
      
      transactions.push(transaction);
      
      res.json({
        receiptNumber,
        transactionId: transaction.id,
        status: 'success',
        total: transaction.total,
        timestamp: transaction.timestamp
      });
      
    } catch (error) {
      console.error('POS transaction error:', error);
      res.status(500).json({ error: 'Transaction failed' });
    }
  });

  // Get transaction history
  app.get('/api/pos/transactions', (req, res) => {
    res.json(transactions.slice(-50)); // Last 50 transactions
  });
}