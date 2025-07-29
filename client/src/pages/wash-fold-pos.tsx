import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ShoppingCart, 
  User, 
  Phone, 
  MapPin, 
  Clock, 
  DollarSign,
  Weight,
  Calendar,
  CheckCircle,
  Truck,
  Package,
  Star,
  CreditCard,
  Receipt,
  Printer,
  Search,
  Plus,
  Edit3,
  Trash2
} from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  totalOrders: number;
  totalSpent: number;
  loyaltyPoints: number;
  preferences: string[];
}

interface WashFoldOrder {
  id: string;
  customerId: string;
  customerName: string;
  phone: string;
  items: OrderItem[];
  serviceType: 'wash-fold' | 'dry-clean' | 'alterations';
  weight: number;
  pickupDate: Date;
  deliveryDate: Date;
  status: 'received' | 'washing' | 'drying' | 'folding' | 'ready' | 'out-for-delivery' | 'delivered';
  total: number;
  paid: boolean;
  paymentMethod: string;
  specialInstructions: string;
  created: Date;
}

interface OrderItem {
  id: string;
  description: string;
  quantity: number;
  pricePerItem: number;
  total: number;
  category: 'wash-fold' | 'dry-clean' | 'alterations' | 'special';
}

export default function WashFoldPOS() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [orders, setOrders] = useState<WashFoldOrder[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [currentOrder, setCurrentOrder] = useState<WashFoldOrder | null>(null);
  const [customerSearch, setCustomerSearch] = useState('');
  const [newCustomer, setNewCustomer] = useState({
    name: '',
    phone: '',
    email: '',
    address: ''
  });
  const [orderWeight, setOrderWeight] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [activeTab, setActiveTab] = useState('new-order');

  // Sample data
  useEffect(() => {
    const sampleCustomers: Customer[] = [
      {
        id: '1',
        name: 'Sarah Johnson',
        phone: '(555) 123-4567',
        email: 'sarah.j@email.com',
        address: '123 Main St, Chicago, IL 60601',
        totalOrders: 24,
        totalSpent: 1280.50,
        loyaltyPoints: 128,
        preferences: ['Fabric Softener', 'Hang Dry Delicates']
      },
      {
        id: '2',
        name: 'Mike Chen',
        phone: '(555) 987-6543',
        email: 'mike.chen@email.com',
        address: '456 Oak Ave, Chicago, IL 60602',
        totalOrders: 18,
        totalSpent: 945.75,
        loyaltyPoints: 94,
        preferences: ['Hypoallergenic Detergent', 'Extra Starch']
      }
    ];

    const sampleOrders: WashFoldOrder[] = [
      {
        id: 'ORD-001',
        customerId: '1',
        customerName: 'Sarah Johnson',
        phone: '(555) 123-4567',
        items: [
          { id: '1', description: 'Wash & Fold - Regular', quantity: 12, pricePerItem: 1.25, total: 15.00, category: 'wash-fold' },
          { id: '2', description: 'Dry Clean - Shirt', quantity: 3, pricePerItem: 4.50, total: 13.50, category: 'dry-clean' }
        ],
        serviceType: 'wash-fold',
        weight: 12,
        pickupDate: new Date(),
        deliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        status: 'washing',
        total: 28.50,
        paid: false,
        paymentMethod: '',
        specialInstructions: 'Separate whites and colors',
        created: new Date()
      }
    ];

    setCustomers(sampleCustomers);
    setOrders(sampleOrders);
  }, []);

  const startNewOrder = () => {
    if (!selectedCustomer) return;
    
    const newOrder: WashFoldOrder = {
      id: `ORD-${Date.now()}`,
      customerId: selectedCustomer.id,
      customerName: selectedCustomer.name,
      phone: selectedCustomer.phone,
      items: [],
      serviceType: 'wash-fold',
      weight: 0,
      pickupDate: new Date(),
      deliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      status: 'received',
      total: 0,
      paid: false,
      paymentMethod: '',
      specialInstructions: '',
      created: new Date()
    };
    
    setCurrentOrder(newOrder);
    setActiveTab('order-details');
  };

  const addOrderItem = (description: string, quantity: number, pricePerItem: number, category: 'wash-fold' | 'dry-clean' | 'alterations' | 'special') => {
    if (!currentOrder) return;

    const newItem: OrderItem = {
      id: Date.now().toString(),
      description,
      quantity,
      pricePerItem,
      total: quantity * pricePerItem,
      category
    };

    const updatedOrder = {
      ...currentOrder,
      items: [...currentOrder.items, newItem],
      total: currentOrder.total + newItem.total
    };

    setCurrentOrder(updatedOrder);
  };

  const completeOrder = () => {
    if (!currentOrder) return;

    const finalOrder = {
      ...currentOrder,
      weight: parseFloat(orderWeight) || 0,
      specialInstructions,
      paid: true,
      paymentMethod: 'Card'
    };

    setOrders([...orders, finalOrder]);
    setCurrentOrder(null);
    setOrderWeight('');
    setSpecialInstructions('');
    setActiveTab('orders');
  };

  const updateOrderStatus = (orderId: string, newStatus: WashFoldOrder['status']) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  };

  const getStatusColor = (status: WashFoldOrder['status']) => {
    switch (status) {
      case 'received': return 'bg-blue-100 text-blue-800';
      case 'washing': return 'bg-yellow-100 text-yellow-800';
      case 'drying': return 'bg-orange-100 text-orange-800';
      case 'folding': return 'bg-purple-100 text-purple-800';
      case 'ready': return 'bg-green-100 text-green-800';
      case 'out-for-delivery': return 'bg-indigo-100 text-indigo-800';
      case 'delivered': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
    customer.phone.includes(customerSearch)
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      {/* Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">
                Wash & Fold POS System
              </h1>
              <p className="text-gray-600 dark:text-slate-300">Complete laundromat management solution</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                System Online
              </Badge>
              <div className="text-right">
                <div className="font-semibold text-gray-900 dark:text-white">
                  ${orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}
                </div>
                <div className="text-sm text-gray-600 dark:text-slate-400">Today's Revenue</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="new-order">New Order</TabsTrigger>
            <TabsTrigger value="order-details">Order Details</TabsTrigger>
            <TabsTrigger value="orders">Active Orders</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
          </TabsList>

          <TabsContent value="new-order" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Customer Selection */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Select Customer
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search by name or phone..."
                      value={customerSearch}
                      onChange={(e) => setCustomerSearch(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  
                  <div className="max-h-60 overflow-y-auto space-y-2">
                    {filteredCustomers.map(customer => (
                      <div
                        key={customer.id}
                        onClick={() => setSelectedCustomer(customer)}
                        className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                          selectedCustomer?.id === customer.id
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : 'border-gray-200 hover:bg-gray-50 dark:border-slate-600 dark:hover:bg-slate-700'
                        }`}
                      >
                        <div className="font-medium text-gray-900 dark:text-white">{customer.name}</div>
                        <div className="text-sm text-gray-600 dark:text-slate-400">{customer.phone}</div>
                        <div className="flex items-center gap-4 mt-1">
                          <span className="text-xs text-gray-500">
                            {customer.totalOrders} orders
                          </span>
                          <span className="text-xs text-gray-500">
                            ${customer.totalSpent.toFixed(2)} spent
                          </span>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 text-yellow-400 fill-current" />
                            <span className="text-xs text-gray-500">{customer.loyaltyPoints} pts</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {selectedCustomer && (
                    <Button onClick={startNewOrder} className="w-full">
                      <Plus className="h-4 w-4 mr-2" />
                      Start New Order
                    </Button>
                  )}
                </CardContent>
              </Card>

              {/* New Customer */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Add New Customer
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Input
                    placeholder="Full Name"
                    value={newCustomer.name}
                    onChange={(e) => setNewCustomer({...newCustomer, name: e.target.value})}
                  />
                  <Input
                    placeholder="Phone Number"
                    value={newCustomer.phone}
                    onChange={(e) => setNewCustomer({...newCustomer, phone: e.target.value})}
                  />
                  <Input
                    placeholder="Email Address"
                    value={newCustomer.email}
                    onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})}
                  />
                  <Input
                    placeholder="Address"
                    value={newCustomer.address}
                    onChange={(e) => setNewCustomer({...newCustomer, address: e.target.value})}
                  />
                  <Button 
                    className="w-full" 
                    onClick={() => {
                      if (newCustomer.name && newCustomer.phone) {
                        const customer: Customer = {
                          id: Date.now().toString(),
                          ...newCustomer,
                          totalOrders: 0,
                          totalSpent: 0,
                          loyaltyPoints: 0,
                          preferences: []
                        };
                        setCustomers([...customers, customer]);
                        setSelectedCustomer(customer);
                        setNewCustomer({ name: '', phone: '', email: '', address: '' });
                      }
                    }}
                    disabled={!newCustomer.name || !newCustomer.phone}
                  >
                    Add Customer
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="order-details" className="space-y-6">
            {currentOrder ? (
              <div className="grid md:grid-cols-2 gap-6">
                {/* Order Items */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ShoppingCart className="h-5 w-5" />
                      Order Items - {currentOrder.customerName}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {/* Quick Add Buttons */}
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => addOrderItem('Wash & Fold - Regular', 1, 1.25, 'wash-fold')}
                      >
                        + Wash & Fold ($1.25/lb)
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => addOrderItem('Dry Clean - Shirt', 1, 4.50, 'dry-clean')}
                      >
                        + Dry Clean Shirt ($4.50)
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => addOrderItem('Dry Clean - Pants', 1, 6.00, 'dry-clean')}
                      >
                        + Dry Clean Pants ($6.00)
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => addOrderItem('Alterations', 1, 15.00, 'alterations')}
                      >
                        + Alterations ($15.00)
                      </Button>
                    </div>

                    {/* Order Items List */}
                    <div className="space-y-2">
                      {currentOrder.items.map(item => (
                        <div key={item.id} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-slate-700 rounded">
                          <div>
                            <div className="font-medium text-sm">{item.description}</div>
                            <div className="text-xs text-gray-600 dark:text-slate-400">
                              Qty: {item.quantity} × ${item.pricePerItem}
                            </div>
                          </div>
                          <div className="font-semibold">${item.total.toFixed(2)}</div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center text-lg font-semibold">
                        <span>Total:</span>
                        <span>${currentOrder.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Order Details */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Package className="h-5 w-5" />
                      Order Details
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-slate-300">Weight (lbs)</label>
                        <Input
                          type="number"
                          placeholder="0.0"
                          value={orderWeight}
                          onChange={(e) => setOrderWeight(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-slate-300">Service Type</label>
                        <select className="w-full h-10 px-3 rounded-md border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800">
                          <option>Wash & Fold</option>
                          <option>Dry Clean</option>
                          <option>Mixed Service</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700 dark:text-slate-300">Special Instructions</label>
                      <textarea
                        className="w-full h-20 px-3 py-2 mt-1 rounded-md border border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800 resize-none"
                        placeholder="Any special instructions..."
                        value={specialInstructions}
                        onChange={(e) => setSpecialInstructions(e.target.value)}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-slate-300">Pickup Date</label>
                        <Input type="date" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700 dark:text-slate-300">Delivery Date</label>
                        <Input type="date" />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button onClick={completeOrder} className="flex-1" disabled={currentOrder.items.length === 0}>
                        <CreditCard className="h-4 w-4 mr-2" />
                        Complete Order & Process Payment
                      </Button>
                      <Button variant="outline">
                        <Printer className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <Card>
                <CardContent className="text-center py-12">
                  <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No Active Order</h3>
                  <p className="text-gray-600 dark:text-slate-400 mb-4">Select a customer and start a new order to begin.</p>
                  <Button onClick={() => setActiveTab('new-order')}>
                    Start New Order
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="orders" className="space-y-6">
            <div className="grid gap-4">
              {orders.map(order => (
                <Card key={order.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{order.id}</h3>
                        <p className="text-gray-600 dark:text-slate-400">{order.customerName} • {order.phone}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-lg">${order.total.toFixed(2)}</div>
                        <Badge className={getStatusColor(order.status)}>
                          {order.status.replace('-', ' ').toUpperCase()}
                        </Badge>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <Weight className="h-4 w-4 text-gray-500" />
                        {order.weight} lbs
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar className="h-4 w-4 text-gray-500" />
                        Due: {order.deliveryDate.toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-gray-500" />
                        {order.created.toLocaleDateString()}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {(['received', 'washing', 'drying', 'folding', 'ready', 'out-for-delivery', 'delivered'] as const).map(status => (
                        <Button
                          key={status}
                          variant={order.status === status ? "default" : "outline"}
                          size="sm"
                          onClick={() => updateOrderStatus(order.id, status)}
                          className="text-xs"
                        >
                          {status.replace('-', ' ')}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="customers" className="space-y-6">
            <div className="grid gap-4">
              {customers.map(customer => (
                <Card key={customer.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">{customer.name}</h3>
                        <p className="text-gray-600 dark:text-slate-400">{customer.phone} • {customer.email}</p>
                        <p className="text-sm text-gray-500">{customer.address}</p>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-lg">${customer.totalSpent.toFixed(2)}</div>
                        <p className="text-sm text-gray-600">{customer.totalOrders} orders</p>
                        <div className="flex items-center gap-1 justify-end mt-1">
                          <Star className="h-4 w-4 text-yellow-400 fill-current" />
                          <span className="text-sm font-medium">{customer.loyaltyPoints} points</span>
                        </div>
                      </div>
                    </div>

                    {customer.preferences.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {customer.preferences.map(pref => (
                          <Badge key={pref} variant="secondary" className="text-xs">
                            {pref}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}