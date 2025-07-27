import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { Menu, Waves, Facebook, User, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import tlfgLogo from "@assets/tlgf logo side by side dark_1753605611641.jpg";
import "./navigation-styles.css";


export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const { toast } = useToast();

  const fundingOptions = [
    { name: "Apply for Funding", href: "/apply-funding", desc: "Complete application with calculators for all funding types" },
    { name: "Startup Funding", href: "/startup-funding", desc: "Up to $500K using personal credit" },
    { name: "Business Financing", href: "/business-financing", desc: "$10K-$5M for established businesses" },
    { name: "Equipment Financing", href: "/equipment-financing", desc: "Commercial laundry equipment loans" },
    { name: "Commercial Real Estate", href: "/commercial-real-estate", desc: "Property purchase and refinancing" },
    { name: "Acquisitions", href: "/acquisitions", desc: "Business purchase funding" },
  ];

  const partnerships = [
    { name: "Aadvantage Laundry", href: "/aadvantage-partner", desc: "Dexter & Continental equipment" },
    { name: "ATM Depot", href: "/atm-depot-partner", desc: "ATM placement and revenue" },
    { name: "Service Guy AI", href: "/service-guy-ai", desc: "24/7 diagnostic technology" },
  ];

  const resources = [
    { name: "Loan Calculator", href: "/calculator", desc: "Estimate payments and terms" },
    { name: "Location Analysis", href: "/location-analysis", desc: "Starting at $299 - Professional intelligence" },
    { name: "About TLFG", href: "/about", desc: "Three generations of expertise" },
  ];

  const showContactModal = () => {
    const event = new CustomEvent('showContactModal');
    window.dispatchEvent(event);
  };

  const handleLogout = async () => {
    try {
      await apiRequest("POST", "/api/auth/logout");
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });
      window.location.href = "/";
    } catch (error) {
      toast({
        title: "Logout Error",
        description: "There was an issue logging out.",
        variant: "destructive",
      });
    }
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-3">
            <img 
              src={tlfgLogo} 
              alt="TLFG Logo" 
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <NavigationMenu delayDuration={0} skipDelayDuration={800}>
              <NavigationMenuList className="space-x-1">
                <NavigationMenuItem>
                  <Link href="/" className={`px-3 py-2 text-sm font-medium transition-colors ${location === "/" ? "text-tlfg-primary" : "text-gray-700 hover:text-tlfg-primary"}`}>
                    Home
                  </Link>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <Link href="/pricing" className={`px-3 py-2 text-sm font-medium transition-colors font-bold ${location === "/pricing" ? "text-green-600" : "text-green-600 hover:text-green-700"}`}>
                    PRICING
                  </Link>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-medium text-gray-700 hover:text-tlfg-primary data-[state=open]:text-tlfg-primary data-[state=open]:bg-tlfg-primary/10">
                    Funding
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[500px] left-0 top-full mt-2">
                    <div className="p-6 bg-white shadow-2xl border border-gray-200 rounded-lg">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Funding Solutions</h3>
                      <div className="grid gap-3">
                        {fundingOptions.map((item) => (
                          <Link key={item.name} href={item.href} className="block p-4 rounded-lg hover:bg-tlfg-primary/5 transition-all duration-200 border border-gray-100 hover:border-tlfg-primary/30 hover:shadow-md">
                            <div className="font-semibold text-gray-900 mb-1 hover:text-tlfg-primary transition-colors">{item.name}</div>
                            <div className="text-sm text-gray-600 leading-relaxed">{item.desc}</div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-medium text-gray-700 hover:text-tlfg-primary data-[state=open]:text-tlfg-primary data-[state=open]:bg-tlfg-primary/10">
                    Partners
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[400px] left-0 top-full mt-2">
                    <div className="p-6 bg-white shadow-2xl border border-gray-200 rounded-lg">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Strategic Partners</h3>
                      <div className="grid gap-3">
                        {partnerships.map((item) => (
                          <Link key={item.name} href={item.href} className="block p-4 rounded-lg hover:bg-tlfg-primary/5 transition-all duration-200 border border-gray-100 hover:border-tlfg-primary/30 hover:shadow-md">
                            <div className="font-semibold text-gray-900 mb-1 hover:text-tlfg-primary transition-colors">{item.name}</div>
                            <div className="text-sm text-gray-600 leading-relaxed">{item.desc}</div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-medium text-gray-700 hover:text-tlfg-primary data-[state=open]:text-tlfg-primary data-[state=open]:bg-tlfg-primary/10">
                    Resources
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="w-[400px] left-0 top-full mt-2">
                    <div className="p-6 bg-white shadow-2xl border border-gray-200 rounded-lg">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Business Resources</h3>
                      <div className="grid gap-3">
                        {resources.map((item) => (
                          <Link key={item.name} href={item.href} className="block p-4 rounded-lg hover:bg-tlfg-primary/5 transition-all duration-200 border border-gray-100 hover:border-tlfg-primary/30 hover:shadow-md">
                            <div className="font-semibold text-gray-900 mb-1 hover:text-tlfg-primary transition-colors">{item.name}</div>
                            <div className="text-sm text-gray-600 leading-relaxed">{item.desc}</div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => window.open('https://www.facebook.com/TheLaundromatFinancialGroup/', '_blank')}
              className="text-gray-700 hover:text-[#1877F2] transition-colors"
              title="Follow us on Facebook"
            >
              <Facebook className="h-5 w-5" />
            </Button>
            
            <Link href="/pricing">
              <Button className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold text-sm px-6 py-2 shadow-lg">
                PRICING
              </Button>
            </Link>
            
            <Button 
              onClick={showContactModal}
              className="bg-tlfg-primary hover:bg-tlfg-secondary text-white text-sm px-4 py-2"
            >
              Connect with TLFG
            </Button>

            {/* Auth buttons */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-2">
                <Link href="/service-guy-ai">
                  <Button variant="outline" size="sm" className="text-sm">
                    <User className="h-4 w-4 mr-1" />
                    Dashboard
                  </Button>
                </Link>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleLogout}
                  className="text-sm"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link href="/sign-in">
                  <Button variant="outline" size="sm" className="text-sm">
                    <User className="h-4 w-4 mr-1" />
                    Sign In
                  </Button>
                </Link>
                <Link href="/magic-login">
                  <Button size="sm" className="text-sm bg-blue-600 hover:bg-blue-700">
                    Get Started
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile menu trigger */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col space-y-6 mt-8">
                  <div>
                    <h3 className="font-bold text-lg text-tlfg-dark mb-3">Funding Options</h3>
                    <div className="space-y-3">
                      {fundingOptions.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="block text-gray-700 hover:text-tlfg-primary transition-colors"
                        >
                          <div className="font-medium">{item.name}</div>
                          <div className="text-sm text-gray-600">{item.desc}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg text-tlfg-dark mb-3">Partners</h3>
                    <div className="space-y-3">
                      {partnerships.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="block text-gray-700 hover:text-tlfg-primary transition-colors"
                        >
                          <div className="font-medium">{item.name}</div>
                          <div className="text-sm text-gray-600">{item.desc}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg text-tlfg-dark mb-3">Resources</h3>
                    <div className="space-y-3">
                      {resources.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="block text-gray-700 hover:text-tlfg-primary transition-colors"
                        >
                          <div className="font-medium">{item.name}</div>
                          <div className="text-sm text-gray-600">{item.desc}</div>
                        </Link>
                      ))}
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-200">
                    <Link href="/pricing" onClick={() => setIsOpen(false)}>
                      <Button className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold py-3 text-lg">
                        PRICING
                      </Button>
                    </Link>
                    
                    <Button 
                      onClick={() => {
                        setIsOpen(false);
                        showContactModal();
                      }}
                      className="w-full mt-3 bg-tlfg-primary hover:bg-tlfg-secondary text-white font-bold py-3"
                    >
                      Connect with TLFG
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

      </div>
    </nav>
  );
}
