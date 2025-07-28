import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { ShoppingCart, CreditCard, Trash2, Plus, Minus } from 'lucide-react';

interface POSItem {
  id: string;
  name: string;
  price: number;
  category: 'wash' | 'dry' | 'service' | 'retail';
  quantity: number;
}

const POSSystem = () => {
  const [cart, setCart] = useState<POSItem[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [processing, setProcessing] = useState(false);
  const { toast } = useToast();

  const services = [
    { id: 'wash-small', name: 'Small Load Wash', price: 3.50, category: 'wash' as const },
    { id: 'wash-medium', name: 'Medium Load Wash', price: 4.50, category: 'wash' as const },
    { id: 'wash-large', name: 'Large Load Wash', price: 5.50, category: 'wash' as const },
    { id: 'wash-xl', name: 'XL Load Wash', price: 6.50, category: 'wash' as const },
    { id: 'dry-small', name: 'Small Load Dry', price: 2.25, category: 'dry' as const },
    { id: 'dry-medium', name: 'Medium Load Dry', price: 3.25, category: 'dry' as const },
    { id: 'dry-large', name: 'Large Load Dry', price: 4.25, category: 'dry' as const },
    { id: 'wash-fold', name: 'Wash & Fold Service', price: 1.25, category: 'service' as const },
    { id: 'detergent', name: 'Detergent Pod', price: 1.00, category: 'retail' as const },
    { id: 'fabric-softener', name: 'Fabric Softener', price: 1.50, category: 'retail' as const },
  ];

  const addToCart = (service: typeof services[0]) => {
    const existingItem = cart.find(item => item.id === service.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === service.id 
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...service, quantity: 1 }]);
    }
  };

  const updateQuantity = (id: string, change: number) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const processPayment = async () => {
    if (cart.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Please add items to cart before processing payment",
        variant: "destructive"
      });
      return;
    }

    setProcessing(true);
    try {
      const response = await apiRequest('POST', '/api/pos/create-payment', {
        items: cart,
        customerName: customerName || 'Walk-in Customer',
        total: Math.round(total * 100) // Convert to cents
      });

      if (response.ok) {
        const { paymentIntent } = await response.json();
        
        // In a real implementation, you'd redirect to Stripe checkout
        // For now, we'll simulate successful payment
        toast({
          title: "Payment Successful",
          description: `Processed $${total.toFixed(2)} payment for ${customerName || 'Walk-in Customer'}`,
        });

        // Clear cart after successful payment
        setCart([]);
        setCustomerName('');
      }
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "Unable to process payment. Please try again.",
        variant: "destructive"
      });
    } finally {
      setProcessing(false);
    }
  };

  const getCategoryColor = (category: POSItem['category']) => {
    switch (category) {
      case 'wash': return 'bg-blue-100 text-blue-800';
      case 'dry': return 'bg-orange-100 text-orange-800';
      case 'service': return 'bg-green-100 text-green-800';
      case 'retail': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">LaundryIQ POS System</h1>
          <p className="text-gray-600">Complete point-of-sale for laundromat operations</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Services Grid */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Services & Products</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => addToCart(service)}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-semibold text-sm">{service.name}</h3>
                        <Plus className="w-4 h-4 text-gray-400" />
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-lg font-bold text-green-600">
                          ${service.price.toFixed(2)}
                        </span>
                        <Badge className={getCategoryColor(service.category)}>
                          {service.category}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cart & Checkout */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Current Order
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Input
                    placeholder="Customer Name (Optional)"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />

                  <Separator />

                  {cart.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">Cart is empty</p>
                  ) : (
                    <div className="space-y-3">
                      {cart.map((item) => (
                        <div key={item.id} className="flex items-center justify-between">
                          <div className="flex-1">
                            <p className="font-medium text-sm">{item.name}</p>
                            <p className="text-gray-500 text-xs">${item.price.toFixed(2)} each</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-8 h-8 p-0"
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-8 h-8 p-0"
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => removeFromCart(item.id)}
                              className="w-8 h-8 p-0 text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {cart.length > 0 && (
                    <>
                      <Separator />
                      <div className="space-y-2">
                        <div className="flex justify-between text-lg font-bold">
                          <span>Total:</span>
                          <span>${total.toFixed(2)}</span>
                        </div>
                        <Button
                          className="w-full"
                          onClick={processPayment}
                          disabled={processing}
                        >
                          <CreditCard className="w-4 h-4 mr-2" />
                          {processing ? 'Processing...' : 'Process Payment'}
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default POSSystem;