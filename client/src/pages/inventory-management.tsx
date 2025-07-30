import React, { useState, useEffect } from 'react';
import { IndustrialGrid, IndustrialHeader, IndustrialPanel } from "@/components/IndustrialLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Package, 
  AlertTriangle, 
  CheckCircle, 
  TrendingDown,
  Plus,
  Minus,
  Search
} from "lucide-react";

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  currentStock: number;
  minimumStock: number;
  maxStock: number;
  unitCost: number;
  supplier: string;
  lastOrderDate: string;
  status: 'good' | 'low' | 'critical' | 'overstock';
}

export default function InventoryManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadInventory = async () => {
      try {
        console.log('Loading inventory...');
        const response = await fetch('/api/inventory');
        console.log('Inventory response status:', response.status);
        if (response.ok) {
          const data = await response.json();
          console.log('Inventory data:', data);
          const formattedInventory = data.map((item: any) => ({
            id: item.id,
            name: item.name,
            category: item.category,
            currentStock: item.currentStock,
            minimumStock: item.reorderLevel,
            maxStock: item.currentStock * 2,
            unitCost: parseFloat(item.unitCost),
            supplier: item.supplier,
            lastOrderDate: item.lastRestocked,
            status: item.status === 'out_of_stock' ? 'critical' : 
                   item.status === 'low_stock' ? 'low' : 'good'
          }));
          setInventory(formattedInventory);
        }
      } catch (error) {
        console.error('Failed to load inventory:', error);
      } finally {
        setLoading(false);
      }
    };

    loadInventory();
  }, []);

  if (loading) {
    return <div className="p-8 text-center">Loading inventory data...</div>;
  }

  const mockInventory: InventoryItem[] = [
    {
      id: 'det-001',
      name: 'Liquid Detergent - Heavy Duty',
      category: 'Detergents',
      currentStock: 45,
      minimumStock: 20,
      maxStock: 100,
      unitCost: 12.50,
      supplier: 'CleanCorp Industries',
      lastOrderDate: '2025-01-25',
      status: 'good'
    },
    {
      id: 'fab-001', 
      name: 'Fabric Softener - Fresh Scent',
      category: 'Additives',
      currentStock: 8,
      minimumStock: 15,
      maxStock: 60,
      unitCost: 8.75,
      supplier: 'CleanCorp Industries',
      lastOrderDate: '2025-01-20',
      status: 'critical'
    },
    {
      id: 'bag-001',
      name: 'Laundry Bags - Large',
      category: 'Supplies',
      currentStock: 150,
      minimumStock: 50,
      maxStock: 200,
      unitCost: 0.45,
      supplier: 'PackRight Solutions',
      lastOrderDate: '2025-01-28',
      status: 'good'
    },
    {
      id: 'coi-001',
      name: 'Quarter Coins - Roll',
      category: 'Change',
      currentStock: 25,
      minimumStock: 40,
      maxStock: 100,
      unitCost: 10.00,
      supplier: 'First National Bank',
      lastOrderDate: '2025-01-22',
      status: 'low'
    },
    {
      id: 'fil-001',
      name: 'Lint Trap Filters',
      category: 'Maintenance',
      currentStock: 85,
      minimumStock: 25,
      maxStock: 50,
      unitCost: 3.25,
      supplier: 'Equipment Plus',
      lastOrderDate: '2025-01-15',
      status: 'overstock'
    },
    {
      id: 'ble-001',
      name: 'Bleach - Commercial Grade',
      category: 'Chemicals',
      currentStock: 12,
      minimumStock: 10,
      maxStock: 40,
      unitCost: 15.00,
      supplier: 'Industrial Chemical Co',
      lastOrderDate: '2025-01-26',
      status: 'good'
    }
  ];

  const filteredInventory = inventory.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-500';
      case 'low': return 'bg-yellow-500';
      case 'overstock': return 'bg-purple-500';
      default: return 'bg-green-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'critical': return AlertTriangle;
      case 'low': return TrendingDown;
      case 'overstock': return Package;
      default: return CheckCircle;
    }
  };

  const criticalItems = inventory.filter(item => item.status === 'critical').length;
  const lowItems = inventory.filter(item => item.status === 'low').length;
  const totalValue = inventory.reduce((sum, item) => sum + (item.currentStock * item.unitCost), 0);

  return (
    <IndustrialGrid className="bg-gradient-to-br from-slate-100 to-slate-200">
      <IndustrialHeader 
        title="INVENTORY MANAGEMENT CENTER"
        subtitle="SUPPLY CHAIN & STOCK MONITORING"
        controls={
          <div className="flex items-center gap-4">
            <Badge className={`text-white font-mono ${criticalItems > 0 ? 'bg-red-500' : 'bg-green-500'}`}>
              {criticalItems} CRITICAL ITEMS
            </Badge>
            <Badge className="bg-blue-500 text-white font-mono">
              ${totalValue.toFixed(2)} TOTAL VALUE
            </Badge>
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        
        {/* Quick Stats */}
        <Card className="bg-red-50 border-red-200">
          <CardContent className="p-4 text-center">
            <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-red-600" />
            <p className="font-mono text-2xl font-bold text-red-900">{criticalItems}</p>
            <p className="font-mono text-sm text-red-600">CRITICAL</p>
          </CardContent>
        </Card>

        <Card className="bg-yellow-50 border-yellow-200">
          <CardContent className="p-4 text-center">
            <TrendingDown className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
            <p className="font-mono text-2xl font-bold text-yellow-900">{lowItems}</p>
            <p className="font-mono text-sm text-yellow-600">LOW STOCK</p>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardContent className="p-4 text-center">
            <Package className="w-8 h-8 mx-auto mb-2 text-green-600" />
            <p className="font-mono text-2xl font-bold text-green-900">{inventory.length}</p>
            <p className="font-mono text-sm text-green-600">TOTAL ITEMS</p>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4 text-center">
            <div className="w-8 h-8 mx-auto mb-2 text-blue-600 font-mono text-lg font-bold">$</div>
            <p className="font-mono text-2xl font-bold text-blue-900">{totalValue.toFixed(0)}</p>
            <p className="font-mono text-sm text-blue-600">INVENTORY VALUE</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Inventory List */}
      <IndustrialPanel title="INVENTORY DATABASE" status="operational">
        <div className="space-y-4">
          
          {/* Search Bar */}
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-steel-500 w-4 h-4" />
              <Input
                placeholder="Search inventory items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 font-mono"
              />
            </div>
            <Button className="steel-button">
              <Plus className="w-4 h-4 mr-2" />
              ADD ITEM
            </Button>
          </div>

          {/* Inventory Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredInventory.map((item) => {
              const StatusIcon = getStatusIcon(item.status);
              return (
                <Card key={item.id} className="border-steel-300">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-mono font-bold text-steel-900 mb-1">{item.name}</h4>
                        <p className="text-sm text-steel-600">{item.category} • {item.supplier}</p>
                      </div>
                      <Badge className={`${getStatusColor(item.status)} text-white font-mono text-xs`}>
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {item.status.toUpperCase()}
                      </Badge>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-3">
                      <div>
                        <p className="font-mono text-xs text-steel-500">CURRENT</p>
                        <p className="font-mono font-bold text-steel-900">{item.currentStock}</p>
                      </div>
                      <div>
                        <p className="font-mono text-xs text-steel-500">MINIMUM</p>
                        <p className="font-mono font-bold text-steel-900">{item.minimumStock}</p>
                      </div>
                      <div>
                        <p className="font-mono text-xs text-steel-500">UNIT COST</p>
                        <p className="font-mono font-bold text-steel-900">${item.unitCost}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-mono text-xs text-steel-500">LAST ORDER</p>
                        <p className="font-mono text-sm text-steel-900">{item.lastOrderDate}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="outline">
                          <Minus className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="outline">
                          <Plus className="w-3 h-3" />
                        </Button>
                        <Button size="sm" className="steel-button">
                          ORDER
                        </Button>
                      </div>
                    </div>

                    {/* Stock Level Indicator */}
                    <div className="mt-3">
                      <div className="flex justify-between text-xs text-steel-500 mb-1">
                        <span>Stock Level</span>
                        <span>{((item.currentStock / item.maxStock) * 100).toFixed(0)}%</span>
                      </div>
                      <div className="w-full bg-steel-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full ${getStatusColor(item.status)}`}
                          style={{ width: `${Math.min((item.currentStock / item.maxStock) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </IndustrialPanel>
    </IndustrialGrid>
  );
}