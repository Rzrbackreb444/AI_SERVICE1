import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart, User, CreditCard, Receipt, Plus, Minus } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface POSItem {
  id: string;
  service: string;
  price: number;
  quantity: number;
}

interface Customer {
  id: string;
  phone: string;
  name?: string;
  email?: string;
  loyaltyPoints: number;
  totalSpent: string;
  visitCount: number;
}

export default function POSSystem() {
  const [cart, setCart] = useState<POSItem[]>([]);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [lastReceipt, setLastReceipt] = useState<any>(null);
  const { toast } = useToast();

  const services = [
    { id: "wash-fold-sm", name: "Wash & Fold - Small", price: 12.99 },
    { id: "wash-fold-lg", name: "Wash & Fold - Large", price: 18.99 },
    { id: "dry-clean-shirt", name: "Dry Clean - Shirt", price: 4.99 },
    { id: "dry-clean-suit", name: "Dry Clean - Suit", price: 15.99 },
    { id: "comforter-queen", name: "Comforter - Queen", price: 24.99 },
    { id: "alterations", name: "Alterations", price: 8.99 },
  ];

  const addToCart = (service: any) => {
    const existingItem = cart.find(item => item.id === service.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === service.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, {
        id: service.id,
        service: service.name,
        price: service.price,
        quantity: 1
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
    }).filter(Boolean) as POSItem[]);
  };

  const removeFromCart = (itemId: string) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const taxRate = 0.085; // 8.5% tax
  const tax = subtotal * taxRate;
  const total = subtotal + tax;

  const findCustomer = async () => {
    if (!customerPhone.trim()) {
      toast({
        title: "Phone Required",
        description: "Please enter a phone number to find customer",
        variant: "destructive"
      });
      return;
    }

    try {
      const response = await apiRequest("POST", "/api/customers", {
        phone: customerPhone.trim(),
        name: customerName.trim() || null,
        userId: "demo-user-id"
      });

      setCustomer(response.customer);
      
      if (response.isNew) {
        toast({
          title: "New Customer",
          description: "New customer account created successfully"
        });
      } else {
        toast({
          title: "Customer Found",
          description: `Welcome back! ${response.customer.loyaltyPoints} loyalty points available`
        });
      }
    } catch (error: any) {
      toast({
        title: "Customer Error",
        description: error.message || "Failed to find/create customer",
        variant: "destructive"
      });
    }
  };

  const processPayment = async (paymentMethod: 'card' | 'cash') => {
    if (cart.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Please add items before processing payment",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);

    try {
      const response = await apiRequest("POST", "/api/pos/process-payment", {
        customerId: customer?.id || null,
        items: cart,
        paymentMethod,
        userId: "demo-user-id"
      });

      if (response.success) {
        setLastReceipt(response.receipt);
        setCart([]);
        setCustomer(null);
        setCustomerPhone("");
        setCustomerName("");

        toast({
          title: "Payment Successful",
          description: `Transaction ${response.receipt.number} completed successfully`
        });

        // If card payment, handle Stripe payment intent
        if (paymentMethod === 'card' && response.paymentIntent) {
          // In a real implementation, you'd handle the payment intent with Stripe Elements
          toast({
            title: "Card Payment",
            description: "Payment processed successfully with Stripe"
          });
        }
      }
    } catch (error: any) {
      toast({
        title: "Payment Failed",
        description: error.message || "Failed to process payment",
        variant: "destructive"
      });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">POS System</h1>
        <Badge variant="outline" className="text-lg px-4 py-2">
          Live Transaction Processing
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Services Selection */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                Services
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {services.map((service) => (
                  <Button
                    key={service.id}
                    variant="outline"
                    className="h-20 flex flex-col items-center justify-center text-center"
                    onClick={() => addToCart(service)}
                  >
                    <div className="font-medium">{service.name}</div>
                    <div className="text-lg font-bold text-green-600">
                      ${service.price.toFixed(2)}
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Cart & Checkout */}
        <div className="space-y-4">
          
          {/* Customer Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Customer
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {!customer ? (
                <>
                  <Input
                    placeholder="Phone number"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                  />
                  <Input
                    placeholder="Customer name (optional)"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                  <Button onClick={findCustomer} className="w-full">
                    Find/Create Customer
                  </Button>
                </>
              ) : (
                <div className="space-y-2">
                  <div className="font-medium">{customer.name || customer.phone}</div>
                  <div className="text-sm text-muted-foreground">
                    {customer.loyaltyPoints} points • {customer.visitCount} visits
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Total spent: ${customer.totalSpent}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setCustomer(null);
                      setCustomerPhone("");
                      setCustomerName("");
                    }}
                  >
                    Change Customer
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Cart */}
          <Card>
            <CardHeader>
              <CardTitle>Cart ({cart.length} items)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {cart.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  Cart is empty
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="font-medium text-sm">{item.service}</div>
                        <div className="text-xs text-muted-foreground">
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
                        <span className="w-8 text-center">{item.quantity}</span>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                  
                  <Separator />
                  
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal:</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Tax (8.5%):</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold">
                      <span>Total:</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Payment */}
          {cart.length > 0 && (
            <div className="space-y-2">
              <Button
                className="w-full"
                onClick={() => processPayment('card')}
                disabled={isProcessing}
              >
                <CreditCard className="h-4 w-4 mr-2" />
                {isProcessing ? "Processing..." : "Pay with Card"}
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => processPayment('cash')}
                disabled={isProcessing}
              >
                Pay Cash
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Last Receipt */}
      {lastReceipt && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Receipt className="h-5 w-5" />
              Last Transaction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-2">
              <div className="font-bold">Receipt #{lastReceipt.number}</div>
              <div className="text-lg">Total: ${lastReceipt.total}</div>
              <div className="text-sm text-muted-foreground">
                {new Date(lastReceipt.timestamp).toLocaleString()}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}