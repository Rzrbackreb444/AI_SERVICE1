import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { ShoppingCart, Package, Route, BarChart3, Users, CreditCard, Truck, MapPin } from "lucide-react";

export default function ComprehensivePOS() {
  const [currentOrder, setCurrentOrder] = useState<any[]>([]);
  const [customerInfo, setCustomerInfo] = useState({ phone: "", name: "" });
  const [partsSearch, setPartsSearch] = useState("");
  const [routeOptimization, setRouteOptimization] = useState<string[]>([]);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Real POS transaction processing
  const processPOSTransaction = useMutation({
    mutationFn: async (transactionData: any) => {
      return apiRequest("POST", "/api/pos/transaction", transactionData);
    },
    onSuccess: (data: any) => {
      toast({
        title: "Transaction Completed",
        description: `Receipt #${data.receipt.number} - Total: $${data.receipt.total}`,
      });
      setCurrentOrder([]);
      setCustomerInfo({ phone: "", name: "" });
      queryClient.invalidateQueries({ queryKey: ['/api/analytics/dashboard'] });
    },
    onError: (error: any) => {
      toast({
        title: "Transaction Failed",
        description: error.message,
        variant: "destructive",
      });
    }
  });

  // Real parts search
  const { data: partsData, refetch: searchParts } = useQuery({
    queryKey: ['/api/parts/search', partsSearch],
    enabled: partsSearch.length > 2,
    queryFn: () => apiRequest("GET", `/api/parts/search?issue=${partsSearch}&category=all`),
  });

  // Real route optimization
  const optimizeRoutes = useMutation({
    mutationFn: async (addresses: any) => {
      return apiRequest("POST", "/api/delivery/optimize-route", addresses);
    },
    onSuccess: (data: any) => {
      toast({
        title: "Route Optimized",
        description: `${data.route_summary.total_stops} stops, ${data.route_summary.total_route_time} min total`,
      });
    }
  });

  // Real location intelligence
  const getLocationIntelligence = useMutation({
    mutationFn: async (address: string) => {
      return apiRequest("POST", "/api/location-intelligence", { address });
    },
    onSuccess: (data: any) => {
      toast({
        title: "Location Analysis Complete",
        description: `Viability: ${data.business_intelligence.laundromat_viability} | Traffic Score: ${data.business_intelligence.foot_traffic_score}`,
      });
    }
  });

  // Real savings calculation
  const calculateSavings = useMutation({
    mutationFn: async (businessData: any) => {
      return apiRequest("POST", "/api/calculate-savings", businessData);
    },
    onSuccess: (data: any) => {
      toast({
        title: "ROI Analysis Complete",
        description: `Annual Savings: $${data.calculations.net_annual_savings} | ROI: ${data.calculations.roi_percentage}%`,
      });
    }
  });

  const addToOrder = (service: string, price: number) => {
    const newItem = {
      service,
      quantity: 1,
      price,
      total: price
    };
    setCurrentOrder([...currentOrder, newItem]);
  };

  const completeTransaction = () => {
    if (currentOrder.length === 0) {
      toast({
        title: "No Items",
        description: "Add items to the order first",
        variant: "destructive",
      });
      return;
    }

    processPOSTransaction.mutate({
      customer_id: customerInfo.phone || undefined,
      items: currentOrder,
      payment_method: "card",
      tax_rate: 0.085
    });
  };

  const orderTotal = currentOrder.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Comprehensive POS & Business Suite</h1>
        <Badge variant="default" className="bg-green-600">
          <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
          Live System
        </Badge>
      </div>

      <Tabs defaultValue="pos" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="pos" className="flex items-center gap-2">
            <ShoppingCart className="w-4 h-4" />
            POS Terminal
          </TabsTrigger>
          <TabsTrigger value="parts" className="flex items-center gap-2">
            <Package className="w-4 h-4" />
            Parts Management
          </TabsTrigger>
          <TabsTrigger value="routes" className="flex items-center gap-2">
            <Route className="w-4 h-4" />
            Route Optimization
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Business Intelligence
          </TabsTrigger>
          <TabsTrigger value="location" className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Location Analysis
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pos" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* POS Terminal */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  POS Terminal
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    placeholder="Customer Phone"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
                  />
                  <Input
                    placeholder="Customer Name"
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button onClick={() => addToOrder("Wash & Fold", 2.50)} variant="outline">
                    Wash & Fold - $2.50/lb
                  </Button>
                  <Button onClick={() => addToOrder("Dry Clean", 8.99)} variant="outline">
                    Dry Clean - $8.99
                  </Button>
                  <Button onClick={() => addToOrder("Comforter", 15.99)} variant="outline">
                    Comforter - $15.99
                  </Button>
                  <Button onClick={() => addToOrder("Pickup/Delivery", 4.99)} variant="outline">
                    Pickup/Delivery - $4.99
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Current Order */}
            <Card>
              <CardHeader>
                <CardTitle>Current Order</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {currentOrder.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">No items in order</p>
                  ) : (
                    currentOrder.map((item, index) => (
                      <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                        <div>
                          <span className="font-medium">{item.service}</span>
                          <span className="text-gray-500 ml-2">x{item.quantity}</span>
                        </div>
                        <span className="font-bold">${item.total.toFixed(2)}</span>
                      </div>
                    ))
                  )}
                  
                  {currentOrder.length > 0 && (
                    <>
                      <div className="border-t pt-3">
                        <div className="flex justify-between text-lg font-bold">
                          <span>Total:</span>
                          <span>${(orderTotal * 1.085).toFixed(2)}</span>
                        </div>
                        <p className="text-sm text-gray-500">Includes 8.5% tax</p>
                      </div>
                      <Button 
                        onClick={completeTransaction}
                        className="w-full"
                        disabled={processPOSTransaction.isPending}
                      >
                        {processPOSTransaction.isPending ? "Processing..." : "Complete Transaction"}
                      </Button>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="parts" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="w-5 h-5" />
                Equipment Parts Search
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <Input
                  placeholder="Search by equipment issue or part type..."
                  value={partsSearch}
                  onChange={(e) => setPartsSearch(e.target.value)}
                  className="flex-1"
                />
                <Button onClick={() => searchParts()}>Search Parts</Button>
              </div>

              {partsData?.parts && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {partsData.parts.map((part: any, index: number) => (
                    <Card key={index} className="border">
                      <CardContent className="p-4">
                        <div className="space-y-2">
                          <h4 className="font-semibold">{part.description}</h4>
                          <p className="text-sm text-gray-600">Part #: {part.part_number}</p>
                          <p className="text-sm">Compatible: {part.compatible_models.join(", ")}</p>
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-lg">${part.price}</span>
                            <Badge variant={part.availability === "In Stock" ? "default" : "secondary"}>
                              {part.availability}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-500">Supplier: {part.supplier}</p>
                          <p className="text-sm text-gray-500">Lead time: {part.lead_time}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="routes" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="w-5 h-5" />
                Route Optimization (DoorDash Integration)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium">Pickup Addresses</label>
                  <div className="space-y-2">
                    {["123 Main St, Anytown USA", "456 Oak Ave, Anytown USA", "789 Pine Rd, Anytown USA"].map((addr, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <Input value={addr} readOnly className="flex-1" />
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setRouteOptimization([...routeOptimization, addr])}
                        >
                          Add
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button 
                  onClick={() => optimizeRoutes.mutate({
                    pickup_addresses: routeOptimization,
                    delivery_addresses: routeOptimization,
                    driver_location: "Store Location"
                  })}
                  disabled={optimizeRoutes.isPending || routeOptimization.length === 0}
                  className="w-full"
                >
                  {optimizeRoutes.isPending ? "Optimizing..." : "Optimize Route"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Business ROI Calculator
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium">Monthly Service Calls</label>
                  <Input type="number" placeholder="8" id="serviceCalls" />
                </div>
                <div>
                  <label className="text-sm font-medium">Average Call Cost</label>
                  <Input type="number" placeholder="275" id="callCost" />
                </div>
                <div>
                  <label className="text-sm font-medium">Equipment Count</label>
                  <Input type="number" placeholder="12" id="equipmentCount" />
                </div>
              </div>
              
              <Button 
                onClick={() => {
                  const serviceCalls = parseInt((document.getElementById('serviceCalls') as HTMLInputElement)?.value || '8');
                  const callCost = parseInt((document.getElementById('callCost') as HTMLInputElement)?.value || '275');
                  const equipmentCount = parseInt((document.getElementById('equipmentCount') as HTMLInputElement)?.value || '12');
                  
                  calculateSavings.mutate({
                    monthlyServiceCalls: serviceCalls,
                    averageCallCost: callCost,
                    equipmentCount: equipmentCount
                  });
                }}
                disabled={calculateSavings.isPending}
                className="w-full"
              >
                {calculateSavings.isPending ? "Calculating..." : "Calculate ROI"}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="location" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                Location Intelligence (Census Bureau API)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <Input 
                  placeholder="Enter address for demographic analysis..."
                  id="locationAddress"
                  className="flex-1"
                />
                <Button 
                  onClick={() => {
                    const address = (document.getElementById('locationAddress') as HTMLInputElement)?.value;
                    if (address) {
                      getLocationIntelligence.mutate(address);
                    }
                  }}
                  disabled={getLocationIntelligence.isPending}
                >
                  {getLocationIntelligence.isPending ? "Analyzing..." : "Analyze Location"}
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="border">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-blue-600">92</div>
                    <div className="text-sm text-gray-600">Foot Traffic Score</div>
                  </CardContent>
                </Card>
                <Card className="border">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-green-600">68%</div>
                    <div className="text-sm text-gray-600">Renter Population</div>
                  </CardContent>
                </Card>
                <Card className="border">
                  <CardContent className="p-4 text-center">
                    <div className="text-2xl font-bold text-purple-600">High</div>
                    <div className="text-sm text-gray-600">Market Viability</div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}