import { Route, Switch } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContactModal from "@/components/contact-modal";
import SEOMetaManager from "@/components/seo-meta-manager";
import { useAuth } from "@/hooks/useAuth";
import SimpleHome from "@/pages/simple-home";
import EnterpriseHomepage from "@/pages/EnterpriseHomepage";
import LaundryIQHomepage from "@/pages/LaundryIQHomepage";
import LaundryIQDashboard from "@/pages/laundryiq-dashboard";
import RealPOSSystem from "@/pages/real-pos-system";
import PredictiveAnalytics from "@/pages/predictive-analytics";
import RevenueOptimization from "@/pages/revenue-optimization";
import EnterpriseHome from "@/pages/enterprise-home";
import About from "@/pages/about";
import ComprehensivePOS from "@/pages/comprehensive-pos";
import ProfessionalDashboard from "@/pages/professional-dashboard";
import ImmersiveDashboard from "@/pages/immersive-dashboard";
import StartupFunding from "@/pages/startup-funding";
import BusinessFinancing from "@/pages/business-financing";
import Acquisitions from "@/pages/acquisitions";
import LocationAnalysis from "@/pages/location-analysis";
import Calculator from "@/pages/calculator";
import ServiceGuyAI from "@/pages/service-guy-ai";
import IndustrialCockpit from "@/pages/industrial-cockpit";
import ServiceGuyDemo from "@/pages/service-guy-demo";
import PartsCatalog from "@/pages/parts-catalog";
import RealisticPricing from "@/pages/realistic-pricing";
import CommercialRealEstate from "@/pages/commercial-real-estate";
import EquipmentFinancing from "@/pages/equipment-financing";
import ApplyFunding from "@/pages/apply-funding";
import FundingApplication from "@/pages/funding-application";
import AutomatedFundingPortal from "@/pages/automated-funding-portal";
import FundingSuccess from "@/pages/funding-success";
import RevenueDashboard from "@/pages/revenue-dashboard";
import AadvantagePartner from "@/pages/aadvantage-partner";
import AtmDepotPartner from "@/pages/atm-depot-partner";
import AdaptiveServiceAI from "@/pages/adaptive-service-ai";
import CompleteLaundryPOS from "@/pages/complete-laundry-pos";
import AIDiagnostics from "@/pages/ai-diagnostics";
import PredictiveDashboard from "@/pages/predictive-dashboard";
import LaundryIntelligenceHub from "@/pages/laundry-intelligence-hub";
import IndustryIntelligence from "@/pages/industry-intelligence";
import ComprehensiveSuite from "@/pages/comprehensive-suite";

import Enterprise from "@/pages/enterprise";
import IndustryDemos from "@/pages/industry-demos";
import MagicLogin from "@/pages/magic-login";
import PremiumAuth from "@/components/premium-auth";
import PremiumVisualGenerator from "@/components/premium-visual-generator";
import PremiumShowcase from "@/pages/premium-showcase";
import SimpleDashboard from "@/pages/simple-dashboard";
import POSSystem from "@/pages/POSSystem";
import POSTerminal from "@/pages/pos-terminal";
import DashboardDemo from "@/components/dashboard-demo";
import SimpleAnalytics from "@/pages/simple-analytics";
import AdaptiveIndustryDetection from "@/pages/adaptive-industry-detection";
import IntegrationsDashboard from "@/pages/integrations-dashboard";
import AdminDashboard from "@/pages/admin-dashboard";
import InsaneAiDemo from "@/pages/insane-ai-demo";
import AutomatedBlogSystem from "@/pages/automated-blog-system";
import AutopilotDashboard from "@/pages/autopilot-dashboard";
import AuthVerify from "@/pages/auth-verify";
import NotFound from "@/pages/not-found";
import BusinessDashboard from "@/pages/business-dashboard";
import SubscriptionSignup from "@/pages/subscription-signup";
import CustomerManagement from "@/pages/customer-management";
import DALLETest from "@/pages/dalle-test";
import DirectPremium from "@/pages/direct-premium";
import CompleteAuthTest from "@/pages/complete-auth-test";
import IndustryTransformation from "@/pages/industry-transformation";
import BootstrapStrategy from "@/pages/bootstrap-strategy";
import LocationIntelligence from "@/pages/location-intelligence";
import LocationScoutDemo from "@/pages/location-scout-demo";
import ImmersiveLocationScout from "@/pages/immersive-location-scout";
import AuthBypass from "@/pages/auth-bypass";
import { Toaster } from "@/components/ui/toaster";
import ErrorBoundary from "@/components/ErrorBoundary";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {/* Public routes */}
      <Route path="/" component={AuthBypass} />
      <Route path="/funding" component={EnterpriseHomepage} />
      <Route path="/simple" component={SimpleHome} />
      <Route path="/enterprise-home" component={EnterpriseHome} />
      <Route path="/about" component={About} />
      <Route path="/startup-funding" component={StartupFunding} />
      <Route path="/business-financing" component={BusinessFinancing} />
      <Route path="/acquisitions" component={Acquisitions} />
      <Route path="/calculator" component={Calculator} />
      <Route path="/pricing" component={RealisticPricing} />
      <Route path="/commercial-real-estate" component={CommercialRealEstate} />
      <Route path="/equipment-financing" component={EquipmentFinancing} />
      <Route path="/apply-funding" component={ApplyFunding} />
      <Route path="/funding-application" component={AutomatedFundingPortal} />
      <Route path="/funding-portal" component={FundingApplication} />
      <Route path="/funding-success" component={FundingSuccess} />
      <Route path="/aadvantage-partner" component={AadvantagePartner} />
      <Route path="/atm-depot-partner" component={AtmDepotPartner} />
      <Route path="/complete-pos" component={CompleteLaundryPOS} />
      <Route path="/adaptive-ai" component={AdaptiveServiceAI} />

      <Route path="/industry-demos" component={IndustryDemos} />
      <Route path="/enterprise" component={Enterprise} />
      <Route path="/comprehensive-pos" component={ComprehensivePOS} />
      
      {/* Operations Control Center - Auth Required */}
      <Route path="/immersive-dashboard">
        {isAuthenticated ? <ImmersiveDashboard /> : <MagicLogin />}
      </Route>
      
      {/* Professional Dashboard - Auth Required */}
      <Route path="/professional-dashboard">
        {isAuthenticated ? <ProfessionalDashboard /> : <MagicLogin />}
      </Route>
      <Route path="/tlfg-pricing" component={AdaptiveServiceAI} />
      <Route path="/payment-success" component={SimpleHome} />
      
      {/* Revenue Dashboard - Owner Only */}
      <Route path="/revenue-dashboard" component={RevenueDashboard} />
      
      {/* Auth routes */}
      <Route path="/login" component={MagicLogin} />
      <Route path="/magic-login" component={MagicLogin} />
      <Route path="/sign-in" component={MagicLogin} />
      <Route path="/auth-verify" component={AuthVerify} />
      <Route path="/auth/verify/:token" component={AuthVerify} />
      
      {/* Premium Experience - Direct Access */}
      <Route path="/premium-showcase" component={PremiumShowcase} />
      <Route path="/premium-auth" component={PremiumAuth} />
      <Route path="/premium-demo" component={PremiumVisualGenerator} />
      <Route path="/dalle-test" component={DALLETest} />
      <Route path="/direct-premium" component={DirectPremium} />
      <Route path="/complete-test" component={CompleteAuthTest} />
      <Route path="/industry-transformation" component={IndustryTransformation} />
      <Route path="/bootstrap-strategy" component={BootstrapStrategy} />
      <Route path="/location-intelligence" component={LocationIntelligence} />
      <Route path="/location-scout" component={LocationScoutDemo} />
      <Route path="/immersive-scout" component={ImmersiveLocationScout} />
      <Route path="/demo" component={AuthBypass} />
      
      {/* Protected SaaS Tools */}
      <Route path="/service-guy-ai">
        {isAuthenticated ? <IndustrialCockpit /> : <PremiumAuth />}
      </Route>
      <Route path="/service-guy-demo">
        {isAuthenticated ? <ServiceGuyDemo /> : <MagicLogin />}
      </Route>
      <Route path="/parts-catalog">
        {isAuthenticated ? <PartsCatalog /> : <MagicLogin />}
      </Route>
      <Route path="/location-analysis">
        {isAuthenticated ? <LocationAnalysis /> : <MagicLogin />}
      </Route>
      <Route path="/dashboard">
        {isAuthenticated ? <SimpleDashboard /> : <MagicLogin />}
      </Route>
      <Route path="/laundryiq-dashboard">
        {isAuthenticated ? <LaundryIQDashboard /> : <MagicLogin />}
      </Route>
      <Route path="/pos">
        {isAuthenticated ? <POSSystem /> : <MagicLogin />}
      </Route>
      <Route path="/real-pos">
        {isAuthenticated ? <RealPOSSystem /> : <MagicLogin />}
      </Route>
      <Route path="/pos-terminal">
        {isAuthenticated ? <POSTerminal /> : <MagicLogin />}
      </Route>
      <Route path="/ai-diagnostics">
        {isAuthenticated ? <AIDiagnostics /> : <MagicLogin />}
      </Route>
      <Route path="/predictive-dashboard">
        {isAuthenticated ? <PredictiveDashboard /> : <MagicLogin />}
      </Route>
      <Route path="/intelligence-hub">
        {isAuthenticated ? <LaundryIntelligenceHub /> : <MagicLogin />}
      </Route>
      <Route path="/industry-intelligence">
        {isAuthenticated ? <IndustryIntelligence /> : <MagicLogin />}
      </Route>
      <Route path="/comprehensive-suite">
        {isAuthenticated ? <ComprehensiveSuite /> : <MagicLogin />}
      </Route>
      <Route path="/business-dashboard">
        {isAuthenticated ? <BusinessDashboard /> : <MagicLogin />}
      </Route>
      <Route path="/customer-management">
        {isAuthenticated ? <CustomerManagement /> : <MagicLogin />}
      </Route>
      <Route path="/subscribe" component={SubscriptionSignup} />
      <Route path="/predictive-analytics">
        {isAuthenticated ? <PredictiveAnalytics /> : <MagicLogin />}
      </Route>
      <Route path="/revenue-optimization">
        {isAuthenticated ? <RevenueOptimization /> : <MagicLogin />}
      </Route>
      <Route path="/analytics">
        {isAuthenticated ? <SimpleAnalytics /> : <MagicLogin />}
      </Route>
      <Route path="/integrations">
        {isAuthenticated ? <IntegrationsDashboard /> : <MagicLogin />}
      </Route>
      <Route path="/premium-visuals">
        {isAuthenticated ? <PremiumVisualGenerator /> : <PremiumAuth />}
      </Route>
      <Route path="/simple-dashboard">
        {isAuthenticated ? <SimpleDashboard /> : <PremiumAuth />}
      </Route>
      <Route path="/adaptive-ai" component={AdaptiveIndustryDetection} />
      <Route path="/laundryiq-demo" component={DashboardDemo} />
      
      {/* Admin and Demo Routes */}
      <Route path="/admin-dashboard" component={AdminDashboard} />
      <Route path="/insane-ai-demo" component={InsaneAiDemo} />
      <Route path="/automated-blog-system" component={AutomatedBlogSystem} />
      <Route path="/autopilot-dashboard" component={AutopilotDashboard} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <div className="min-h-screen flex flex-col">
            <SEOMetaManager />
            <Navbar />
            <main className="flex-1">
              <Router />
            </main>
            <Footer />
            <ContactModal>
              <></>
            </ContactModal>
          </div>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;