import { Route, Switch } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import CleanDemo from "@/pages/clean-demo";
import CoreDemo from "@/pages/core-demo";
import LegendaryDemo from "@/pages/legendary-demo";
import ServiceGuyAI from "@/pages/service-guy-ai";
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
import EnterpriseServiceGuyAI from "@/pages/enterprise-service-guy-ai";
import AAdvantageEnterpriseDemo from "@/pages/aadvantage-enterprise-demo";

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
        <Switch>
          <Route path="/" component={LegendaryDemo} />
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
          <Route path="/enterprise-service-guy-ai" component={EnterpriseServiceGuyAI} />
          <Route path="/aadvantage-enterprise-demo" component={AAdvantageEnterpriseDemo} />
          <Route>
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-2xl font-bold mb-4 text-white">AlphAIOmegAI Industrial</h1>
                <p className="text-slate-400 mb-4">Equipment Intelligence Platform</p>
                <div className="space-y-2">
                  <div><a href="/" className="text-cyan-400 hover:text-cyan-300 underline">Main Platform</a></div>
                  <div><a href="/enterprise-demo" className="text-cyan-400 hover:text-cyan-300 underline">AAdvantage Demo</a></div>
                  <div><a href="/enterprise-service-guy-ai" className="text-cyan-400 hover:text-cyan-300 underline">Enterprise Service Guy AI</a></div>
                  <div><a href="/aadvantage-enterprise-demo" className="text-cyan-400 hover:text-cyan-300 underline">AAdvantage Enterprise</a></div>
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