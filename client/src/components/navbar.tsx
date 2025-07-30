import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { Menu, Waves, Facebook, User, LogOut, TrendingUp } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import brainWasherLogo from "@assets/brainwash pic_1753739496334.png";

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const { toast } = useToast();

  const operationsMenu = [
    { name: "Operations Control Center", href: "/immersive-dashboard", desc: "Real-time equipment monitoring and predictive maintenance" },
    { name: "Equipment Intelligence", href: "/service-guy-ai", desc: "AI diagnostics with 92% accuracy" },
    { name: "Smart POS System", href: "/comprehensive-pos", desc: "Coin-op, WDF, pickup & delivery" },
    { name: "Real POS Terminal", href: "/real-pos", desc: "Live transaction processing system" },
    { name: "Staff Management", href: "/staff-management", desc: "AI scheduling and performance tracking" },
    { name: "Parts & Maintenance", href: "/parts-catalog", desc: "Automated ordering from 14+ brands" },
    { name: "Location Analysis", href: "/location-analysis", desc: "Demographics and market intelligence" },
  ];

  const intelligenceMenu = [
    { name: "Predictive Analytics", href: "/predictive-analytics", desc: "Equipment failure prediction 2-3 weeks ahead" },
    { name: "Revenue Optimization", href: "/revenue-optimization", desc: "AI-powered profit forecasting" },
    { name: "Customer Intelligence", href: "/customer-intelligence", desc: "Behavioral AI and loyalty programs" },
    { name: "Competitor Analysis", href: "/competitor-analysis", desc: "Real-time market monitoring" },
    { name: "Utility Optimization", href: "/utility-optimization", desc: "Cost reduction through AI insights" },
    { name: "Performance Analytics", href: "/analytics", desc: "Comprehensive business intelligence" },
  ];

  const platformMenu = [
    { name: "Free Trial", href: "/free-trial", desc: "10-day free trial - no credit card required" },
    { name: "Pricing Plans", href: "/pricing", desc: "$149/month vs $1,821 competitors" },
    { name: "Enterprise Solutions", href: "/enterprise", desc: "Multi-location management" },
    { name: "Integrations Hub", href: "/integrations", desc: "Connect all business systems - accounting, website, CRM, social media" },
    { name: "API Integration", href: "/api-docs", desc: "Connect with existing systems" },
    { name: "Support Center", href: "/support", desc: "24/7 technical assistance" },
    { name: "About LaundryIQ", href: "/about", desc: "30 years of industry expertise" },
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
          <Link href="/" className="flex items-center space-x-2 min-w-0 flex-shrink-0">
            <img 
              src={brainWasherLogo} 
              alt="LaundryIQ - AI-Powered Commercial Laundry Intelligence" 
              className="h-8 w-8 sm:h-10 sm:w-10 object-contain flex-shrink-0"
            />
            <span className="text-lg sm:text-xl font-bold text-gray-900 truncate">LaundryIQ™</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1 flex-1 justify-center">
            <NavigationMenu delayDuration={100} skipDelayDuration={1200}>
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
                    Operations
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-96 p-6">
                      <div className="grid gap-4">
                        {operationsMenu.map((item) => (
                          <Link key={item.name} href={item.href} className="block p-4 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100 hover:border-tlfg-primary/20">
                            <div className="font-semibold text-gray-900 mb-1">{item.name}</div>
                            <div className="text-sm text-gray-600 leading-relaxed">{item.desc}</div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-medium text-gray-700 hover:text-tlfg-primary data-[state=open]:text-tlfg-primary data-[state=open]:bg-tlfg-primary/10">
                    Intelligence
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-96 p-6">
                      <div className="grid gap-4">
                        {intelligenceMenu.map((item) => (
                          <Link key={item.name} href={item.href} className="block p-4 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100 hover:border-tlfg-primary/20">
                            <div className="font-semibold text-gray-900 mb-1">{item.name}</div>
                            <div className="text-sm text-gray-600 leading-relaxed">{item.desc}</div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-medium text-gray-700 hover:text-tlfg-primary data-[state=open]:text-tlfg-primary data-[state=open]:bg-tlfg-primary/10">
                    Platform
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-80 p-6">
                      <div className="grid gap-4">
                        {platformMenu.map((item) => (
                          <Link key={item.name} href={item.href} className="block p-4 rounded-lg hover:bg-gray-50 transition-colors border border-gray-100 hover:border-tlfg-primary/20">
                            <div className="font-semibold text-gray-900 mb-1">{item.name}</div>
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

          {/* Desktop Right Side */}
          <div className="hidden lg:flex items-center space-x-2 flex-shrink-0">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => window.open('https://facebook.com/groups/thelaundromat', '_blank')}
              className="text-gray-700 hover:text-[#1877F2] transition-colors"
              title="Join The Laundromat Facebook Group"
            >
              <Facebook className="h-5 w-5" />
            </Button>
            
            <Link href="/pricing">
              <Button className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white font-bold text-sm px-4 py-2 shadow-lg">
                PRICING
              </Button>
            </Link>
            
            <Button 
              onClick={showContactModal}
              className="bg-tlfg-primary hover:bg-tlfg-secondary text-white text-sm px-3 py-2"
            >
              Demo
            </Button>

            {/* Auth buttons */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-1">
                <Link href="/service-guy-ai">
                  <Button variant="outline" size="sm" className="text-xs px-2 py-1">
                    <User className="h-4 w-4" />
                  </Button>
                </Link>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleLogout}
                  className="text-xs px-2 py-1"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-1">
                <Link href="/sign-in">
                  <Button variant="outline" size="sm" className="text-xs px-2 py-1">
                    <User className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/magic-login">
                  <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700 px-2 py-1">
                    Start
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Right Side */}
          <div className="flex lg:hidden items-center space-x-2">
            <Link href="/pricing">
              <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1">
                PRICING
              </Button>
            </Link>

            {/* Mobile menu trigger */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[85vw] max-w-sm overflow-y-auto">
                <div className="flex flex-col space-y-4 mt-6 pb-6 px-2">
                  <div>
                    <h3 className="font-bold text-lg text-tlfg-dark mb-3">Operations</h3>
                    <div className="space-y-3">
                      {operationsMenu.map((item) => (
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
                    <h3 className="font-bold text-lg text-tlfg-dark mb-3">Intelligence</h3>
                    <div className="space-y-3">
                      {intelligenceMenu.map((item) => (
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
                    <h3 className="font-bold text-lg text-tlfg-dark mb-3">Platform</h3>
                    <div className="space-y-3">
                      {platformMenu.map((item) => (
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
                    <Button 
                      onClick={() => {
                        showContactModal();
                        setIsOpen(false);
                      }}
                      className="w-full bg-tlfg-primary hover:bg-tlfg-secondary text-white"
                    >
                      Get Demo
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