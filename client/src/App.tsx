import { Route, Switch } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Navigation from "@/components/Navigation";
import ImmersiveDashboard from "@/pages/immersive-dashboard";
import IndustrialServiceGuy from "@/pages/industrial-service-guy";
import UtilityOptimization from "@/pages/utility-optimization";
import CustomerIntelligence from "@/pages/customer-intelligence";
import ApplyFunding from "@/pages/apply-funding";
import POSSystem from "@/pages/pos-system";
import BusinessAnalytics from "@/pages/business-analytics";
import InventoryManagement from "@/pages/inventory-management";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: (failureCount, error: any) => {
        if (error?.status === 404) return false;
        return failureCount < 3;
      },
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <Switch>
          <Route path="/" component={ImmersiveDashboard} />
          <Route path="/dashboard" component={ImmersiveDashboard} />
          <Route path="/service-guy" component={IndustrialServiceGuy} />
          <Route path="/utility-optimization" component={UtilityOptimization} />
          <Route path="/customer-intelligence" component={CustomerIntelligence} />
          <Route path="/funding" component={ApplyFunding} />
          <Route path="/pos" component={POSSystem} />
          <Route path="/analytics" component={BusinessAnalytics} />
          <Route path="/inventory" component={InventoryManagement} />
          <Route>
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-2xl font-bold mb-4">LaundryIQ - Industrial Platform</h1>
                <p className="text-gray-600 mb-4">Enterprise-grade laundromat management</p>
                <div className="space-y-2">
                  <div><a href="/" className="text-blue-600 hover:text-blue-800 underline">Dashboard</a></div>
                  <div><a href="/service-guy" className="text-blue-600 hover:text-blue-800 underline">Service Guy AI</a></div>
                  <div><a href="/utility-optimization" className="text-blue-600 hover:text-blue-800 underline">Utility Optimization</a></div>
                  <div><a href="/customer-intelligence" className="text-blue-600 hover:text-blue-800 underline">Customer Intelligence</a></div>
                </div>
              </div>
            </div>
          </Route>
        </Switch>
      </div>
      <Toaster />
    </QueryClientProvider>
  );
}