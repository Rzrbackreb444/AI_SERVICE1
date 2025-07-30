import type { Express } from "express";

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  reorderLevel: number;
  unitCost: string;
  supplier: string;
  lastRestocked: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
}

const inventory: InventoryItem[] = [
  {
    id: 'det-001',
    name: 'Heavy Duty Liquid Detergent',
    category: 'Detergents',
    currentStock: 45,
    reorderLevel: 20,
    unitCost: '12.50',
    supplier: 'CleanCorp Industries',
    lastRestocked: '2025-01-25',
    status: 'in_stock'
  },
  {
    id: 'fab-001',
    name: 'Fresh Scent Fabric Softener',
    category: 'Additives',
    currentStock: 8,
    reorderLevel: 15,
    unitCost: '8.75',
    supplier: 'CleanCorp Industries',
    lastRestocked: '2025-01-20',
    status: 'low_stock'
  },
  {
    id: 'bag-001',
    name: 'Large Laundry Bags',
    category: 'Supplies',
    currentStock: 150,
    reorderLevel: 50,
    unitCost: '0.45',
    supplier: 'PackRight Solutions',
    lastRestocked: '2025-01-28',
    status: 'in_stock'
  },
  {
    id: 'coi-001',
    name: 'Quarter Coin Rolls',
    category: 'Change',
    currentStock: 25,
    reorderLevel: 40,
    unitCost: '10.00',
    supplier: 'First National Bank',
    lastRestocked: '2025-01-26',
    status: 'low_stock'
  },
  {
    id: 'ble-001',
    name: 'Industrial Bleach',
    category: 'Chemicals',
    currentStock: 0,
    reorderLevel: 10,
    unitCost: '15.25',
    supplier: 'ChemClean Supply',
    lastRestocked: '2025-01-15',
    status: 'out_of_stock'
  }
];

export function registerInventoryRoutes(app: Express) {
  // Get inventory data
  app.get('/api/inventory', (req, res) => {
    res.json(inventory);
  });

  // Update inventory item
  app.patch('/api/inventory/:id', (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    
    const itemIndex = inventory.findIndex(item => item.id === id);
    if (itemIndex === -1) {
      return res.status(404).json({ error: 'Item not found' });
    }
    
    inventory[itemIndex] = { ...inventory[itemIndex], ...updates };
    res.json(inventory[itemIndex]);
  });

  // Add new inventory item
  app.post('/api/inventory', (req, res) => {
    const newItem: InventoryItem = {
      id: `inv_${Date.now()}`,
      ...req.body,
      lastRestocked: new Date().toISOString().split('T')[0]
    };
    
    inventory.push(newItem);
    res.json(newItem);
  });
}