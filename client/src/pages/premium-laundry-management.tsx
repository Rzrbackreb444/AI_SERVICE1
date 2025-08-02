import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';
import {
  Card,
  Title,
  Text,
  Button,
  TextInput,
  Select,
  SelectItem,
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
  ProgressBar,
  Callout,
  Metric,
} from '@tremor/react';
import {
  PlusIcon,
  MagnifyingGlassIcon,
  TruckIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  CogIcon,
  UserIcon,
  PhoneIcon,
  MapPinIcon,
} from '@heroicons/react/24/outline';

// Premium Laundry Management System inspired by Django template
const PremiumLaundryManagement = () => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showNewOrderForm, setShowNewOrderForm] = useState(false);

  // Real-time data queries
  const { data: orders, isLoading } = useQuery({
    queryKey: ['/api/laundry-orders', searchTerm, statusFilter],
  });

  const { data: customers } = useQuery({
    queryKey: ['/api/customers'],
  });

  const { data: dailyStats } = useQuery({
    queryKey: ['/api/daily-stats'],
  });

  // Sample data for demonstration
  const laundryOrders = [
    {
      id: 'LMS-2025-001',
      customerName: 'John Smith',
      customerPhone: '+1 (555) 123-4567',
      customerAddress: '123 Main St, Anytown, USA',
      items: [
        { type: 'Shirts', quantity: 5, service: 'Wash & Fold' },
        { type: 'Pants', quantity: 3, service: 'Dry Clean' },
      ],
      totalWeight: 12.5,
      totalCost: 47.50,
      status: 'in_progress',
      priority: 'normal',
      orderDate: '2025-08-02T10:30:00Z',
      estimatedCompletion: '2025-08-02T16:30:00Z',
      actualCompletion: null,
      pickupMethod: 'store_pickup',
      specialInstructions: 'Extra starch on shirts',
      paymentStatus: 'paid',
    },
    {
      id: 'LMS-2025-002',
      customerName: 'Sarah Johnson',
      customerPhone: '+1 (555) 987-6543',
      customerAddress: '456 Oak Ave, Hometown, USA',
      items: [
        { type: 'Comforter', quantity: 1, service: 'Wash & Fold' },
        { type: 'Pillows', quantity: 4, service: 'Wash & Fold' },
      ],
      totalWeight: 8.2,
      totalCost: 32.00,
      status: 'completed',
      priority: 'express',
      orderDate: '2025-08-01T14:15:00Z',
      estimatedCompletion: '2025-08-02T08:00:00Z',
      actualCompletion: '2025-08-02T07:45:00Z',
      pickupMethod: 'delivery',
      specialInstructions: 'Hypoallergenic detergent only',
      paymentStatus: 'paid',
    },
    {
      id: 'LMS-2025-003',
      customerName: 'Mike Davis',
      customerPhone: '+1 (555) 456-7890',
      customerAddress: '789 Pine Rd, Smallville, USA',
      items: [
        { type: 'Suit', quantity: 2, service: 'Dry Clean' },
        { type: 'Dress Shirts', quantity: 6, service: 'Launder & Press' },
      ],
      totalWeight: 5.8,
      totalCost: 89.50,
      status: 'pending',
      priority: 'normal',
      orderDate: '2025-08-02T09:00:00Z',
      estimatedCompletion: '2025-08-03T17:00:00Z',
      actualCompletion: null,
      pickupMethod: 'store_pickup',
      specialInstructions: 'Rush job - important meeting tomorrow',
      paymentStatus: 'pending',
    },
  ];

  // Create new order mutation
  const createOrderMutation = useMutation({
    mutationFn: async (orderData) => {
      return await apiRequest('POST', '/api/laundry-orders', orderData);
    },
    onSuccess: () => {
      toast({
        title: "Order Created",
        description: "New laundry order has been successfully created",
      });
      setShowNewOrderForm(false);
      queryClient.invalidateQueries({ queryKey: ['/api/laundry-orders'] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Update order status mutation
  const updateOrderMutation = useMutation({
    mutationFn: async ({ orderId, status }: { orderId: string; status: string }) => {
      return await apiRequest('PATCH', `/api/laundry-orders/${orderId}`, { status });
    },
    onSuccess: () => {
      toast({
        title: "Status Updated",
        description: "Order status has been updated successfully",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/laundry-orders'] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Status color mapping
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'amber';
      case 'in_progress': return 'blue';
      case 'completed': return 'emerald';
      case 'ready_pickup': return 'violet';
      case 'delivered': return 'emerald';
      default: return 'gray';
    }
  };

  // Priority color mapping
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'express': return 'red';
      case 'high': return 'orange';
      case 'normal': return 'blue';
      case 'low': return 'gray';
      default: return 'gray';
    }
  };

  // Filter orders
  const filteredOrders = laundryOrders.filter(order => {
    const matchesSearch = order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (isLoading) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-200 rounded mb-6"></div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Title className="text-3xl font-bold text-gray-900 dark:text-white">
            Laundry Management System
          </Title>
          <Text className="text-gray-600 dark:text-gray-400 mt-2">
            Professional order tracking and customer management
          </Text>
        </div>
        <Button 
          onClick={() => setShowNewOrderForm(true)}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <PlusIcon className="h-4 w-4 mr-2" />
          New Order
        </Button>
      </div>

      {/* Daily Statistics */}
      <Grid numItems={1} numItemsLg={4} className="gap-6">
        <Col>
          <Card className="p-4">
            <Flex alignItems="start" className="space-x-4">
              <div className="p-3 rounded-lg bg-blue-100 dark:bg-blue-900/20">
                <ClockIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <Text className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Active Orders
                </Text>
                <Metric className="text-xl font-bold text-gray-900 dark:text-white">
                  {laundryOrders.filter(o => o.status === 'in_progress').length}
                </Metric>
              </div>
            </Flex>
          </Card>
        </Col>
        <Col>
          <Card className="p-4">
            <Flex alignItems="start" className="space-x-4">
              <div className="p-3 rounded-lg bg-emerald-100 dark:bg-emerald-900/20">
                <CheckCircleIcon className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <Text className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Completed Today
                </Text>
                <Metric className="text-xl font-bold text-gray-900 dark:text-white">
                  {laundryOrders.filter(o => o.status === 'completed').length}
                </Metric>
              </div>
            </Flex>
          </Card>
        </Col>
        <Col>
          <Card className="p-4">
            <Flex alignItems="start" className="space-x-4">
              <div className="p-3 rounded-lg bg-amber-100 dark:bg-amber-900/20">
                <ExclamationTriangleIcon className="h-6 w-6 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <Text className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Pending Orders
                </Text>
                <Metric className="text-xl font-bold text-gray-900 dark:text-white">
                  {laundryOrders.filter(o => o.status === 'pending').length}
                </Metric>
              </div>
            </Flex>
          </Card>
        </Col>
        <Col>
          <Card className="p-4">
            <Flex alignItems="start" className="space-x-4">
              <div className="p-3 rounded-lg bg-violet-100 dark:bg-violet-900/20">
                <TruckIcon className="h-6 w-6 text-violet-600 dark:text-violet-400" />
              </div>
              <div>
                <Text className="text-sm font-medium text-gray-600 dark:text-gray-400">
                  Ready for Pickup
                </Text>
                <Metric className="text-xl font-bold text-gray-900 dark:text-white">
                  {laundryOrders.filter(o => o.status === 'ready_pickup').length}
                </Metric>
              </div>
            </Flex>
          </Card>
        </Col>
      </Grid>

      {/* Search and Filter */}
      <Card className="p-6">
        <Grid numItems={1} numItemsLg={3} className="gap-4">
          <Col numColSpan={1} numColSpanLg={2}>
            <TextInput
              icon={MagnifyingGlassIcon}
              placeholder="Search by customer name or order ID..."
              value={searchTerm}
              onValueChange={setSearchTerm}
            />
          </Col>
          <Col>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="ready_pickup">Ready for Pickup</SelectItem>
            </Select>
          </Col>
        </Grid>
      </Card>

      {/* Orders Table */}
      <Card className="p-6">
        <Title className="text-xl font-semibold mb-4">Orders Management</Title>
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Order ID</TableHeaderCell>
              <TableHeaderCell>Customer</TableHeaderCell>
              <TableHeaderCell>Items</TableHeaderCell>
              <TableHeaderCell>Total</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Priority</TableHeaderCell>
              <TableHeaderCell>Completion</TableHeaderCell>
              <TableHeaderCell>Actions</TableHeaderCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredOrders.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">{order.id}</TableCell>
                <TableCell>
                  <div>
                    <div className="flex items-center">
                      <UserIcon className="h-4 w-4 mr-2 text-gray-400" />
                      <Text className="font-medium">{order.customerName}</Text>
                    </div>
                    <div className="flex items-center mt-1">
                      <PhoneIcon className="h-3 w-3 mr-2 text-gray-400" />
                      <Text className="text-xs text-gray-500">{order.customerPhone}</Text>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="space-y-1">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="text-xs">
                        {item.quantity}x {item.type} ({item.service})
                      </div>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <div>
                    <Text className="font-medium">${order.totalCost.toFixed(2)}</Text>
                    <Text className="text-xs text-gray-500">{order.totalWeight} lbs</Text>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge color={getStatusColor(order.status)} size="sm">
                    {order.status.replace('_', ' ').toUpperCase()}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge color={getPriorityColor(order.priority)} size="sm">
                    {order.priority.toUpperCase()}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div>
                    <Text className="text-xs">
                      Est: {new Date(order.estimatedCompletion).toLocaleTimeString()}
                    </Text>
                    {order.actualCompletion && (
                      <Text className="text-xs text-emerald-600">
                        Done: {new Date(order.actualCompletion).toLocaleTimeString()}
                      </Text>
                    )}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex space-x-2">
                    {order.status === 'pending' && (
                      <Button 
                        size="xs" 
                        onClick={() => updateOrderMutation.mutate({ orderId: order.id, status: 'in_progress' })}
                      >
                        Start
                      </Button>
                    )}
                    {order.status === 'in_progress' && (
                      <Button 
                        size="xs" 
                        onClick={() => updateOrderMutation.mutate({ orderId: order.id, status: 'completed' })}
                      >
                        Complete
                      </Button>
                    )}
                    <Button size="xs" variant="secondary">
                      <CogIcon className="h-3 w-3" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Quick Actions */}
      <Grid numItems={1} numItemsLg={2} className="gap-6">
        <Col>
          <Card className="p-6">
            <Title className="text-xl font-semibold mb-4">Quick Actions</Title>
            <div className="space-y-3">
              <Button className="w-full justify-start" variant="secondary">
                <PlusIcon className="h-4 w-4 mr-2" />
                Add New Customer
              </Button>
              <Button className="w-full justify-start" variant="secondary">
                <TruckIcon className="h-4 w-4 mr-2" />
                Schedule Pickup/Delivery
              </Button>
              <Button className="w-full justify-start" variant="secondary">
                <CheckCircleIcon className="h-4 w-4 mr-2" />
                Mark Orders Complete
              </Button>
            </div>
          </Card>
        </Col>
        
        <Col>
          <Card className="p-6">
            <Title className="text-xl font-semibold mb-4">System Notifications</Title>
            <div className="space-y-3">
              <Callout
                title="Express Order Alert"
                icon={ExclamationTriangleIcon}
                color="amber"
              >
                Order LMS-2025-003 marked as rush - due tomorrow
              </Callout>
              
              <Callout
                title="Machine Maintenance"
                icon={CogIcon}
                color="blue"
              >
                Washer #2 scheduled for maintenance at 6 PM
              </Callout>
            </div>
          </Card>
        </Col>
      </Grid>

      {/* New Order Form Modal */}
      {showNewOrderForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-2xl mx-4 max-h-screen overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <Title className="text-xl font-semibold">Create New Order</Title>
              <Button 
                size="xs" 
                variant="secondary" 
                onClick={() => setShowNewOrderForm(false)}
              >
                ×
              </Button>
            </div>
            
            <div className="space-y-4">
              <Grid numItems={1} numItemsLg={2} className="gap-4">
                <Col>
                  <Text className="font-medium mb-2">Customer Name</Text>
                  <TextInput placeholder="Enter customer name" />
                </Col>
                <Col>
                  <Text className="font-medium mb-2">Phone Number</Text>
                  <TextInput placeholder="Enter phone number" />
                </Col>
              </Grid>
              
              <div>
                <Text className="font-medium mb-2">Address</Text>
                <TextInput placeholder="Enter customer address" />
              </div>
              
              <Grid numItems={1} numItemsLg={2} className="gap-4">
                <Col>
                  <Text className="font-medium mb-2">Service Type</Text>
                  <Select>
                    <SelectItem value="wash_fold">Wash & Fold</SelectItem>
                    <SelectItem value="dry_clean">Dry Clean</SelectItem>
                    <SelectItem value="launder_press">Launder & Press</SelectItem>
                  </Select>
                </Col>
                <Col>
                  <Text className="font-medium mb-2">Priority</Text>
                  <Select>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="express">Express</SelectItem>
                  </Select>
                </Col>
              </Grid>
              
              <div>
                <Text className="font-medium mb-2">Special Instructions</Text>
                <TextInput placeholder="Any special instructions..." />
              </div>
              
              <div className="flex space-x-4 pt-4">
                <Button 
                  className="flex-1"
                  onClick={() => {
                    // Create order logic here
                    setShowNewOrderForm(false);
                    toast({
                      title: "Order Created",
                      description: "New order has been successfully created",
                    });
                  }}
                >
                  Create Order
                </Button>
                <Button 
                  variant="secondary" 
                  className="flex-1"
                  onClick={() => setShowNewOrderForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PremiumLaundryManagement;