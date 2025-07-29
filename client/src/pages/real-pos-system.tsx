import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import {
  CreditCard,
  Smartphone,
  DollarSign,
  Clock,
  Users,
  Zap,
  CheckCircle,
  AlertTriangle,
  Plus,
  Minus,
  ShoppingCart,
  Receipt,
  Settings,
  Trash2,
  User,
  Phone,
  Mail
} from "lucide-react";

interface CartItem {
  serviceType: 'wash' | 'dry' | 'fold' | 'combo';
  machineId: string;
  price: number;
  quantity: number;
  machineName: string;
}

interface Customer {
  id?: string;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  loyaltyPoints?: number;
}

export default function RealPOSSystem() {
  const { user, isAuthenticated } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  // POS State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentCustomer, setCurrentCustomer] = useState<Customer | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'mobile'>('card');
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [customerForm, setCustomerForm] = useState<Customer>({
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  });

  // Service pricing
  const servicePricing = {
    wash: 3.50,
    dry: 2.75,
    fold: 5.00,
    combo: 5.75
  };

  // Get real-time machine status
  const { data: machines, isLoading: machinesLoading } = useQuery({
    queryKey: ['/api/pos/machine-status'],
    queryFn: () => apiRequest('GET', '/api/pos/machine-status'),
    refetchInterval: 5000 // Update every 5 seconds
  });

  // Process transaction mutation
  const processTransaction = useMutation({
    mutationFn: async (transactionData: any) => {
      return apiRequest('POST', '/api/pos/process-transaction', transactionData);
    },
    onSuccess: (result) => {
      toast({
        title: "Transaction Complete!",
        description: `Receipt #${result.receiptData.receiptNumber} - Total: $${result.transaction.total.toFixed(2)}`,
        variant: "default",
      });
      
      // Clear cart and customer
      setCart([]);
      setCurrentCustomer(null);
      
      // Refresh machine status
      queryClient.invalidateQueries({ queryKey: ['/api/pos/machine-status'] });
      
      // Print receipt or show receipt modal
      console.log('Transaction result:', result);
    },
    onError: (error: any) => {
      toast({
        title: "Transaction Failed",
        description: error.message || "Payment processing failed",
        variant: "destructive",
      });
    }
  });

  // Create customer mutation
  const createCustomer = useMutation({
    mutationFn: async (customerData: Customer) => {
      return apiRequest('POST', '/api/pos/customers', customerData);
    },
    onSuccess: (customer) => {
      setCurrentCustomer(customer);
      setShowCustomerForm(false);
      setCustomerForm({ firstName: '', lastName: '', email: '', phone: '' });
      toast({
        title: "Customer Created",
        description: `${customer.firstName} ${customer.lastName} added to system`,
      });
    }
  });

  // Add item to cart
  const addToCart = (serviceType: keyof typeof servicePricing, machineId: string, machineName: string) => {
    const existingItem = cart.find(item => item.serviceType === serviceType && item.machineId === machineId);
    
    if (existingItem) {
      setCart(cart.map(item => 
        item === existingItem 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, {
        serviceType,
        machineId,
        price: servicePricing[serviceType],
        quantity: 1,
        machineName
      }]);
    }
  };

  // Remove from cart
  const removeFromCart = (index: number) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  // Update quantity
  const updateQuantity = (index: number, change: number) => {
    setCart(cart.map((item, i) => {
      if (i === index) {
        const newQuantity = Math.max(0, item.quantity + change);
        return newQuantity === 0 ? null : { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  // Handle transaction processing
  const handleProcessTransaction = () => {
    if (cart.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Please add items to cart before processing transaction",
        variant: "destructive",
      });
      return;
    }

    const transactionData = {
      customerId: currentCustomer?.id,
      items: cart,
      paymentMethod,
      discounts: [] // Add discount logic if needed
    };

    processTransaction.mutate(transactionData);
  };

  // Handle customer creation
  const handleCreateCustomer = () => {
    if (!customerForm.firstName || !customerForm.lastName) {
      toast({
        title: "Incomplete Information",
        description: "Please provide at least first and last name",
        variant: "destructive",
      });
      return;
    }

    createCustomer.mutate(customerForm);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>POS System Access</CardTitle>
            <CardDescription>Please log in to access the point-of-sale system</CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* POS Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">LaundryIQ™ POS System</h1>
              <p className="text-gray-600">Point-of-Sale Terminal • {new Date().toLocaleDateString()}</p>
            </div>
            <div className="flex gap-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">Operator</p>
                <p className="font-medium">{user?.firstName || 'Admin'}</p>
              </div>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Machine Selection & Services */}
          <div className="lg:col-span-2 space-y-6">
            {/* Machine Status Grid */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Available Machines
                </CardTitle>
                <CardDescription>Select machines for services</CardDescription>
              </CardHeader>
              <CardContent>
                {machinesLoading ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[1,2,3,4,5,6].map(i => (
                      <div key={i} className="bg-gray-100 animate-pulse rounded-lg h-32"></div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {machines?.map((machine: any) => (
                      <div key={machine.id} className={`border rounded-lg p-4 ${
                        machine.status === 'available' ? 'border-green-200 bg-green-50' :
                        machine.status === 'running' ? 'border-blue-200 bg-blue-50' :
                        'border-gray-200 bg-gray-50'
                      }`}>
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h4 className="font-medium text-sm">{machine.name}</h4>
                            <p className="text-xs text-gray-600">{machine.id}</p>
                          </div>
                          <Badge variant={
                            machine.status === 'available' ? 'default' :
                            machine.status === 'running' ? 'secondary' : 'outline'
                          }>
                            {machine.status}
                          </Badge>
                        </div>
                        
                        {machine.status === 'available' && (
                          <div className="space-y-2">
                            {machine.type === 'washer' && (
                              <>
                                <Button 
                                  size="sm" 
                                  className="w-full text-xs"
                                  onClick={() => addToCart('wash', machine.id, machine.name)}
                                >
                                  Wash - ${servicePricing.wash}
                                </Button>
                                <Button 
                                  size="sm" 
                                  variant="outline" 
                                  className="w-full text-xs"
                                  onClick={() => addToCart('combo', machine.id, machine.name)}
                                >
                                  Combo - ${servicePricing.combo}
                                </Button>
                              </>
                            )}
                            {machine.type === 'dryer' && (
                              <Button 
                                size="sm" 
                                className="w-full text-xs"
                                onClick={() => addToCart('dry', machine.id, machine.name)}
                              >
                                Dry - ${servicePricing.dry}
                              </Button>
                            )}
                          </div>
                        )}
                        
                        {machine.status === 'running' && machine.timeRemaining && (
                          <div className="text-xs text-center text-blue-600">
                            <Clock className="w-3 h-3 inline mr-1" />
                            {machine.timeRemaining} min remaining
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Additional Services */}
            <Card>
              <CardHeader>
                <CardTitle>Additional Services</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <Button 
                    variant="outline" 
                    className="h-20 flex flex-col gap-2"
                    onClick={() => addToCart('fold', 'FOLD-001', 'Folding Service')}
                  >
                    <Receipt className="w-6 h-6" />
                    Wash & Fold
                    <span className="text-sm">${servicePricing.fold}</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Cart & Checkout */}
          <div className="space-y-6">
            {/* Customer Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Customer
                  </span>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowCustomerForm(!showCustomerForm)}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    {currentCustomer ? 'Change' : 'Add'}
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {currentCustomer ? (
                  <div className="space-y-2">
                    <p className="font-medium">{currentCustomer.firstName} {currentCustomer.lastName}</p>
                    {currentCustomer.email && (
                      <p className="text-sm text-gray-600 flex items-center gap-1">
                        <Mail className="w-3 h-3" />
                        {currentCustomer.email}
                      </p>
                    )}
                    {currentCustomer.phone && (
                      <p className="text-sm text-gray-600 flex items-center gap-1">
                        <Phone className="w-3 h-3" />
                        {currentCustomer.phone}
                      </p>
                    )}
                    {currentCustomer.loyaltyPoints && (
                      <Badge variant="secondary">
                        {currentCustomer.loyaltyPoints} loyalty points
                      </Badge>
                    )}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No customer selected</p>
                )}

                {showCustomerForm && (
                  <div className="mt-4 space-y-3 p-4 border rounded-lg bg-gray-50">
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <Label htmlFor="firstName" className="text-xs">First Name *</Label>
                        <Input
                          id="firstName"
                          size="sm"
                          value={customerForm.firstName}
                          onChange={(e) => setCustomerForm({...customerForm, firstName: e.target.value})}
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="text-xs">Last Name *</Label>
                        <Input
                          id="lastName"
                          size="sm"
                          value={customerForm.lastName}
                          onChange={(e) => setCustomerForm({...customerForm, lastName: e.target.value})}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-xs">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        size="sm"
                        value={customerForm.email}
                        onChange={(e) => setCustomerForm({...customerForm, email: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-xs">Phone</Label>
                      <Input
                        id="phone"
                        size="sm"
                        value={customerForm.phone}
                        onChange={(e) => setCustomerForm({...customerForm, phone: e.target.value})}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" onClick={handleCreateCustomer} disabled={createCustomer.isPending}>
                        {createCustomer.isPending ? 'Creating...' : 'Create Customer'}
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => setShowCustomerForm(false)}>
                        Cancel
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Shopping Cart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Current Transaction
                </CardTitle>
              </CardHeader>
              <CardContent>
                {cart.length === 0 ? (
                  <p className="text-gray-500 text-sm text-center py-8">
                    Cart is empty
                  </p>
                ) : (
                  <div className="space-y-3">
                    {cart.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex-1">
                          <p className="font-medium text-sm">{item.serviceType.toUpperCase()}</p>
                          <p className="text-xs text-gray-600">{item.machineName}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => updateQuantity(index, -1)}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => updateQuantity(index, 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => removeFromCart(index)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Payment & Checkout */}
            {cart.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Payment & Checkout</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Payment Method Selection */}
                  <div>
                    <Label className="text-sm font-medium">Payment Method</Label>
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      <Button
                        variant={paymentMethod === 'cash' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setPaymentMethod('cash')}
                      >
                        <DollarSign className="w-4 h-4 mr-1" />
                        Cash
                      </Button>
                      <Button
                        variant={paymentMethod === 'card' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setPaymentMethod('card')}
                      >
                        <CreditCard className="w-4 h-4 mr-1" />
                        Card
                      </Button>
                      <Button
                        variant={paymentMethod === 'mobile' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => setPaymentMethod('mobile')}
                      >
                        <Smartphone className="w-4 h-4 mr-1" />
                        Mobile
                      </Button>
                    </div>
                  </div>

                  {/* Transaction Summary */}
                  <div className="border-t pt-4">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax (8%):</span>
                        <span>${tax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg border-t pt-2">
                        <span>Total:</span>
                        <span>${total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Process Transaction Button */}
                  <Button 
                    className="w-full" 
                    size="lg"
                    onClick={handleProcessTransaction}
                    disabled={processTransaction.isPending}
                  >
                    {processTransaction.isPending ? (
                      'Processing...'
                    ) : (
                      <>
                        <CheckCircle className="w-5 h-5 mr-2" />
                        Process Transaction - ${total.toFixed(2)}
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}