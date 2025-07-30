import { Link, useLocation } from "wouter";
import Logo from "./Logo";
import { Button } from "./ui/button";
import { 
  LayoutDashboard, 
  Wrench, 
  Zap, 
  Users, 
  Settings,
  BarChart3,
  DollarSign,
  ShoppingCart,
  TrendingUp,
  Package
} from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { 
      path: "/", 
      label: "Dashboard", 
      icon: LayoutDashboard,
      active: location === "/"
    },
    { 
      path: "/service-guy", 
      label: "Service Guy AI", 
      icon: Wrench,
      active: location === "/service-guy"
    },
    { 
      path: "/utility-optimization", 
      label: "Utility Optimization", 
      icon: Zap,
      active: location === "/utility-optimization"
    },
    { 
      path: "/customer-intelligence", 
      label: "Customer Intelligence", 
      icon: Users,
      active: location === "/customer-intelligence"
    },
    { 
      path: "/pos", 
      label: "POS System", 
      icon: ShoppingCart,
      active: location === "/pos"
    },
    { 
      path: "/analytics", 
      label: "Business Analytics", 
      icon: TrendingUp,
      active: location === "/analytics"
    },
    { 
      path: "/inventory", 
      label: "Inventory Management", 
      icon: Package,
      active: location === "/inventory"
    },
    { 
      path: "/funding", 
      label: "Business Funding", 
      icon: DollarSign,
      active: location === "/funding"
    }
  ];

  return (
    <div className="bg-gray-900 text-white p-4 border-b border-gray-700">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Logo variant="compact" size="lg" theme="dark" />
        
        <nav className="flex items-center space-x-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.path} href={item.path}>
                <Button
                  variant={item.active ? "default" : "ghost"}
                  size="sm"
                  className={`flex items-center space-x-2 ${
                    item.active 
                      ? "bg-blue-600 hover:bg-blue-700" 
                      : "text-gray-300 hover:text-white hover:bg-gray-800"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </Button>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center space-x-3">
          <div className="text-right">
            <div className="text-sm font-medium">LaundryIQ Platform</div>
            <div className="text-xs text-gray-400">Industrial Intelligence</div>
          </div>
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}