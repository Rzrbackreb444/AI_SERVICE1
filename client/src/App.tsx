import { Route, Switch } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import Navigation from "@/components/Navigation";
import CleanDemo from "@/pages/clean-demo";
import CoreDemo from "@/pages/core-demo";
import LegendaryDemo from "@/pages/legendary-demo";
import EnterpriseDemo from "@/pages/enterprise-demo";
import ApplyFunding from "@/pages/apply-funding";
import AutomatedFundingPortal from "@/pages/automated-funding-portal";
import LaundromatFinancialGroup from "@/pages/laundromat-financial-group";
import StartupFunding from "@/pages/startup-funding";
import TlfgPricing from "@/pages/tlfg-pricing";
import PosSystem from "@/pages/pos-system";
import CustomerManagement from "@/pages/customer-management";
import AnalyticsDashboard from "@/pages/analytics-dashboard";
import EquipmentMonitor from "@/pages/equipment-monitor";
import BusinessDashboard from "@/pages/business-dashboard";
import AtmDepotPartner from "@/pages/atm-depot-partner";
import AadvantagePartner from "@/pages/aadvantage-partner";
import RealPosTerminal from "@/pages/real-pos-terminal";
import ComprehensiveLaundrySuite from "@/pages/comprehensive-laundry-suite";
import ComprehensiveSuite from "@/pages/comprehensive-suite";
import EnterprisePricing from "@/pages/enterprise-pricing";
import DataIntegrationCenter from "@/pages/data-integration-center";
import RealIntegrationsStatus from "@/pages/real-integrations-status";
import UserDataInput from "@/pages/user-data-input";
import CompleteLaundrySuite from "@/pages/complete-laundry-suite";
import ComprehensivePOS from "@/pages/comprehensive-pos";
import RyanSmithDemo from "@/pages/ai-tech-demo";
import ComprehensiveDashboard from "@/pages/comprehensive-dashboard";
import ServiceGuyAI from "@/pages/service-guy-ai";
import PremiumServiceGuyAI from "@/pages/premium-service-guy-ai";
import PremiumAnalytics from "@/pages/premium-analytics";
import PremiumPOS from "@/pages/premium-pos";
import ImmersiveWDFPUD from "@/pages/immersive-wdf-pud";
import EnterpriseIntelligencePlatform from "@/pages/enterprise-intelligence-platform";
import ImmersiveEquipmentMonitor from "@/pages/immersive-equipment-monitor";
import POSSystem from "@/pages/pos-system";
import PremiumAnalyticsDashboard from "@/pages/premium-analytics-dashboard";
import PremiumPOSSystem from "@/pages/premium-pos-system";
import PremiumLaundryManagement from "@/pages/premium-laundry-management";
import ServiceTechDemo from "@/pages/servicetech-demo";
import AAdvantageDemo from "@/pages/aadvantage-demo";
import HandyGuyDemo from "@/pages/handyguy-demo";
import Pricing from "@/pages/pricing";
import DatingApp from "@/pages/dating-app-simplified";
import About from "@/pages/about";
import Landing from "@/pages/landing";
import Success from "@/pages/success";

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
      <div className="min-h-screen bg-slate-900">
        <div className="container mx-auto px-6 py-6">
          <Navigation />
        </div>
        <Switch>
          <Route path="/" component={DatingApp} />
          <Route path="/servicetech-demo" component={ServiceTechDemo} />
          <Route path="/potential-partnership" component={AAdvantageDemo} />
          <Route path="/handyguy-demo" component={HandyGuyDemo} />
          <Route path="/pricing" component={Pricing} />
          <Route path="/success" component={Success} />
          <Route path="/legendary-demo" component={LegendaryDemo} />
          <Route path="/core-demo" component={CoreDemo} />
          <Route path="/legacy" component={CleanDemo} />
          <Route path="/clean-demo" component={CleanDemo} />
          <Route path="/service-guy-ai" component={ServiceGuyAI} />
          <Route path="/enterprise-demo" component={EnterpriseDemo} />
          <Route path="/apply-funding" component={ApplyFunding} />
          <Route path="/automated-funding-portal" component={AutomatedFundingPortal} />
          <Route path="/laundromat-financial-group" component={LaundromatFinancialGroup} />
          <Route path="/startup-funding" component={StartupFunding} />
          <Route path="/tlfg-pricing" component={TlfgPricing} />
          <Route path="/pos-system" component={PosSystem} />
          <Route path="/customer-management" component={CustomerManagement} />
          <Route path="/analytics-dashboard" component={AnalyticsDashboard} />
          <Route path="/equipment-monitor" component={EquipmentMonitor} />
          <Route path="/business-dashboard" component={BusinessDashboard} />
          <Route path="/atm-depot-partner" component={AtmDepotPartner} />
          <Route path="/aadvantage-partner" component={AadvantagePartner} />
          <Route path="/real-pos-terminal" component={RealPosTerminal} />
          <Route path="/comprehensive-suite" component={ComprehensiveLaundrySuite} />
          <Route path="/comprehensive" component={ComprehensiveSuite} />
          <Route path="/enterprise-pricing" component={EnterprisePricing} />
          <Route path="/data-integration" component={DataIntegrationCenter} />
          <Route path="/real-integrations" component={RealIntegrationsStatus} />
          <Route path="/user-data-input" component={UserDataInput} />
          <Route path="/complete-suite" component={CompleteLaundrySuite} />
          <Route path="/comprehensive-dashboard" component={ComprehensiveDashboard} />
          <Route path="/premium-service-guy-ai" component={PremiumServiceGuyAI} />
          <Route path="/premium-analytics" component={PremiumAnalytics} />
          <Route path="/premium-pos" component={PremiumPOS} />
          <Route path="/immersive-wdf-pud" component={ImmersiveWDFPUD} />
          <Route path="/enterprise-intelligence" component={EnterpriseIntelligencePlatform} />
          <Route path="/immersive-equipment" component={ImmersiveEquipmentMonitor} />
          <Route path="/ryan-smith-demo" component={RyanSmithDemo} />
          <Route path="/ai-tech-demo" component={RyanSmithDemo} />
          <Route path="/comprehensive-pos" component={ComprehensivePOS} />
          <Route path="/pos-system" component={POSSystem} />
          <Route path="/premium-analytics-dashboard" component={PremiumAnalyticsDashboard} />
          <Route path="/premium-pos-system" component={PremiumPOSSystem} />
          <Route path="/premium-laundry-management" component={PremiumLaundryManagement} />
          <Route path="/servicetech-demo" component={ServiceTechDemo} />
          <Route path="/dating" component={DatingApp} />
          <Route path="/meetanamerican" component={DatingApp} />
          <Route path="/about" component={About} />
          <Route>
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-4xl font-bold mb-4 text-white">Welcome to MeetAnAmerican</h1>
                <p className="text-white/80 mb-8 text-xl">Connect with verified Americans worldwide</p>
                <div className="space-y-4">
                  <div><a href="/meetanamerican" className="text-pink-400 hover:text-pink-300 underline font-black text-3xl">💕 START DATING NOW</a></div>
                  <div><a href="/pricing" className="text-yellow-400 hover:text-yellow-300 underline text-lg">⭐ View Premium Plans</a></div>
                  <div><a href="/complete-suite" className="text-cyan-400 hover:text-cyan-300 underline font-bold">COMPLETE LAUNDRY BUSINESS SUITE</a></div>
                  <div><a href="/premium-service-guy-ai" className="text-blue-400 hover:text-blue-300 underline font-bold">🤖 PREMIUM SERVICE GUY AI</a></div>
                  <div><a href="/premium-analytics-dashboard" className="text-green-400 hover:text-green-300 underline font-bold">📊 PREMIUM ANALYTICS DASHBOARD</a></div>
                  <div><a href="/premium-pos-system" className="text-purple-400 hover:text-purple-300 underline font-bold">💳 PREMIUM POS SYSTEM</a></div>
                  <div><a href="/premium-laundry-management" className="text-amber-400 hover:text-amber-300 underline font-bold">🧺 PREMIUM LAUNDRY MANAGEMENT</a></div>
                  <div><a href="/immersive-wdf-pud" className="text-orange-400 hover:text-orange-300 underline font-bold">🚚 IMMERSIVE WDF/PUD</a></div>
                  <div><a href="/service-guy-ai" className="text-cyan-400 hover:text-cyan-300 underline">Service Guy AI</a></div>
                  <div><a href="/user-data-input" className="text-cyan-400 hover:text-cyan-300 underline">Real Data Input</a></div>
                  <div><a href="/data-integration" className="text-cyan-400 hover:text-cyan-300 underline">Integration Center</a></div>
                  <div><a href="/real-integrations" className="text-cyan-400 hover:text-cyan-300 underline">API Status</a></div>
                  <div><a href="/apply-funding" className="text-cyan-400 hover:text-cyan-300 underline">Apply for Funding</a></div>
                  <div><a href="/laundromat-financial-group" className="text-cyan-400 hover:text-cyan-300 underline">Financial Group</a></div>
                  <div><a href="/pos-system" className="text-cyan-400 hover:text-cyan-300 underline">POS System</a></div>
                  <div><a href="/customer-management" className="text-cyan-400 hover:text-cyan-300 underline">Customer Management</a></div>
                  <div><a href="/analytics-dashboard" className="text-cyan-400 hover:text-cyan-300 underline">Analytics Dashboard</a></div>
                  <div><a href="/equipment-monitor" className="text-cyan-400 hover:text-cyan-300 underline">Equipment Monitor</a></div>
                  <div><a href="/business-dashboard" className="text-cyan-400 hover:text-cyan-300 underline">Business Dashboard</a></div>
                  <div><a href="/atm-depot-partner" className="text-cyan-400 hover:text-cyan-300 underline">ATM Depot Partnership</a></div>
                  <div><a href="/aadvantage-partner" className="text-cyan-400 hover:text-cyan-300 underline">AAdvantage Partnership</a></div>
                  <div><a href="/ryan-smith-demo" className="text-green-400 hover:text-green-300 underline font-black text-xl">🎯 RYAN SMITH EXCLUSIVE DEMO</a></div>
                  <div><a href="/real-pos-terminal" className="text-cyan-400 hover:text-cyan-300 underline">REAL POS Terminal</a></div>
                  <div><a href="/comprehensive-suite" className="text-cyan-400 hover:text-cyan-300 underline">COMPREHENSIVE SUITE</a></div>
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