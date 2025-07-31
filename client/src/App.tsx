import { Route, Switch } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Navigation from "@/components/Navigation";
import MainDashboard from "@/pages/main-dashboard";
import IndustrialServiceGuy from "@/pages/industrial-service-guy";
import UtilityOptimization from "@/pages/utility-optimization";
import CustomerIntelligence from "@/pages/customer-intelligence";
import ApplyFunding from "@/pages/apply-funding";
import POSSystem from "@/pages/pos-system";
import BusinessAnalytics from "@/pages/business-analytics";
import InventoryManagement from "@/pages/inventory-management";
import TestRealData from "@/pages/test-real-data";
import EquipmentMonitor from "@/pages/equipment-monitor";
import RevenueOptimization from "@/pages/revenue-optimization";
import AdvancedDashboard from "@/pages/advanced-dashboard";
import AIBusinessTools from "@/pages/ai-business-tools";
import OwnerWalkthrough from "@/pages/owner-walkthrough";
import IndustryAnalysis from "@/pages/industry-analysis";
import EquipmentVendorIntegration from "@/pages/equipment-vendor-integration";
import PremiumDemoDashboard from "@/pages/premium-demo-dashboard";
import LiveDemo from "@/pages/live-demo";
import MeetingNotes from "@/pages/meeting-notes";
import EnterpriseIntelligence from "@/pages/enterprise-intelligence";
import LiveDemoShowstopper from "@/pages/live-demo-showstopper";
import RyanSmithDemo from "@/pages/ryan-smith-demo";
import AdaptiveDemo from "@/pages/adaptive-demo";
import CommandConsole from "@/pages/command-console";
import DexterOptimizationSuite from "@/pages/dexter-optimization-suite";
import EquipmentIntelligenceCenter from "@/pages/equipment-intelligence-center";
import UnifiedEquipmentDashboard from "@/pages/unified-equipment-dashboard";
import ServiceGuyAI from "@/pages/service-guy-ai";
import ServiceGuyAIPremium from "@/pages/service-guy-ai-premium";
import LaundomatFinancialGroup from "@/pages/laundromat-financial-group";
import PlatformMasteryCenter from "@/pages/platform-mastery-center";
import StrokeRecoveryAI from "@/pages/stroke-recovery-ai";
import StrokeRecoverySignup from "@/pages/stroke-recovery-signup";
import ContentEmpireDashboard from "@/pages/content-empire-dashboard";
import BusinessEmpire from "@/pages/business-empire";
import DogBreedingAI from "@/pages/dog-breeding-ai";
import CrisisNavigator from "@/pages/crisis-navigator";
import UnifiedHomepage from "@/pages/unified-homepage";
import AlphAIOmegAIPublishing from "@/pages/kreaitorverse-marketplace";
import LaundryGuys from "@/pages/laundry-guys";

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
  // Device detection for responsive experience
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
  
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <Switch>
          <Route path="/" component={UnifiedHomepage} />
          <Route path="/kreaitorverse" component={AlphAIOmegAIPublishing} />
          <Route path="/dashboard" component={MainDashboard} />
          <Route path="/service-guy" component={IndustrialServiceGuy} />
          <Route path="/utility-optimization" component={UtilityOptimization} />
          <Route path="/customer-intelligence" component={CustomerIntelligence} />
          <Route path="/funding" component={ApplyFunding} />
          <Route path="/pos" component={POSSystem} />
          <Route path="/analytics" component={BusinessAnalytics} />
          <Route path="/inventory" component={InventoryManagement} />
          <Route path="/test" component={TestRealData} />
          <Route path="/equipment" component={EquipmentMonitor} />
          <Route path="/revenue-optimization" component={RevenueOptimization} />
          <Route path="/advanced-dashboard" component={AdvancedDashboard} />
          <Route path="/ai-business-tools" component={AIBusinessTools} />
          <Route path="/owner-walkthrough" component={OwnerWalkthrough} />
          <Route path="/industry-analysis" component={IndustryAnalysis} />
          <Route path="/equipment-vendor-integration" component={EquipmentVendorIntegration} />
          <Route path="/premium-demo" component={PremiumDemoDashboard} />
          <Route path="/live-demo" component={LiveDemo} />
          <Route path="/meeting-notes" component={MeetingNotes} />
          <Route path="/enterprise-intelligence" component={EnterpriseIntelligence} />
          <Route path="/demo-showstopper" component={LiveDemoShowstopper} />
          <Route path="/ryan-smith-demo" component={RyanSmithDemo} />
          <Route path="/adaptive-demo" component={AdaptiveDemo} />
          <Route path="/command-console" component={CommandConsole} />
          <Route path="/dexter-optimization-suite" component={DexterOptimizationSuite} />
          <Route path="/equipment-intelligence-center" component={EquipmentIntelligenceCenter} />
          <Route path="/unified-equipment-dashboard" component={UnifiedEquipmentDashboard} />
          <Route path="/service-guy-ai" component={ServiceGuyAI} />
          <Route path="/service-guy-ai-premium" component={ServiceGuyAIPremium} />
          <Route path="/enterprise-demo" component={() => import('./pages/enterprise-demo').then(module => module.default)} />
          <Route path="/laundromat-financial-group" component={LaundomatFinancialGroup} />
          <Route path="/platform-mastery-center" component={PlatformMasteryCenter} />
          <Route path="/stroke-recovery-ai" component={StrokeRecoveryAI} />
          <Route path="/stroke-recovery-signup" component={StrokeRecoverySignup} />
          <Route path="/content-empire" component={ContentEmpireDashboard} />
          <Route path="/business-empire" component={BusinessEmpire} />
          <Route path="/dog-breeding-ai" component={DogBreedingAI} />
          <Route path="/crisis-navigator" component={CrisisNavigator} />
          <Route path="/laundry-guys" component={LaundryGuys} />
          <Route path="/laundryiq" component={MainDashboard} />
          <Route path="/main-dashboard" component={MainDashboard} />
          <Route>
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-2xl font-bold mb-4">LaundryIQ - Industrial Platform</h1>
                <p className="text-gray-600 mb-4">Enterprise-grade laundromat management</p>
                <div className="space-y-2">
                  <div><a href="/dashboard" className="text-blue-600 hover:text-blue-800 underline">Main Dashboard</a></div>
                  <div><a href="/service-guy" className="text-blue-600 hover:text-blue-800 underline">Service Guy AI</a></div>
                  <div><a href="/utility-optimization" className="text-blue-600 hover:text-blue-800 underline">Utility Optimization</a></div>
                  <div><a href="/customer-intelligence" className="text-blue-600 hover:text-blue-800 underline">Customer Intelligence</a></div>
                  <div><a href="/pos" className="text-blue-600 hover:text-blue-800 underline">POS System</a></div>
                  <div><a href="/inventory" className="text-blue-600 hover:text-blue-800 underline">Inventory Management</a></div>
                  <div><a href="/analytics" className="text-blue-600 hover:text-blue-800 underline">Business Analytics</a></div>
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