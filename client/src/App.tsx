import { Route, Switch, useLocation } from "wouter";
import { SimpleGoogleAnalytics, SimpleSearchConsole } from "@/components/SimpleGoogleIntegration";
import { useEffect } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HelmetProvider } from 'react-helmet-async';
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
import InstantValue from "@/pages/InstantValue";
import QuickWins from "@/pages/QuickWins";
import ValueTierPricing from "@/pages/ValueTierPricing";
import CustomerFeedback from "@/pages/CustomerFeedback";
import SubscriptionManagement from "@/pages/SubscriptionManagement";
import SubscriptionCheckout from "@/pages/SubscriptionCheckout";
import SubscriptionSuccess from "@/pages/SubscriptionSuccess";

import Enterprise from "@/pages/enterprise";
import IndustryDemos from "@/pages/industry-demos";
import WashFoldPOS from "@/pages/wash-fold-pos";
import BusinessIntelligence from "@/pages/business-intelligence";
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
import AutomationCommandCenter from "@/pages/automation-command-center";
import OptimalSocialImages from "@/components/optimal-social-images";
import IndustrialServiceGuy from "@/pages/industrial-service-guy";
import RealValueCalculator from "@/pages/real-value-calculator";
import CustomerIntelligence from "@/pages/customer-intelligence";
import UtilityOptimization from "@/pages/utility-optimization";
import ChatWidget from "@/components/ChatWidget";
import OwnerCommandCenter from "@/pages/OwnerCommandCenter";
import SmartLearningEngine from "@/pages/SmartLearningEngine";
import ModularAutomation from "@/pages/ModularAutomation";
import TransformationStory from "@/pages/TransformationStory";
import InteractiveFeatureShowcase from "@/pages/InteractiveFeatureShowcase";
import TrustSignals from "@/pages/TrustSignals";
import OnboardingFlow from "@/pages/OnboardingFlow";
import ScalabilityShowcase from "@/pages/ScalabilityShowcase";
import ComprehensiveFeatures from "@/pages/ComprehensiveFeatures";
import EmotionalTransformation from "@/pages/EmotionalTransformation";
import EnhancedHomepage from "@/pages/EnhancedHomepage";
import FreeTrial from "@/pages/FreeTrial";
import SupportCenter from "@/pages/SupportCenter";
import AutomatedBlogSystem from "@/pages/automated-blog-system";
import AutopilotDashboard from "@/pages/autopilot-dashboard";
import AuthVerify from "@/pages/auth-verify";
import NotFound from "@/pages/not-found";
import BusinessDashboard from "@/pages/business-dashboard";
import SubscriptionSignup from "@/pages/subscription-signup";
import CustomerManagement from "@/pages/customer-management";
import TheStrokedOutSasquatch from "@/pages/the-stroked-out-sasquatch";
import AutomatedOutreach from "@/pages/automated-outreach";
import MediaKit from "@/pages/media-kit";
import BlogCampaign from "@/pages/blog-campaign";
import CompetitiveAnalysis from "@/pages/competitive-analysis";
import CACAnalysis from "@/pages/cac-analysis";
import InsaneDemo from "@/pages/insane-demo";
import MobileOptimizedPricing from "@/pages/mobile-optimized-pricing";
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
import BlogIndex from "@/pages/BlogIndex";
import GoogleSetup from "@/pages/google-setup";
import AnalyticsDashboard from "@/pages/analytics-dashboard";
import StripeSetup from "@/pages/stripe-setup";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <Switch>
      {/* Public routes */}
      <Route path="/" component={LaundryIQHomepage} />
      <Route path="/instant-value" component={InstantValue} />
      <Route path="/quick-wins" component={QuickWins} />
      <Route path="/value-pricing" component={ValueTierPricing} />
      <Route path="/proven-savings" component={RealValueCalculator} />
      <Route path="/feedback" component={CustomerFeedback} />
      <Route path="/subscription" component={SubscriptionManagement} />
      <Route path="/manage-subscription" component={SubscriptionManagement} />
      <Route path="/checkout" component={SubscriptionCheckout} />
      <Route path="/subscription-success" component={SubscriptionSuccess} />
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
      <Route path="/wash-fold-pos" component={WashFoldPOS} />
      <Route path="/business-intelligence" component={BusinessIntelligence} />
      <Route path="/comprehensive-pos" component={ComprehensivePOS} />
      
      {/* Operations Control Center - Demo Access */}
      <Route path="/immersive-dashboard" component={ImmersiveDashboard} />
      
      {/* Professional Dashboard - Demo Access */}
      <Route path="/professional-dashboard" component={ProfessionalDashboard} />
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
      
      {/* Demo Access - No Auth Required */}
      <Route path="/service-guy-ai" component={IndustrialServiceGuy} />
      <Route path="/industrial-service" component={IndustrialServiceGuy} />
      <Route path="/service-guy-demo" component={ServiceGuyDemo} />
      <Route path="/parts-catalog" component={PartsCatalog} />
      <Route path="/location-analysis" component={LocationAnalysis} />
      <Route path="/dashboard" component={SimpleDashboard} />
      <Route path="/laundryiq-dashboard" component={LaundryIQDashboard} />
      <Route path="/pos" component={POSSystem} />
      <Route path="/real-pos" component={RealPOSSystem} />
      <Route path="/pos-terminal" component={POSTerminal} />
      <Route path="/ai-diagnostics" component={AIDiagnostics} />
      <Route path="/predictive-dashboard" component={PredictiveDashboard} />
      <Route path="/intelligence-hub" component={LaundryIntelligenceHub} />
      <Route path="/industry-intelligence" component={IndustryIntelligence} />
      <Route path="/comprehensive-suite" component={ComprehensiveSuite} />
      <Route path="/business-dashboard" component={BusinessDashboard} />
      <Route path="/customer-management" component={CustomerManagement} />
      <Route path="/subscribe" component={SubscriptionSignup} />
      <Route path="/competitive-analysis" component={CompetitiveAnalysis} />
      <Route path="/cac-analysis" component={CACAnalysis} />
      <Route path="/predictive-analytics" component={PredictiveAnalytics} />
      <Route path="/revenue-optimization" component={RevenueOptimization} />
      <Route path="/analytics" component={SimpleAnalytics} />
      <Route path="/integrations" component={IntegrationsDashboard} />
      <Route path="/premium-visuals" component={PremiumVisualGenerator} />
      <Route path="/simple-dashboard" component={SimpleDashboard} />
      <Route path="/adaptive-ai" component={AdaptiveIndustryDetection} />
      <Route path="/laundryiq-demo" component={DashboardDemo} />
      
      {/* Admin and Demo Routes */}
      <Route path="/admin-dashboard" component={AdminDashboard} />
      <Route path="/insane-ai-demo" component={InsaneAiDemo} />
      <Route path="/owner-command-center" component={OwnerCommandCenter} />
      <Route path="/smart-learning-engine" component={SmartLearningEngine} />
      <Route path="/modular-automation" component={ModularAutomation} />
      <Route path="/transformation-story" component={TransformationStory} />
      <Route path="/interactive-features" component={InteractiveFeatureShowcase} />
      <Route path="/trust-signals" component={TrustSignals} />
      <Route path="/onboarding-flow" component={OnboardingFlow} />
      <Route path="/scalability" component={ScalabilityShowcase} />
      <Route path="/comprehensive-features" component={ComprehensiveFeatures} />
      <Route path="/emotional-transformation" component={EmotionalTransformation} />
      <Route path="/enhanced-homepage" component={EnhancedHomepage} />
      <Route path="/free-trial" component={FreeTrial} />
      <Route path="/trial" component={FreeTrial} />
      <Route path="/support" component={SupportCenter} />
      <Route path="/support-center" component={SupportCenter} />
      <Route path="/insane-demo" component={InsaneDemo} />
      <Route path="/mobile-pricing" component={MobileOptimizedPricing} />
      <Route path="/automated-blog-system" component={AutomatedBlogSystem} />
      <Route path="/autopilot-dashboard" component={AutopilotDashboard} />
      <Route path="/the-stroked-out-sasquatch" component={TheStrokedOutSasquatch} />
      <Route path="/automated-outreach" component={AutomatedOutreach} />
      <Route path="/media-kit" component={MediaKit} />
      <Route path="/blog-campaign" component={BlogCampaign} />
      <Route path="/blog" component={BlogIndex} />
      <Route path="/google-setup" component={GoogleSetup} />
      <Route path="/analytics-dashboard" component={AnalyticsDashboard} />
      <Route path="/stripe-setup" component={StripeSetup} />
      <Route path="/automation-command-center" component={AutomationCommandCenter} />
      <Route path="/optimal-social-images" component={OptimalSocialImages} />
      <Route path="/customer-intelligence" component={CustomerIntelligence} />
      <Route path="/utility-optimization" component={UtilityOptimization} />
      
      <Route component={NotFound} />
    </Switch>
  );
}

// Simple page tracking is now handled within SimpleGoogleAnalytics

function App() {
  return (
    <ErrorBoundary>
      <HelmetProvider>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <div className="min-h-screen flex flex-col">
              {/* Google Analytics & Search Console - Simple Implementation */}
              <SimpleGoogleAnalytics />
              <SimpleSearchConsole />
              
              <SEOMetaManager />
              <Navbar />
              <main className="flex-1">
                <Router />
              </main>
              <Footer />
              <ContactModal>
                <></>
              </ContactModal>
              <ChatWidget />
            </div>
            <Toaster />
          </TooltipProvider>
        </QueryClientProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}

export default App;