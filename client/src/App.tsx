import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ContactModal from "@/components/contact-modal";
import Home from "@/pages/home";
import StartupFunding from "@/pages/startup-funding";
import BusinessFinancing from "@/pages/business-financing";
import Acquisitions from "@/pages/acquisitions";
import EquipmentFinancing from "@/pages/equipment-financing";
import CommercialRealEstate from "@/pages/commercial-real-estate";
import AadvantagePartner from "@/pages/aadvantage-partner";
import AtmDepotPartner from "@/pages/atm-depot-partner";
import ServiceGuyAI from "@/pages/service-guy-ai";
import ServiceGuyDemo from "@/pages/service-guy-demo";
import Calculator from "@/pages/calculator";
import About from "@/pages/about";
import PricingPage from "@/pages/pricing";
import LocationAnalysisPage from "@/pages/location-analysis";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/startup-funding" component={StartupFunding} />
      <Route path="/business-financing" component={BusinessFinancing} />
      <Route path="/acquisitions" component={Acquisitions} />
      <Route path="/equipment-financing" component={EquipmentFinancing} />
      <Route path="/commercial-real-estate" component={CommercialRealEstate} />
      <Route path="/aadvantage-partner" component={AadvantagePartner} />
      <Route path="/atm-depot-partner" component={AtmDepotPartner} />
      <Route path="/service-guy-ai" component={ServiceGuyAI} />
      <Route path="/service-guy-demo" component={ServiceGuyDemo} />
      <Route path="/calculator" component={Calculator} />
      <Route path="/pricing" component={PricingPage} />
      <Route path="/location-analysis" component={LocationAnalysisPage} />
      <Route path="/about" component={About} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen flex flex-col">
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
