import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, ArrowRight, Phone, Mail } from "lucide-react";
import { Link } from "wouter";

export default function FundingSuccess() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="bg-white rounded-3xl p-12 shadow-2xl">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-12 h-12 text-white"/>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Application Submitted Successfully!
          </h1>
          
          <p className="text-xl text-gray-600 mb-8">
            Your funding application has been automatically qualified and sent to our funding team.
          </p>
          
          <div className="bg-blue-50 rounded-2xl p-6 mb-8">
            <h3 className="font-bold text-blue-900 mb-4">What happens next:</h3>
            <div className="space-y-3 text-left">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4 text-sm font-bold">1</div>
                <span>Our team reviews your application within 2 hours</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4 text-sm font-bold">2</div>
                <span>You'll receive a call or email within 24 hours with next steps</span>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-4 text-sm font-bold">3</div>
                <span>Pre-approval typically completed within 72 hours</span>
              </div>
            </div>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 mb-8">
            <h3 className="font-bold text-yellow-800 mb-4">🔥 High Priority Application</h3>
            <p className="text-yellow-700">
              Based on your qualification score, your application has been flagged for immediate review. 
              Expect contact from our funding team within the next few hours.
            </p>
          </div>
          
          <div className="text-center space-y-4">
            <p className="text-gray-600 mb-4">Urgent questions? Contact us directly:</p>
            <div className="flex justify-center space-x-6">
              <a href="mailto:thelaundromatfb@gmail.com" className="flex items-center text-blue-600 hover:text-blue-700">
                <Mail className="w-5 h-5 mr-2" />
                thelaundromatfb@gmail.com
              </a>
              <a href="tel:+15551234567" className="flex items-center text-green-600 hover:text-green-700">
                <Phone className="w-5 h-5 mr-2" />
                (555) 123-FUND
              </a>
            </div>
          </div>
          
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-4">
              While you wait, explore our additional services:
            </p>
            <div className="flex justify-center space-x-4">
              <Link href="/location-analysis">
                <Button variant="outline" size="sm">
                  Location Analysis
                </Button>
              </Link>
              <Link href="/service-guy-ai">
                <Button variant="outline" size="sm">
                  AI Diagnostics
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}