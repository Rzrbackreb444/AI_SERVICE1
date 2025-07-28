import { Link } from "wouter";
import { Waves, Facebook, Linkedin, Twitter, Mail, MapPin, Phone, Users } from "lucide-react";
import tlfgLogo from "@assets/tlgf logo side by side dark_1753605611641.jpg";

export default function Footer() {
  const showContactModal = () => {
    const event = new CustomEvent('showContactModal');
    window.dispatchEvent(event);
  };

  return (
    <footer className="bg-tlfg-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="mb-4">
              <img 
                src={tlfgLogo} 
                alt="LaundryIQ Logo" 
                className="h-12 w-auto mb-4 filter invert"
              />
            </div>
            <p className="text-gray-300 mb-4">
              THE original and final solution for commercial laundry operations. 30 years of industry expertise delivering complete business management through AI-powered intelligence.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.facebook.com/TheLaundromatFinancialGroup/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-[#1877F2] transition-colors"
                title="Follow LaundryIQ on Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="https://www.linkedin.com/in/nick-kremers-tlfg" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-tlfg-primary transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a 
                href="https://twitter.com/TLFGFunding" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-tlfg-primary transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Operations Suite</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/immersive-dashboard" className="hover:text-tlfg-primary transition-colors">
                  Operations Control Center
                </Link>
              </li>
              <li>
                <Link href="/service-guy-ai" className="hover:text-tlfg-primary transition-colors">
                  Equipment Intelligence AI
                </Link>
              </li>
              <li>
                <Link href="/comprehensive-pos" className="hover:text-tlfg-primary transition-colors">
                  Complete POS System
                </Link>
              </li>
              <li>
                <Link href="/parts-catalog" className="hover:text-tlfg-primary transition-colors">
                  Parts & Maintenance
                </Link>
              </li>
              <li>
                <Link href="/location-analysis" className="hover:text-tlfg-primary transition-colors">
                  Location Analytics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">AI Intelligence</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="#intelligence" className="hover:text-tlfg-primary transition-colors">
                  Predictive Analytics
                </Link>
              </li>
              <li>
                <Link href="#intelligence" className="hover:text-tlfg-primary transition-colors">
                  Revenue Optimization
                </Link>
              </li>
              <li>
                <Link href="#intelligence" className="hover:text-tlfg-primary transition-colors">
                  Real-Time Monitoring
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-tlfg-primary transition-colors">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/enterprise" className="hover:text-tlfg-primary transition-colors">
                  Enterprise Solutions
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-tlfg-primary transition-colors">
                  About LaundryIQ
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Contact LaundryIQ</h4>
            <div className="space-y-3 text-gray-300">
              <a 
                href="mailto:thelaundromatfb@gmail.com"
                className="flex items-center hover:text-tlfg-primary transition-colors"
              >
                <Mail className="h-4 w-4 mr-2" />
                thelaundromatfb@gmail.com
              </a>
              <p className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                Fort Smith, Arkansas
              </p>
              <div className="pt-2">
                <p className="text-sm font-semibold text-white mb-1">
                  Nick Kremers - 43-year stroke survivor
                </p>
                <p className="text-sm">
                  Three generations of laundromat industry expertise
                </p>
                <p className="text-sm mt-2">
                  65K+ member Facebook group: "The Laundromat"
                </p>
              </div>
              <button
                onClick={showContactModal}
                className="bg-tlfg-primary hover:bg-tlfg-secondary text-white px-4 py-2 rounded text-sm font-medium transition-colors"
              >
                Connect for Consultation
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-300">
            <p>&copy; 2025 LaundryIQ (TLFG). All rights reserved.</p>
            <div className="flex space-x-4 mt-4 md:mt-0">
              <span className="text-sm">Funding | Equipment | Consultation</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
