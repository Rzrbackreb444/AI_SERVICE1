import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import {
  ShoppingCart,
  CreditCard,
  Users,
  Receipt,
  Plus,
  Minus,
  Trash2,
  CheckCircle,
  Clock
} from "lucide-react";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || '');

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  machineId?: string;
}

interface Customer {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  loyaltyPoints: number;
  totalSpent: number;
}

function CheckoutForm({ total, onSuccess }: { total: number; onSuccess: () => void }) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements) return;

    setIsProcessing(true);

    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: window.location.origin + '/pos-success',
      },
    });

    if (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    } else {
      onSuccess();
    }

    setIsProcessing(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <PaymentElement />
      <Button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full"
      >
        {isProcessing ? (
          <>
            <Clock className="w-4 h-4 mr-2 animate-spin" />
            Processing ${total.toFixed(2)}...
          </>
        ) : (
          <>
            <CreditCard className="w-4 h-4 mr-2" />
            Pay ${total.toFixed(2)}
          </>
        )}
      </Button>
    </form>
  );
}

export default function POSTerminal() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [clientSecret, setClientSecret] = useState<string>('');
  const [showPayment, setShowPayment] = useState(false);
  const [newCustomer, setNewCustomer] = useState({
    firstName: "",
    lastName: "",
    email: ""
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const services = [
    { id: 'wash-small', name: 'Small Load Wash', price: 3.50, machineType: 'washer' },
    { id: 'wash-large', name: 'Large Load Wash', price: 5.25, machineType: 'washer' },
    { id: 'wash-delicate', name: 'Delicate Wash', price: 4.00, machineType: 'washer' },
    { id: 'dry-regular', name: 'Regular Dry', price: 2.75, machineType: 'dryer' },
    { id: 'dry-delicate', name: 'Delicate Dry', price: 3.00, machineType: 'dryer' },
    { id: 'wash-fold', name: 'Wash & Fold (per lb)', price: 1.85, machineType: null },
  ];

  const { data: customers } = useQuery({
    queryKey: ['/api/pos/customers'],
    refetchInterval: 30000
  });

  const { data: machines } = useQuery({
    queryKey: ['/api/pos/machines'],
    refetchInterval: 10000
  });

  const createCustomerMutation = useMutation({
    mutationFn: (customerData: typeof newCustomer) => 
      apiRequest('POST', '/api/pos/customers', customerData),
    onSuccess: (customer) => {
      setSelectedCustomer(customer);
      setNewCustomer({ firstName: "", lastName: "", email: "" });
      queryClient.invalidateQueries({ queryKey: ['/api/pos/customers'] });
      toast({
        title: "Customer Created",
        description: `${customer.firstName} ${customer.lastName} added`,
      });
    }
  });

  const createPaymentMutation = useMutation({
    mutationFn: (paymentData: any) => 
      apiRequest('POST', '/api/pos/create-payment', paymentData),
    onSuccess: (result) => {
      setClientSecret(result.clientSecret);
      setShowPayment(true);
    }
  });

  const addToCart = (service: typeof services[0]) => {
    const existingItem = cart.find(item => item.id === service.id);
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === service.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      let machineId;
      if (service.machineType && machines) {
        const availableMachine = machines.find((m: any) => 
          m.type === service.machineType && m.status === 'available'
        );
        machineId = availableMachine?.id;
      }

      setCart([...cart, {
        id: service.id,
        name: service.name,
        price: service.price,
        quantity: 1,
        machineId
      }]);
    }
  };

  const updateQuantity = (itemId: string, change: number) => {
    setCart(cart.map(item => {
      if (item.id === itemId) {
        const newQuantity = Math.max(0, item.quantity + change);
        return newQuantity === 0 ? null : { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = Math.round(subtotal * 0.0875 * 100) / 100;
  const total = subtotal + tax;

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Add items before checkout",
        variant: "destructive",
      });
      return;
    }

    const paymentData = {
      total,
      customerId: selectedCustomer?.id,
      customerEmail: selectedCustomer?.email,
      items: cart.map(item => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        machineId: item.machineId
      })),
      machineAssignments: cart.map(item => item.machineId).filter(Boolean)
    };

    createPaymentMutation.mutate(paymentData);
  };

  const handlePaymentSuccess = () => {
    setCart([]);
    setShowPayment(false);
    setClientSecret('');
    queryClient.invalidateQueries({ queryKey: ['/api/pos/machines'] });
    toast({
      title: "Payment Successful",
      description: `Transaction completed for $${total.toFixed(2)}`,
    });
  };

  if (showPayment && clientSecret) {
    return (
      <div className="p-6 max-w-md mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Complete Payment</CardTitle>
          </CardHeader>
          <CardContent>
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <CheckoutForm total={total} onSuccess={handlePaymentSuccess} />
            </Elements>
            <Button
              variant="outline"
              onClick={() => setShowPayment(false)}
              className="w-full mt-4"
            >
              Back to Cart
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">LaundryIQ POS</h1>
        <Badge variant="outline">
          <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
          Live System
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Services</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service) => {
                const availableMachines = machines?.filter((m: any) => 
                  m.type === service.machineType && m.status === 'available'
                ).length || 0;

                const isAvailable = !service.machineType || availableMachines > 0;

                return (
                  <div key={service.id} className={`border rounded-lg p-4 ${!isAvailable ? 'opacity-50' : ''}`}>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{service.name}</h3>
                      <span className="text-lg font-bold text-green-600">
                        ${service.price.toFixed(2)}
                      </span>
                    </div>
                    
                    {service.machineType && (
                      <p className="text-sm text-gray-600 mb-3">
                        {availableMachines} available
                      </p>
                    )}

                    <Button
                      onClick={() => addToCart(service)}
                      disabled={!isAvailable}
                      size="sm"
                      className="w-full"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add
                    </Button>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Customer</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedCustomer ? (
                <div className="space-y-3">
                  <div>
                    <h3 className="font-semibold">
                      {selectedCustomer.firstName} {selectedCustomer.lastName}
                    </h3>
                    <p className="text-sm text-gray-600">{selectedCustomer.email}</p>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Points:</span>
                    <span>{selectedCustomer.loyaltyPoints}</span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedCustomer(null)}
                  >
                    Change
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="space-y-2">
                    <Input
                      placeholder="First Name"
                      value={newCustomer.firstName}
                      onChange={(e) => setNewCustomer({...newCustomer, firstName: e.target.value})}
                    />
                    <Input
                      placeholder="Last Name"
                      value={newCustomer.lastName}
                      onChange={(e) => setNewCustomer({...newCustomer, lastName: e.target.value})}
                    />
                    <Input
                      placeholder="Email"
                      type="email"
                      value={newCustomer.email}
                      onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})}
                    />
                    <Button
                      onClick={() => createCustomerMutation.mutate(newCustomer)}
                      disabled={!newCustomer.firstName || !newCustomer.email}
                      size="sm"
                      className="w-full"
                    >
                      Create Customer
                    </Button>
                  </div>

                  <Separator />

                  <div className="max-h-32 overflow-y-auto space-y-1">
                    {customers?.slice(0, 5).map((customer: Customer) => (
                      <Button
                        key={customer.id}
                        variant="ghost"
                        onClick={() => setSelectedCustomer(customer)}
                        className="w-full justify-start text-sm h-8"
                      >
                        {customer.firstName} {customer.lastName}
                      </Button>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Cart</span>
                <Badge variant="secondary">{cart.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {cart.length === 0 ? (
                <p className="text-gray-500 text-center py-4">Empty</p>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center justify-between border-b pb-2">
                      <div className="flex-1">
                        <h4 className="font-medium text-sm">{item.name}</h4>
                        <p className="text-xs text-gray-600">
                          ${item.price.toFixed(2)} × {item.quantity}
                        </p>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, -1)}
                          className="h-6 w-6 p-0"
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="w-8 text-center text-sm">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(item.id, 1)}
                          className="h-6 w-6 p-0"
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal:</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Tax:</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold">
                      <span>Total:</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <Button
                    onClick={handleCheckout}
                    className="w-full"
                    disabled={createPaymentMutation.isPending}
                  >
                    {createPaymentMutation.isPending ? (
                      <Clock className="w-4 h-4 mr-2 animate-spin" />
                    ) : (
                      <CreditCard className="w-4 h-4 mr-2" />
                    )}
                    Checkout ${total.toFixed(2)}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}