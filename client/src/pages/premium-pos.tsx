import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import { PremiumCard } from '@/components/premium/PremiumCard';
import { PremiumButton } from '@/components/premium/PremiumButton';
import { PremiumMetric } from '@/components/premium/PremiumMetric';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  CreditCard, 
  ShoppingCart, 
  Users, 
  Package,
  TrendingUp,
  Zap,
  Star,
  Clock,
  DollarSign,
  Plus,
  Minus,
  Search,
  Award,
  Target,
  CheckCircle
} from 'lucide-react';

// Premium POS System with Enterprise UI/UX
interface CartItem {
  sku: string;
  name: string;
  category: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

interface Customer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  loyaltyTier: string;
  points: number;
}

export default function PremiumPOS() {
  const [activeTab, setActiveTab] = useState('transaction');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [customerSearch, setCustomerSearch] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: posData = {}, isLoading } = useQuery({
    queryKey: ['/api/premium-pos'],
    staleTime: 1 * 60 * 1000
  });

  const { data: inventory = [] } = useQuery({
    queryKey: ['/api/pos-inventory'],
    staleTime: 5 * 60 * 1000
  });

  const { data: customers = [] } = useQuery({
    queryKey: ['/api/pos-customers', customerSearch],
    enabled: customerSearch.length > 2,
    staleTime: 2 * 60 * 1000
  });

  const transactionMutation = useMutation({
    mutationFn: async (transactionData: any) => {
      return apiRequest('POST', '/api/pos-transaction', transactionData);
    },
    onSuccess: (data: any) => {
      setCart([]);
      setSelectedCustomer(null);
      toast({
        title: "Transaction Complete",
        description: `$${data.transaction.payment.amount.toFixed(2)} processed successfully`,
      });
      queryClient.invalidateQueries({ queryKey: ['/api/premium-pos'] });
    },
    onError: (error: any) => {
      toast({
        title: "Transaction Failed",
        description: error.message || "Transaction processing failed",
        variant: "destructive",
      });
    }
  });

  const addToCart = (item: any) => {
    const existingItem = cart.find(cartItem => cartItem.sku === item.sku);
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.sku === item.sku 
          ? { ...cartItem, quantity: cartItem.quantity + 1, totalPrice: (cartItem.quantity + 1) * cartItem.unitPrice }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1, totalPrice: item.unitPrice }]);
    }
  };

  const updateQuantity = (sku: string, change: number) => {
    setCart(cart.map(item => {
      if (item.sku === sku) {
        const newQuantity = Math.max(0, item.quantity + change);
        return newQuantity === 0 
          ? null 
          : { ...item, quantity: newQuantity, totalPrice: newQuantity * item.unitPrice };
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const removeFromCart = (sku: string) => {
    setCart(cart.filter(item => item.sku !== sku));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const cartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const processTransaction = () => {
    if (cart.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Please add items to cart before processing",
        variant: "destructive",
      });
      return;
    }

    transactionMutation.mutate({
      customerId: selectedCustomer?.id,
      items: cart,
      payment: {
        method: paymentMethod,
        amount: cartTotal,
        processor: 'stripe'
      },
      location: 'LOC_001',
      equipment: []
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-white text-lg">Loading Premium POS...</p>
        </div>
      </div>
    );
  }

  const services = [
    { sku: 'WF001', name: 'Wash & Fold - Standard', category: 'service', unitPrice: 12.50 },
    { sku: 'WF002', name: 'Wash & Fold - Express', category: 'service', unitPrice: 18.75 },
    { sku: 'DC001', name: 'Dry Cleaning - Shirt', category: 'service', unitPrice: 4.50 },
    { sku: 'DC002', name: 'Dry Cleaning - Suit', category: 'service', unitPrice: 15.00 },
    { sku: 'ALT001', name: 'Alterations - Hem', category: 'service', unitPrice: 8.00 },
    { sku: 'PUD001', name: 'Pickup & Delivery', category: 'service', unitPrice: 5.00 }
  ];

  const products = [
    { sku: 'DET001', name: 'Detergent Pods', category: 'product', unitPrice: 5.99 },
    { sku: 'SF001', name: 'Fabric Softener', category: 'product', unitPrice: 4.50 },
    { sku: 'SR001', name: 'Stain Remover', category: 'product', unitPrice: 6.99 },
    { sku: 'HG001', name: 'Garment Bags', category: 'product', unitPrice: 2.99 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      {/* Premium Header */}
      <div className="bg-slate-900/80 backdrop-blur-md border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-lg">
                <CreditCard className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">
                  Premium POS
                </h1>
                <p className="text-slate-400 text-sm font-medium">
                  Enterprise Point of Sale System
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="border-green-500 text-green-400 font-semibold">
                <CheckCircle className="w-3 h-3 mr-1" />
                Stripe Connected
              </Badge>
              <Badge variant="outline" className="border-blue-500 text-blue-400 font-semibold">
                <Clock className="w-3 h-3 mr-1" />
                {posData.metrics?.performance?.speed || '1.2s avg'}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Quick Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <PremiumCard variant="premium" className="p-6">
            <PremiumMetric 
              title="Today's Revenue"
              value={`$${posData.metrics?.todayRevenue?.toLocaleString() || '2,847'}`}
              trend="up"
              trendValue="+12.5%"
              variant="success"
              icon={<DollarSign className="w-5 h-5 text-green-400" />}
            />
          </PremiumCard>

          <PremiumCard variant="premium" className="p-6">
            <PremiumMetric 
              title="Transactions"
              value={posData.metrics?.todayTransactions || 156}
              trend="up"
              trendValue="+23"
              variant="info"
              icon={<ShoppingCart className="w-5 h-5 text-blue-400" />}
            />
          </PremiumCard>

          <PremiumCard variant="premium" className="p-6">
            <PremiumMetric 
              title="Avg Ticket"
              value={`$${posData.metrics?.avgTicket || '18.25'}`}
              trend="up"
              trendValue="+$2.10"
              variant="success"
              icon={<Target className="w-5 h-5 text-purple-400" />}
            />
          </PremiumCard>

          <PremiumCard variant="premium" className="p-6">
            <PremiumMetric 
              title="Conversion Rate"
              value={`${posData.metrics?.conversionRate || 89.4}%`}
              trend="up"
              trendValue="+1.8%"
              variant="success"
              icon={<TrendingUp className="w-5 h-5 text-orange-400" />}
            />
          </PremiumCard>
        </div>

        {/* Main POS Interface */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="transaction" className="data-[state=active]:bg-blue-600">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Transaction
            </TabsTrigger>
            <TabsTrigger value="customers" className="data-[state=active]:bg-blue-600">
              <Users className="w-4 h-4 mr-2" />
              Customers
            </TabsTrigger>
            <TabsTrigger value="inventory" className="data-[state=active]:bg-blue-600">
              <Package className="w-4 h-4 mr-2" />
              Inventory
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-blue-600">
              <TrendingUp className="w-4 h-4 mr-2" />
              Analytics
            </TabsTrigger>
          </TabsList>

          {/* Transaction Interface */}
          <TabsContent value="transaction" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Products & Services */}
              <div className="lg:col-span-2 space-y-6">
                <PremiumCard 
                  title="Services" 
                  description="Select services for customer"
                  variant="premium"
                  icon={<Zap className="w-5 h-5 text-blue-400" />}
                >
                  <div className="grid md:grid-cols-2 gap-3">
                    {services.map(service => (
                      <div 
                        key={service.sku}
                        onClick={() => addToCart(service)}
                        className="p-4 bg-slate-800 border border-slate-700 rounded-lg hover:border-blue-500 cursor-pointer transition-all"
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-white font-medium">{service.name}</p>
                            <p className="text-slate-400 text-sm">{service.category}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-green-400 font-bold">${service.unitPrice}</p>
                            <Plus className="w-4 h-4 text-blue-400 mt-1" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </PremiumCard>

                <PremiumCard 
                  title="Products" 
                  description="Retail items and supplies"
                  variant="premium"
                  icon={<Package className="w-5 h-5 text-green-400" />}
                >
                  <div className="grid md:grid-cols-2 gap-3">
                    {products.map(product => (
                      <div 
                        key={product.sku}
                        onClick={() => addToCart(product)}
                        className="p-4 bg-slate-800 border border-slate-700 rounded-lg hover:border-green-500 cursor-pointer transition-all"
                      >
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-white font-medium">{product.name}</p>
                            <p className="text-slate-400 text-sm">{product.category}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-green-400 font-bold">${product.unitPrice}</p>
                            <Plus className="w-4 h-4 text-blue-400 mt-1" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </PremiumCard>
              </div>

              {/* Cart & Checkout */}
              <div className="space-y-6">
                <PremiumCard 
                  title="Current Order" 
                  description={`${cartItems} items`}
                  variant="enterprise"
                  badge={`$${cartTotal.toFixed(2)}`}
                  icon={<ShoppingCart className="w-5 h-5 text-blue-400" />}
                >
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {cart.length === 0 ? (
                      <p className="text-slate-400 text-center py-8">Cart is empty</p>
                    ) : (
                      cart.map(item => (
                        <div key={item.sku} className="flex items-center justify-between p-3 bg-slate-800 rounded-lg">
                          <div className="flex-1">
                            <p className="text-white font-medium text-sm">{item.name}</p>
                            <p className="text-slate-400 text-xs">${item.unitPrice} each</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => updateQuantity(item.sku, -1)}
                              className="p-1 bg-red-600 hover:bg-red-500 rounded"
                            >
                              <Minus className="w-3 h-3 text-white" />
                            </button>
                            <span className="text-white font-medium w-8 text-center">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.sku, 1)}
                              className="p-1 bg-green-600 hover:bg-green-500 rounded"
                            >
                              <Plus className="w-3 h-3 text-white" />
                            </button>
                          </div>
                          <p className="text-green-400 font-bold ml-3">${item.totalPrice.toFixed(2)}</p>
                        </div>
                      ))
                    )}
                  </div>
                </PremiumCard>

                {/* Customer Selection */}
                <PremiumCard 
                  title="Customer" 
                  variant="premium"
                  icon={<Users className="w-5 h-5 text-purple-400" />}
                >
                  <div className="space-y-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input 
                        placeholder="Search customer by name or phone"
                        value={customerSearch}
                        onChange={(e) => setCustomerSearch(e.target.value)}
                        className="pl-10 bg-slate-800 border-slate-600 text-white"
                      />
                    </div>
                    
                    {selectedCustomer && (
                      <div className="p-3 bg-blue-900/20 border border-blue-700 rounded-lg">
                        <p className="text-blue-300 font-medium">{selectedCustomer.name}</p>
                        <p className="text-blue-200 text-sm">{selectedCustomer.loyaltyTier} • {selectedCustomer.points} points</p>
                      </div>
                    )}
                  </div>
                </PremiumCard>

                {/* Payment */}
                <PremiumCard 
                  title="Payment" 
                  variant="success"
                  icon={<CreditCard className="w-5 h-5 text-green-400" />}
                >
                  <div className="space-y-4">
                    <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                      <SelectTrigger className="bg-slate-800 border-slate-600 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="card">💳 Card Payment</SelectItem>
                        <SelectItem value="cash">💵 Cash</SelectItem>
                        <SelectItem value="mobile">📱 Mobile Payment</SelectItem>
                        <SelectItem value="account">🏪 Store Account</SelectItem>
                      </SelectContent>
                    </Select>

                    <div className="p-4 bg-slate-800 rounded-lg">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">Total</span>
                        <span className="text-2xl font-bold text-white">${cartTotal.toFixed(2)}</span>
                      </div>
                    </div>

                    <PremiumButton 
                      variant="enterprise"
                      onClick={processTransaction}
                      loading={transactionMutation.isPending}
                      disabled={cart.length === 0}
                      className="w-full"
                      icon={<CreditCard className="w-4 h-4" />}
                    >
                      Process Payment
                    </PremiumButton>
                  </div>
                </PremiumCard>
              </div>
            </div>
          </TabsContent>

          {/* Customer Management */}
          <TabsContent value="customers" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <PremiumCard 
                title="Customer Database" 
                description="Manage customer profiles and loyalty"
                variant="enterprise"
                icon={<Users className="w-5 h-5 text-blue-400" />}
              >
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input 
                      placeholder="Search customers..."
                      className="pl-10 bg-slate-800 border-slate-600 text-white"
                    />
                  </div>
                  
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {[1,2,3,4,5].map(i => (
                      <div key={i} className="p-3 bg-slate-800 border border-slate-700 rounded-lg">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="text-white font-medium">Customer {i}</p>
                            <p className="text-slate-400 text-sm">Gold Member • 1,240 points</p>
                          </div>
                          <div className="text-right">
                            <p className="text-green-400 font-bold">$847</p>
                            <p className="text-slate-400 text-xs">Lifetime value</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </PremiumCard>

              <div className="space-y-6">
                <PremiumCard 
                  title="Customer Metrics" 
                  variant="premium"
                  icon={<Star className="w-5 h-5 text-yellow-400" />}
                >
                  <div className="space-y-4">
                    <PremiumMetric 
                      title="Total Customers"
                      value={posData.customers?.total || 1247}
                      trend="up"
                      trendValue="+23"
                      variant="info"
                    />
                    <PremiumMetric 
                      title="Retention Rate"
                      value="94.2%"
                      variant="success"
                    />
                    <PremiumMetric 
                      title="Avg Lifetime Value"
                      value="$847"
                      variant="success"
                    />
                  </div>
                </PremiumCard>

                <PremiumCard 
                  title="Loyalty Program" 
                  variant="success"
                  icon={<Award className="w-5 h-5 text-gold" />}
                >
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Platinum</span>
                      <span className="text-yellow-400 font-semibold">22 members</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Gold</span>
                      <span className="text-orange-400 font-semibold">124 members</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Silver</span>
                      <span className="text-slate-400 font-semibold">312 members</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Bronze</span>
                      <span className="text-slate-500 font-semibold">789 members</span>
                    </div>
                  </div>
                </PremiumCard>
              </div>
            </div>
          </TabsContent>

          {/* Inventory Management */}
          <TabsContent value="inventory" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <PremiumCard 
                  title="Inventory Items" 
                  description="Stock levels and product management"
                  variant="enterprise"
                  icon={<Package className="w-5 h-5 text-green-400" />}
                >
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {[...services, ...products].map(item => (
                      <div key={item.sku} className="flex items-center justify-between p-3 bg-slate-800 border border-slate-700 rounded-lg">
                        <div>
                          <p className="text-white font-medium">{item.name}</p>
                          <p className="text-slate-400 text-sm">{item.sku} • {item.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-green-400 font-bold">${item.unitPrice}</p>
                          <p className="text-slate-400 text-xs">In stock</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </PremiumCard>
              </div>

              <div className="space-y-6">
                <PremiumCard 
                  title="Stock Alerts" 
                  variant="warning"
                  icon={<AlertTriangle className="w-5 h-5 text-yellow-400" />}
                >
                  <div className="space-y-3 text-sm">
                    <div className="p-3 bg-yellow-900/20 border border-yellow-700 rounded-lg">
                      <p className="text-yellow-300 font-medium">Detergent Pods</p>
                      <p className="text-yellow-200 text-xs">Low stock: 12 units</p>
                    </div>
                    <div className="p-3 bg-red-900/20 border border-red-700 rounded-lg">
                      <p className="text-red-300 font-medium">Stain Remover</p>
                      <p className="text-red-200 text-xs">Out of stock</p>
                    </div>
                  </div>
                </PremiumCard>

                <PremiumCard 
                  title="Top Sellers" 
                  variant="success"
                  icon={<TrendingUp className="w-5 h-5 text-green-400" />}
                >
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Wash & Fold</span>
                      <span className="text-green-400 font-semibold">289 orders</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Detergent Pods</span>
                      <span className="text-blue-400 font-semibold">234 sold</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Dry Cleaning</span>
                      <span className="text-purple-400 font-semibold">123 items</span>
                    </div>
                  </div>
                </PremiumCard>
              </div>
            </div>
          </TabsContent>

          {/* Analytics */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <PremiumCard 
                title="Sales Performance" 
                description="Revenue trends and analysis"
                variant="enterprise"
                icon={<TrendingUp className="w-5 h-5 text-green-400" />}
              >
                <div className="space-y-4">
                  <PremiumMetric 
                    title="Monthly Revenue"
                    value="$47,892"
                    trend="up"
                    trendValue="+18.7%"
                    variant="success"
                  />
                  <PremiumMetric 
                    title="Transaction Volume"
                    value="3,847"
                    trend="up"
                    trendValue="+12%"
                    variant="info"
                  />
                  <PremiumMetric 
                    title="Customer Growth"
                    value="+8.4%"
                    subtitle="Month over month"
                    variant="success"
                  />
                </div>
              </PremiumCard>

              <PremiumCard 
                title="Payment Methods" 
                description="Transaction breakdown by payment type"
                variant="premium"
                icon={<CreditCard className="w-5 h-5 text-blue-400" />}
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Card Payments</span>
                    <span className="text-blue-400 font-semibold">67%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Cash</span>
                    <span className="text-green-400 font-semibold">18%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Mobile Payment</span>
                    <span className="text-purple-400 font-semibold">12%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-300">Store Account</span>
                    <span className="text-yellow-400 font-semibold">3%</span>
                  </div>
                </div>
              </PremiumCard>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}