import React, { useState } from 'react';
import { IndustrialGrid, IndustrialHeader, IndustrialPanel } from "@/components/IndustrialLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  ShoppingCart, 
  CreditCard, 
  Receipt, 
  DollarSign,
  Plus,
  Minus,
  Trash2
} from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export default function POSSystem() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);

  const services = [
    { id: 'wash-fold', name: 'Wash & Fold', price: 1.50, unit: 'per lb' },
    { id: 'dry-clean', name: 'Dry Cleaning', price: 8.99, unit: 'per item' },
    { id: 'wash-only', name: 'Wash Only', price: 3.50, unit: 'per load' },
    { id: 'dry-only', name: 'Dry Only', price: 2.25, unit: 'per load' },
    { id: 'comforter', name: 'Comforter Cleaning', price: 15.99, unit: 'each' },
    { id: 'alterations', name: 'Alterations', price: 12.50, unit: 'per item' }
  ];

  const addToCart = (service: any, quantity: number = 1) => {
    const existingItem = cart.find(item => item.id === service.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === service.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCart([...cart, {
        id: service.id,
        name: service.name,
        price: service.price,
        quantity
      }]);
    }
    setTotal(total + (service.price * quantity));
  };

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(id);
      return;
    }
    
    const item = cart.find(item => item.id === id);
    if (item) {
      const difference = newQuantity - item.quantity;
      setTotal(total + (item.price * difference));
      setCart(cart.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const removeFromCart = (id: string) => {
    const item = cart.find(item => item.id === id);
    if (item) {
      setTotal(total - (item.price * item.quantity));
      setCart(cart.filter(item => item.id !== id));
    }
  };

  const processPayment = async (paymentMethod: string) => {
    console.log(`Processing payment: $${total} via ${paymentMethod}`);
    try {
      const response = await fetch('/api/pos/transaction', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerId: 'walk-in',
          items: JSON.stringify(cart),
          total: total,
          paymentMethod: paymentMethod
        })
      });
      
      if (response.ok) {
        const transaction = await response.json();
        console.log(`Transaction processed: ${transaction.receiptNumber}`);
        setCart([]);
        setTotal(0);
        alert(`Payment of $${total.toFixed(2)} processed! Receipt: ${transaction.receiptNumber}`);
      } else {
        throw new Error('Payment failed');
      }
    } catch (error) {
      console.error('Payment error:', error);
      alert('Payment processing failed. Please try again.');
    }
  };

  return (
    <IndustrialGrid className="bg-gradient-to-br from-slate-100 to-slate-200">
      <IndustrialHeader 
        title="POINT OF SALE TERMINAL"
        subtitle="WASH & FOLD TRANSACTION PROCESSING"
        controls={
          <Badge className="bg-green-500 text-white font-mono">
            SYSTEM OPERATIONAL
          </Badge>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Services Panel */}
        <IndustrialPanel title="SERVICE SELECTION" status="operational">
          <div className="grid grid-cols-1 gap-3">
            {services.map((service) => (
              <Card key={service.id} className="border-steel-300">
                <CardContent className="p-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-mono font-bold text-steel-900">{service.name}</h4>
                      <p className="text-sm text-steel-600">${service.price} {service.unit}</p>
                    </div>
                    <Button 
                      onClick={() => addToCart(service)}
                      className="steel-button"
                      size="sm"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </IndustrialPanel>

        {/* Cart & Payment Panel */}
        <IndustrialPanel title="TRANSACTION CART" status="operational">
          <div className="space-y-4">
            
            {/* Cart Items */}
            <div className="space-y-2 min-h-[300px]">
              {cart.length === 0 ? (
                <div className="text-center text-steel-500 font-mono py-8">
                  NO ITEMS IN CART
                </div>
              ) : (
                cart.map((item) => (
                  <Card key={item.id} className="border-steel-300">
                    <CardContent className="p-3">
                      <div className="flex justify-between items-center">
                        <div className="flex-1">
                          <h5 className="font-mono font-bold text-steel-900">{item.name}</h5>
                          <p className="text-sm text-steel-600">${item.price.toFixed(2)} each</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="font-mono w-8 text-center">{item.quantity}</span>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="destructive"
                            onClick={() => removeFromCart(item.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      <div className="text-right font-mono font-bold text-steel-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            {/* Total & Payment */}
            <div className="border-t-2 border-steel-400 pt-4">
              <div className="flex justify-between items-center mb-4">
                <span className="font-mono text-lg font-bold text-steel-900">TOTAL:</span>
                <span className="font-mono text-xl font-bold text-steel-900">
                  ${total.toFixed(2)}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-2">
                <Button 
                  className="steel-button"
                  disabled={cart.length === 0}
                  onClick={() => processPayment('card')}
                >
                  <CreditCard className="w-4 h-4 mr-2" />
                  CARD
                </Button>
                <Button 
                  className="steel-button"
                  disabled={cart.length === 0}
                  onClick={() => processPayment('cash')}
                >
                  <DollarSign className="w-4 h-4 mr-2" />
                  CASH
                </Button>
              </div>
            </div>
          </div>
        </IndustrialPanel>
      </div>
    </IndustrialGrid>
  );
}