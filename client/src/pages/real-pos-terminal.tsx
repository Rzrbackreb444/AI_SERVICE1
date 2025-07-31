import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { 
  ShoppingCart, 
  User, 
  CreditCard, 
  Receipt, 
  Plus, 
  Minus,
  Trash2,
  DollarSign
} from 'lucide-react';

if (!import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
  throw new Error('Missing VITE_STRIPE_PUBLIC_KEY environment variable');
}

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category: string;
}

const services = [
  { id: 'wash-fold-5', name: 'Wash & Fold (5 lbs)', price: 12.99, category: 'Wash & Fold' },
  { id: 'wash-fold-10', name: 'Wash & Fold (10 lbs)', price: 22.99, category: 'Wash & Fold' },
  { id: 'wash-fold-15', name: 'Wash & Fold (15 lbs)', price: 32.99, category: 'Wash & Fold' },
  { id: 'dry-clean-shirt', name: 'Dry Clean Shirt', price: 3.99, category: 'Dry Cleaning' },
  { id: 'dry-clean-suit', name: 'Dry Clean Suit', price: 14.99, category: 'Dry Cleaning' },
  { id: 'dry-clean-dress', name: 'Dry Clean Dress', price: 12.99, category: 'Dry Cleaning' },
  { id: 'washer-large', name: 'Large Washer', price: 4.75, category: 'Self Service' },
  { id: 'washer-extra-large', name: 'Extra Large Washer', price: 6.25, category: 'Self Service' },
  { id: 'dryer-standard', name: 'Standard Dryer', price: 2.25, category: 'Self Service' },
  { id: 'soap-detergent', name: 'Detergent Pod', price: 1.50, category: 'Supplies' },
  { id: 'fabric-softener', name: 'Fabric Softener', price: 1.25, category: 'Supplies' },
];

function PaymentForm({ cart, total, onPaymentSuccess }: {
  cart: CartItem[];
  total: number;
  onPaymentSuccess: () => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!stripe || !elements) return;
    
    setIsProcessing(true);

    try {
      // Create payment intent
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: total,
          items: cart,
          receipt_number: `RCP-${Date.now()}`
        })
      });

      const { client_secret, payment_intent_id } = await response.json();

      // Confirm payment
      const { error } = await stripe.confirmCardPayment(client_secret, {
        payment_method: {
          card: elements.getElement(CardElement)!,
          billing_details: {
            name: customerName || 'Guest Customer'
          }
        }
      });

      if (error) {
        toast({
          title: "Payment Failed",
          description: error.message,
          variant: "destructive"
        });
      } else {
        // Record transaction in database
        await fetch('/api/transactions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            customer_name: customerName || 'Guest Customer',
            items: cart,
            subtotal: total - (total * 0.08), // Subtract tax
            tax: total * 0.08,
            total: total,
            payment_method: 'Credit Card',
            payment_intent_id: payment_intent_id,
            machine_assignments: [],
            notes: `${cart.length} items processed`
          })
        });

        toast({
          title: "Payment Successful!",
          description: `Transaction completed for $${total.toFixed(2)}`,
        });

        onPaymentSuccess();
      }

    } catch (error) {
      console.error('Payment error:', error);
      toast({
        title: "Payment Error",
        description: "There was an error processing your payment",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        placeholder="Customer Name (Optional)"
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        className="bg-white"
      />
      
      <div className="p-4 border rounded bg-white">
        <CardElement options={{
          style: {
            base: {
              fontSize: '16px',
              color: '#424770',
              '::placeholder': {
                color: '#aab7c4',
              },
            },
          },
        }} />
      </div>

      <Button 
        type="submit" 
        disabled={!stripe || !elements || isProcessing || cart.length === 0}
        className="w-full bg-green-600 hover:bg-green-700 text-white"
      >
        {isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
      </Button>
    </form>
  );
}

export default function RealPosTerminal() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Wash & Fold', 'Dry Cleaning', 'Self Service', 'Supplies'];

  const addToCart = (service: typeof services[0]) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === service.id);
      if (existing) {
        return prev.map(item => 
          item.id === service.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...service, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, change: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQuantity = Math.max(0, item.quantity + change);
          return newQuantity === 0 ? null : { ...item, quantity: newQuantity };
        }
        return item;
      }).filter(Boolean) as CartItem[];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  const filteredServices = activeCategory === 'All' 
    ? services 
    : services.filter(service => service.category === activeCategory);

  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">AlphAIOmegAI Industrial POS</h1>
          <p className="text-slate-600">Complete Point of Sale Terminal with Real Payment Processing</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* Services Panel */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Services & Products
                </CardTitle>
                
                {/* Category Filters */}
                <div className="flex gap-2 flex-wrap">
                  {categories.map(category => (
                    <Button
                      key={category}
                      variant={activeCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setActiveCategory(category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {filteredServices.map(service => (
                    <Card key={service.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-semibold">{service.name}</h3>
                            <Badge variant="secondary" className="text-xs">
                              {service.category}
                            </Badge>
                          </div>
                          <div className="text-right">
                            <div className="text-lg font-bold text-green-600">
                              ${service.price.toFixed(2)}
                            </div>
                          </div>
                        </div>
                        
                        <Button 
                          onClick={() => addToCart(service)}
                          className="w-full"
                          size="sm"
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Add to Cart
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Cart & Payment Panel */}
          <div className="space-y-6">
            
            {/* Cart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <Receipt className="h-5 w-5 mr-2" />
                    Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
                  </span>
                  {cart.length > 0 && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={clearCart}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              
              <CardContent>
                {cart.length === 0 ? (
                  <p className="text-slate-500 text-center py-4">Cart is empty</p>
                ) : (
                  <div className="space-y-3">
                    {cart.map(item => (
                      <div key={item.id} className="flex items-center justify-between p-2 bg-slate-50 rounded">
                        <div className="flex-1">
                          <div className="font-medium text-sm">{item.name}</div>
                          <div className="text-green-600 font-semibold">
                            ${item.price.toFixed(2)} each
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          
                          <span className="w-8 text-center font-semibold">
                            {item.quantity}
                          </span>
                          
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        
                        <div className="w-16 text-right font-semibold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Payment Section */}
            {cart.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CreditCard className="h-5 w-5 mr-2" />
                    Payment
                  </CardTitle>
                </CardHeader>
                
                <CardContent>
                  {/* Order Summary */}
                  <div className="space-y-2 mb-6 p-4 bg-slate-50 rounded">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax (8%):</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold border-t pt-2">
                      <span>Total:</span>
                      <span className="text-green-600">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Stripe Payment Form */}
                  <Elements stripe={stripePromise}>
                    <PaymentForm 
                      cart={cart} 
                      total={total} 
                      onPaymentSuccess={clearCart}
                    />
                  </Elements>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}