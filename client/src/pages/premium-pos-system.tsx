import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import {
  Card,
  Title,
  Text,
  Button,
  NumberInput,
  Grid,
  Col,
  Flex,
  Badge,
  Table,
  TableHead,
  TableRow,
  TableHeaderCell,
  TableBody,
  TableCell,
  Metric,
  AreaChart,
} from '@tremor/react';
import {
  ShoppingCartIcon,
  CreditCardIcon,
  BanknotesIcon,
  ReceiptPercentIcon,
  CalendarDaysIcon,
  UserGroupIcon,
  Cog6ToothIcon,
  PrinterIcon,
} from '@heroicons/react/24/outline';

// Premium POS System inspired by NexoPOS architecture
const PremiumPOSSystem = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [cart, setCart] = useState<any[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [currentOrder, setCurrentOrder] = useState<any>(null);

  // Real-time data queries
  const { data: services } = useQuery({
    queryKey: ['/api/laundry-services'],
  });

  const { data: customers } = useQuery({
    queryKey: ['/api/customers'],
  });

  const { data: todaysSales } = useQuery({
    queryKey: ['/api/sales/today'],
  });

  // Laundry services data
  const laundryServices = [
    {
      id: 1,
      name: 'Wash & Fold - Regular',
      price: 1.25,
      unit: 'per lb',
      category: 'Wash & Fold',
      estimatedTime: 120,
    },
    {
      id: 2,
      name: 'Wash & Fold - Express',
      price: 1.75,
      unit: 'per lb',
      category: 'Express Service',
      estimatedTime: 60,
    },
    {
      id: 3,
      name: 'Dry Cleaning - Shirt',
      price: 3.50,
      unit: 'each',
      category: 'Dry Cleaning',
      estimatedTime: 180,
    },
    {
      id: 4,
      name: 'Dry Cleaning - Suit',
      price: 12.00,
      unit: 'each',
      category: 'Dry Cleaning',
      estimatedTime: 240,
    },
    {
      id: 5,
      name: 'Comforter - Queen',
      price: 18.00,
      unit: 'each',
      category: 'Specialty Items',
      estimatedTime: 180,
    },
    {
      id: 6,
      name: 'Pickup & Delivery',
      price: 5.00,
      unit: 'service',
      category: 'Additional Services',
      estimatedTime: 0,
    },
  ];

  // Payment processing mutation
  const processPaymentMutation = useMutation({
    mutationFn: async (orderData) => {
      return await apiRequest('POST', '/api/process-payment', orderData);
    },
    onSuccess: () => {
      toast({
        title: "Payment Processed",
        description: "Order completed successfully",
      });
      setCart([]);
      setCurrentOrder(null);
      queryClient.invalidateQueries({ queryKey: ['/api/sales/today'] });
    },
    onError: (error) => {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Add item to cart
  const addToCart = (service: any, quantity = 1) => {
    const existingItem = cart.find(item => item.id === service.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === service.id 
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCart([...cart, { ...service, quantity }]);
    }
  };

  // Remove item from cart
  const removeFromCart = (serviceId: any) => {
    setCart(cart.filter(item => item.id !== serviceId));
  };

  // Update quantity
  const updateQuantity = (serviceId: any, newQuantity: any) => {
    if (newQuantity <= 0) {
      removeFromCart(serviceId);
      return;
    }
    setCart(cart.map(item => 
      item.id === serviceId 
        ? { ...item, quantity: newQuantity }
        : item
    ));
  };

  // Calculate totals
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08; // 8% tax
  const total = subtotal + tax;

  // Process order
  const processOrder = () => {
    if (cart.length === 0) {
      toast({
        title: "Empty Cart",
        description: "Add items to cart before processing",
        variant: "destructive",
      });
      return;
    }

    const orderData = {
      items: cart,
      customer: selectedCustomer,
      subtotal,
      tax,
      total,
      paymentMethod,
      timestamp: new Date().toISOString(),
    };

    processPaymentMutation.mutate(orderData);
  };

  // Print receipt
  const printReceipt = () => {
    // Implement receipt printing logic
    window.print();
  };

  return (
    <div className="p-6 max-w-7xl mx-auto bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <Title className="text-3xl font-bold text-gray-900 dark:text-white">
            Premium POS System
          </Title>
          <Text className="text-gray-600 dark:text-gray-400 mt-2">
            Professional laundromat point of sale
          </Text>
        </div>
        <div className="flex space-x-4">
          <Button size="sm" variant="secondary" onClick={printReceipt}>
            <PrinterIcon className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button size="sm" variant="secondary">
            <Cog6ToothIcon className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Today's Sales Summary */}
      <Grid numItems={1} numItemsLg={4} className="gap-6 mb-6">
        <Col>
          <Card className="p-4">
            <Flex alignItems="start" className="space-x-4">
              <div className="p-3 rounded-lg bg-emerald-100 dark:bg-emerald-900/20">
                <BanknotesIcon className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <Text className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Today's Sales
                </Text>
                <Metric className="text-xl font-bold text-gray-900 dark:text-white">
                  $2,847
                </Metric>
              </div>
            </Flex>
          </Card>
        </Col>
        <Col>
          <Card className="p-4">
            <Flex alignItems="start" className="space-x-4">
              <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/20">
                <ReceiptPercentIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <Text className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Orders Today
                </Text>
                <Metric className="text-xl font-bold text-gray-900 dark:text-white">
                  47
                </Metric>
              </div>
            </Flex>
          </Card>
        </Col>
        <Col>
          <Card className="p-4">
            <Flex alignItems="start" className="space-x-4">
              <div className="p-3 rounded-lg bg-violet-100 dark:bg-violet-900/20">
                <UserGroupIcon className="h-6 w-6 text-violet-600 dark:text-violet-400" />
              </div>
              <div>
                <Text className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Customers
                </Text>
                <Metric className="text-xl font-bold text-gray-900 dark:text-white">
                  34
                </Metric>
              </div>
            </Flex>
          </Card>
        </Col>
        <Col>
          <Card className="p-4">
            <Flex alignItems="start" className="space-x-4">
              <div className="p-3 rounded-lg bg-amber-100 dark:bg-amber-900/20">
                <CalendarDaysIcon className="h-6 w-6 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <Text className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Avg Order
                </Text>
                <Metric className="text-xl font-bold text-gray-900 dark:text-white">
                  $60.57
                </Metric>
              </div>
            </Flex>
          </Card>
        </Col>
      </Grid>

      {/* Main POS Interface */}
      <Grid numItems={1} numItemsLg={3} className="gap-6">
        {/* Services Menu */}
        <Col numColSpan={1} numColSpanLg={2}>
          <Card className="p-6">
            <Title className="text-xl font-semibold mb-4">Services Menu</Title>
            <Grid numItems={1} numItemsSm={2} numItemsLg={3} className="gap-4">
              {laundryServices.map((service) => (
                <Col key={service.id}>
                  <Card 
                    className="p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    onClick={() => addToCart(service)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Text className="font-medium text-gray-900 dark:text-white">
                        {service.name}
                      </Text>
                      <Badge color="blue" size="sm">
                        {service.category}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <Text className="text-lg font-bold text-emerald-600 dark:text-emerald-400">
                        ${service.price.toFixed(2)}
                      </Text>
                      <Text className="text-sm text-gray-500">
                        {service.unit}
                      </Text>
                    </div>
                    {service.estimatedTime > 0 && (
                      <Text className="text-xs text-gray-400 mt-1">
                        Est. {service.estimatedTime} min
                      </Text>
                    )}
                  </Card>
                </Col>
              ))}
            </Grid>
          </Card>
        </Col>

        {/* Cart & Checkout */}
        <Col>
          <Card className="p-6">
            <Title className="text-xl font-semibold mb-4">Current Order</Title>
            
            {/* Cart Items */}
            <div className="space-y-3 mb-6 max-h-96 overflow-y-auto">
              {cart.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <ShoppingCartIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <Text>Cart is empty</Text>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex-1">
                      <Text className="font-medium text-sm">{item.name}</Text>
                      <Text className="text-xs text-gray-500">${item.price.toFixed(2)} {item.unit}</Text>
                    </div>
                    <div className="flex items-center space-x-2">
                      <NumberInput
                        value={item.quantity}
                        onValueChange={(value) => updateQuantity(item.id, value)}
                        min={0}
                        className="w-16"
                        size="sm"
                      />
                      <Button
                        size="xs"
                        variant="secondary"
                        onClick={() => removeFromCart(item.id)}
                      >
                        ×
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Order Summary */}
            {cart.length > 0 && (
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <Text>Subtotal:</Text>
                  <Text>${subtotal.toFixed(2)}</Text>
                </div>
                <div className="flex justify-between">
                  <Text>Tax (8%):</Text>
                  <Text>${tax.toFixed(2)}</Text>
                </div>
                <div className="flex justify-between font-bold text-lg">
                  <Text>Total:</Text>
                  <Text>${total.toFixed(2)}</Text>
                </div>

                {/* Payment Method */}
                <div className="pt-4">
                  <Text className="font-medium mb-2">Payment Method:</Text>
                  <select 
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full p-2 border rounded-lg bg-white dark:bg-gray-800"
                  >
                    <option value="cash">Cash</option>
                    <option value="card">Credit/Debit Card</option>
                    <option value="mobile">Mobile Payment</option>
                  </select>
                </div>

                {/* Process Order Button */}
                <Button 
                  className="w-full mt-4"
                  onClick={processOrder}
                  disabled={processPaymentMutation.isPending}
                >
                  <CreditCardIcon className="h-4 w-4 mr-2" />
                  {processPaymentMutation.isPending ? 'Processing...' : 'Process Payment'}
                </Button>
              </div>
            )}
          </Card>
        </Col>
      </Grid>

      {/* Recent Orders */}
      <Card className="p-6 mt-6">
        <Title className="text-xl font-semibold mb-4">Recent Orders</Title>
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Order ID</TableHeaderCell>
              <TableHeaderCell>Customer</TableHeaderCell>
              <TableHeaderCell>Items</TableHeaderCell>
              <TableHeaderCell>Total</TableHeaderCell>
              <TableHeaderCell>Payment</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {[
              { id: '#2025-001', customer: 'John Smith', items: 3, total: 45.50, payment: 'Card', status: 'Completed' },
              { id: '#2025-002', customer: 'Sarah Johnson', items: 1, total: 18.00, payment: 'Cash', status: 'Processing' },
              { id: '#2025-003', customer: 'Mike Davis', items: 5, total: 73.25, payment: 'Mobile', status: 'Completed' },
            ].map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell>
                <TableCell>{order.items} items</TableCell>
                <TableCell>${order.total.toFixed(2)}</TableCell>
                <TableCell>{order.payment}</TableCell>
                <TableCell>
                  <Badge 
                    color={order.status === 'Completed' ? 'emerald' : 'blue'}
                    size="sm"
                  >
                    {order.status}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
};

export default PremiumPOSSystem;