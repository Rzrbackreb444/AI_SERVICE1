import { Link } from "wouter";
import { Waves, Facebook, Linkedin, Twitter, Mail, MapPin } from "lucide-react";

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
            <div className="flex items-center space-x-3 mb-4">
              <div className="h-8 w-8 bg-tlfg-primary rounded-lg flex items-center justify-center">
                <Waves className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">TLFG</span>
            </div>
            <p className="text-gray-300 mb-4">
              The Laundromat Financial Group - Your trusted partner for commercial laundry business funding solutions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-tlfg-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-tlfg-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-tlfg-primary transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Funding Solutions</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/startup-funding" className="hover:text-tlfg-primary transition-colors">
                  Startup Funding
                </Link>
              </li>
              <li>
                <Link href="/business-financing" className="hover:text-tlfg-primary transition-colors">
                  Business Financing
                </Link>
              </li>
              <li>
                <Link href="/acquisitions" className="hover:text-tlfg-primary transition-colors">
                  Acquisitions
                </Link>
              </li>
              <li>
                <Link href="/calculator" className="hover:text-tlfg-primary transition-colors">
                  Loan Calculator
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/about" className="hover:text-tlfg-primary transition-colors">
                  About TLFG
                </Link>
              </li>
              <li>
                <a
                  href="https://preferredfundinggroup.com/credit-report/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-tlfg-primary transition-colors"
                >
                  Credit Report Guide
                </a>
              </li>
              <li>
                <button
                  onClick={showContactModal}
                  className="hover:text-tlfg-primary transition-colors text-left"
                >
                  Industry Consultation
                </button>
              </li>
              <li>
                <a
                  href="mailto:thelaundromatfb@gmail.com"
                  className="hover:text-tlfg-primary transition-colors"
                >
                  Contact Support
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4">Contact Info</h4>
            <div className="space-y-2 text-gray-300">
              <p className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                thelaundromatfb@gmail.com
              </p>
              <p className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                Fort Smith, Arkansas
              </p>
              <p className="text-sm mt-4">
                30+ years of industry expertise across three generations.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 The Laundromat Financial Group (TLFG). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
