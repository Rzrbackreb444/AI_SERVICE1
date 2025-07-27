import { Route, Switch } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContactModal from "@/components/contact-modal";
import SEOMetaManager from "@/components/seo-meta-manager";
import { useAuth } from "@/hooks/useAuth";
import { lazy, Suspense } from "react";
import Home from "@/pages/home";
import About from "@/pages/about";
import StartupFunding from "@/pages/startup-funding";
import BusinessFinancing from "@/pages/business-financing";
import Acquisitions from "@/pages/acquisitions";
import LocationAnalysis from "@/pages/location-analysis";
import Calculator from "@/pages/calculator";
import ServiceGuyAI from "@/pages/service-guy-ai";
import ServiceGuyAICockpit from "@/pages/service-guy-ai-cockpit";
import ServiceGuyDemo from "@/pages/service-guy-demo";
import PartsCatalog from "@/pages/parts-catalog";
import Pricing from "@/pages/pricing";
import CommercialRealEstate from "@/pages/commercial-real-estate";
import EquipmentFinancing from "@/pages/equipment-financing";
import ApplyFunding from "@/pages/apply-funding";
import AadvantagePartner from "@/pages/aadvantage-partner";
import AtmDepotPartner from "@/pages/atm-depot-partner";
import MagicLogin from "@/pages/magic-login";
import Dashboard from "@/pages/dashboard";
import NotFound from "@/pages/not-found";
import { Toaster } from "@/components/ui/toaster";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <Switch>
      {/* Public routes */}
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/startup-funding" component={StartupFunding} />
      <Route path="/business-financing" component={BusinessFinancing} />
      <Route path="/acquisitions" component={Acquisitions} />
      <Route path="/calculator" component={Calculator} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/commercial-real-estate" component={CommercialRealEstate} />
      <Route path="/equipment-financing" component={EquipmentFinancing} />
      <Route path="/apply-funding" component={ApplyFunding} />
      <Route path="/aadvantage-partner" component={AadvantagePartner} />
      <Route path="/atm-depot-partner" component={AtmDepotPartner} />
      <Route path="/white-label" component={lazy(() => import("@/pages/white-label"))} />
      <Route path="/white-label-pricing" component={lazy(() => import("@/pages/white-label-pricing"))} />
      <Route path="/tlfg-pricing" component={lazy(() => import("@/pages/tlfg-pricing"))} />
      <Route path="/payment-success" component={lazy(() => import("@/pages/payment-success"))} />
      
      {/* Auth routes */}
      <Route path="/login" component={MagicLogin} />
      <Route path="/magic-login" component={MagicLogin} />
      <Route path="/sign-in">
        {() => {
          const SignIn = lazy(() => import("@/pages/sign-in"));
          return (
            <div className="min-h-screen">
              <SignIn />
            </div>
          );
        }}
      </Route>
      
      {/* Protected SaaS Tools */}
      <Route path="/service-guy-ai">
        {isAuthenticated ? <ServiceGuyAICockpit /> : <MagicLogin />}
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
        {isAuthenticated ? <Dashboard /> : <MagicLogin />}
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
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
  );
}

export default App;