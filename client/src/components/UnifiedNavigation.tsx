import React, { useState } from 'react';
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Brain, BarChart3, Wrench, Users, Zap, User, LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import brainWasherLogo from "@assets/brainwash pic_1753739496334.png";

const UnifiedNavigation: React.FC = () => {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();

  // Main navigation sections - organized by intelligence flow
  const intelligenceFlow = [
    {
      id: 'overview',
      name: 'Intelligence Overview',
      href: '#intelligence',
      icon: Brain,
      description: 'AI capabilities and intelligence showcase'
    },
    {
      id: 'operations',
      name: 'Operations Center',
      href: '#features',
      icon: Wrench,
      description: 'Equipment Intelligence & Smart POS'
    },
    {
      id: 'insights',
      name: 'Business Intelligence',
      href: '#insights',
      icon: BarChart3,
      description: 'AI analytics and profit optimization'
    }
  ];

  const aiTools = [
    {
      name: 'Equipment Intelligence',
      href: '/service-guy-ai',
      icon: Wrench,
      description: '92% AI diagnostic accuracy',
      requiresAuth: true
    },
    {
      name: 'Smart POS System',
      href: '/comprehensive-pos',
      icon: Zap,
      description: 'AI-powered transaction management',
      requiresAuth: false
    },
    {
      name: 'Business Intelligence',
      href: '/dashboard',
      icon: BarChart3,
      description: 'AI insights & forecasting',
      requiresAuth: true
    }
  ];

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo with consistent branding */}
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img 
              src={brainWasherLogo} 
              alt="LaundryIQ AI" 
              className="w-10 h-10 object-contain"
            />
            <div className="text-2xl font-black text-blue-800">LaundryIQ</div>
          </Link>

          {/* Desktop Navigation - Intelligence Flow */}
          <nav className="hidden lg:flex items-center space-x-1">
            {intelligenceFlow.map((section) => (
              <a
                key={section.id}
                href={section.href}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 flex items-center gap-2"
              >
                <section.icon className="w-4 h-4" />
                {section.name}
              </a>
            ))}
            
            <div className="w-px h-6 bg-gray-300 mx-2" />
            
            <Link href="/pricing">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold text-sm px-6 py-2">
                Get Started
              </Button>
            </Link>

            {/* Auth Section */}
            {isAuthenticated ? (
              <div className="flex items-center space-x-2 ml-4">
                <Link href="/dashboard">
                  <Button variant="outline" size="sm" className="text-sm">
                    <User className="h-4 w-4 mr-1" />
                    Dashboard
                  </Button>
                </Link>
              </div>
            ) : (
              <Link href="/magic-login" className="ml-4">
                <Button variant="outline" size="sm" className="text-sm">
                  <User className="h-4 w-4 mr-1" />
                  Sign In
                </Button>
              </Link>
            )}
          </nav>

          {/* Mobile Navigation */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80 overflow-y-auto">
              <div className="flex flex-col space-y-8 mt-8">
                {/* Intelligence Flow */}
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                    <Brain className="w-5 h-5 text-blue-600" />
                    Intelligence Platform
                  </h3>
                  <div className="space-y-3">
                    {intelligenceFlow.map((section) => (
                      <a
                        key={section.id}
                        href={section.href}
                        onClick={() => setIsOpen(false)}
                        className="block p-3 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center gap-3 mb-1">
                          <section.icon className="w-4 h-4 text-blue-600" />
                          <div className="font-medium text-gray-900">{section.name}</div>
                        </div>
                        <div className="text-sm text-gray-600 ml-7">{section.description}</div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* AI Tools */}
                <div>
                  <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-purple-600" />
                    AI Tools
                  </h3>
                  <div className="space-y-3">
                    {aiTools.map((tool) => (
                      <Link
                        key={tool.name}
                        href={tool.href}
                        onClick={() => setIsOpen(false)}
                        className="block p-3 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center gap-3 mb-1">
                          <tool.icon className="w-4 h-4 text-purple-600" />
                          <div className="font-medium text-gray-900">{tool.name}</div>
                          {tool.requiresAuth && !isAuthenticated && (
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                              Login Required
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-600 ml-7">{tool.description}</div>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3 pt-6 border-t border-gray-200">
                  <Link href="/pricing" onClick={() => setIsOpen(false)}>
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                      Get Started
                    </Button>
                  </Link>
                  
                  {!isAuthenticated && (
                    <Link href="/magic-login" onClick={() => setIsOpen(false)}>
                      <Button variant="outline" className="w-full">
                        Sign In
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default UnifiedNavigation;