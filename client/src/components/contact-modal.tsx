import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Phone, Mail, MessageSquare, ExternalLink, Building, CreditCard, Users, Handshake, Calculator, Rocket } from "lucide-react";

export default function ContactModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("consultation");
  
  // Consultation form data
  const [consultationData, setConsultationData] = useState({
    name: "",
    email: "",
    phone: "",
    currentSituation: "",
    interests: [] as string[],
    message: ""
  });

  // Connection form data for partnerships
  const [connectionData, setConnectionData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    website: "",
    connectionType: "",
    businessType: "",
    description: ""
  });

  useEffect(() => {
    const handleShowModal = () => setIsOpen(true);
    window.addEventListener('showContactModal', handleShowModal);
    return () => window.removeEventListener('showContactModal', handleShowModal);
  }, []);

  const handleConsultationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = "TLFG Industry Consultation Request";
    const body = `
CONSULTATION REQUEST

Name: ${consultationData.name}
Email: ${consultationData.email}
Phone: ${consultationData.phone}
Current Situation: ${consultationData.currentSituation}

Areas of Interest:
${consultationData.interests.join('\n- ')}

Message:
${consultationData.message}

---
Sent from TLFG Website Contact Form
    `.trim();

    const mailtoLink = `mailto:thelaundromatfb@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
    
    setIsOpen(false);
    setConsultationData({ name: "", email: "", phone: "", currentSituation: "", interests: [], message: "" });
  };

  const handleConnectionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = `Business Connection Request - ${connectionData.connectionType}`;
    const body = `
BUSINESS CONNECTION REQUEST

Company: ${connectionData.companyName}
Contact: ${connectionData.contactName}
Email: ${connectionData.email}
Phone: ${connectionData.phone}
Website: ${connectionData.website}

Connection Type: ${connectionData.connectionType}
Business Type: ${connectionData.businessType}

Description:
${connectionData.description}

---
Sent from TLFG Website Contact Form
    `.trim();

    const mailtoLink = `mailto:thelaundromatfb@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
    
    setIsOpen(false);
    setConnectionData({ companyName: "", contactName: "", email: "", phone: "", website: "", connectionType: "", businessType: "", description: "" });
  };

  const handleInterestToggle = (interest: string) => {
    setConsultationData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const interestOptions = [
    "Startup Funding (up to $500K)",
    "Business Financing ($10K-$5M)",
    "Equipment Financing",
    "Commercial Real Estate",
    "Business Acquisitions",
    "Equipment Selection & Pricing",
    "Location Analysis & Demographics",
    "Industry Best Practices",
    "Operational Optimization",
    "Partnership Opportunities"
  ];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-tlfg-dark">
            Connect with TLFG
          </DialogTitle>
          <p className="text-gray-600">Three generations of laundromat industry expertise at your service</p>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="consultation" className="flex items-center space-x-2">
              <MessageSquare className="h-4 w-4" />
              <span>Consultation</span>
            </TabsTrigger>
            <TabsTrigger value="funding" className="flex items-center space-x-2">
              <Rocket className="h-4 w-4" />
              <span>Funding</span>
            </TabsTrigger>
            <TabsTrigger value="partners" className="flex items-center space-x-2">
              <Handshake className="h-4 w-4" />
              <span>Partners</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="consultation" className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-bold text-tlfg-dark mb-2">Industry Consultation</h3>
              <p className="text-gray-600">Get expert guidance from Nick Kremers and the TLFG team</p>
            </div>

            <form onSubmit={handleConsultationSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="consultation-name">Full Name *</Label>
                  <Input
                    id="consultation-name"
                    type="text"
                    required
                    value={consultationData.name}
                    onChange={(e) => setConsultationData(prev => ({ ...prev, name: e.target.value }))}
                    className="focus:ring-tlfg-primary focus:border-tlfg-primary"
                  />
                </div>
                <div>
                  <Label htmlFor="consultation-email">Email *</Label>
                  <Input
                    id="consultation-email"
                    type="email"
                    required
                    value={consultationData.email}
                    onChange={(e) => setConsultationData(prev => ({ ...prev, email: e.target.value }))}
                    className="focus:ring-tlfg-primary focus:border-tlfg-primary"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="consultation-phone">Phone Number</Label>
                <Input
                  id="consultation-phone"
                  type="tel"
                  value={consultationData.phone}
                  onChange={(e) => setConsultationData(prev => ({ ...prev, phone: e.target.value }))}
                  className="focus:ring-tlfg-primary focus:border-tlfg-primary"
                />
              </div>

              <div>
                <Label htmlFor="current-situation">Current Situation *</Label>
                <Select value={consultationData.currentSituation} onValueChange={(value) => setConsultationData(prev => ({ ...prev, currentSituation: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your current situation" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="researching">Researching laundromat investment</SelectItem>
                    <SelectItem value="planning">Planning a new laundromat</SelectItem>
                    <SelectItem value="current-owner">Current laundromat owner</SelectItem>
                    <SelectItem value="looking-to-buy">Looking to buy existing laundromat</SelectItem>
                    <SelectItem value="looking-to-sell">Looking to sell laundromat</SelectItem>
                    <SelectItem value="expanding">Looking to expand operations</SelectItem>
                    <SelectItem value="equipment-upgrade">Need equipment upgrade/replacement</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Areas of Interest (select all that apply)</Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {interestOptions.map((interest) => (
                    <div key={interest} className="flex items-center space-x-2">
                      <Checkbox
                        id={interest}
                        checked={consultationData.interests.includes(interest)}
                        onCheckedChange={() => handleInterestToggle(interest)}
                      />
                      <Label htmlFor={interest} className="text-sm">{interest}</Label>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="consultation-message">Additional Details</Label>
                <Textarea
                  id="consultation-message"
                  value={consultationData.message}
                  onChange={(e) => setConsultationData(prev => ({ ...prev, message: e.target.value }))}
                  placeholder="Tell us more about your goals, timeline, budget range, or specific questions..."
                  rows={4}
                  className="focus:ring-tlfg-primary focus:border-tlfg-primary"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-tlfg-primary hover:bg-tlfg-secondary text-white"
                disabled={!consultationData.name || !consultationData.email || !consultationData.currentSituation}
              >
                Request Consultation
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="funding" className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-bold text-tlfg-dark mb-2">Direct Funding Applications</h3>
              <p className="text-gray-600">Apply directly with our funding partners</p>
            </div>

            <div className="grid gap-4">
              <a
                href="https://preferredfundinggroup.wufoo.com/forms/z84eu6p0dp3x12/"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="border rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-tlfg-dark">Startup Funding - Up to $500K</h4>
                      <p className="text-gray-600 text-sm">Personal credit-based funding for new ventures</p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-tlfg-primary" />
                  </div>
                </div>
              </a>

              <a
                href="https://go.mypartner.io/business-financing/?ref=001Qk00000KW1FBIA1"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="border rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-tlfg-dark">Business Financing - $10K to $5M</h4>
                      <p className="text-gray-600 text-sm">ROK Financial partnership for established businesses</p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-tlfg-primary" />
                  </div>
                </div>
              </a>

              <a
                href="https://www.national.biz/application?TCPAID=30502"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <div className="border rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-tlfg-dark">National.biz Funding</h4>
                      <p className="text-gray-600 text-sm">Additional funding options and business solutions</p>
                    </div>
                    <ExternalLink className="h-5 w-5 text-tlfg-primary" />
                  </div>
                </div>
              </a>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-bold text-blue-900 mb-2">Need Help Choosing?</h4>
              <p className="text-blue-800 text-sm mb-3">
                Not sure which funding option is right for you? Switch to the Consultation tab to get personalized guidance from our team.
              </p>
              <Button 
                onClick={() => setActiveTab("consultation")}
                variant="outline"
                className="border-blue-300 text-blue-800 hover:bg-blue-100"
              >
                Get Consultation First
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="partners" className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-bold text-tlfg-dark mb-2">Business Connections</h3>
              <p className="text-gray-600">Connect your company, equipment, products, or services with TLFG</p>
            </div>

            <form onSubmit={handleConnectionSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="company-name">Company Name *</Label>
                  <Input
                    id="company-name"
                    type="text"
                    required
                    value={connectionData.companyName}
                    onChange={(e) => setConnectionData(prev => ({ ...prev, companyName: e.target.value }))}
                    className="focus:ring-tlfg-primary focus:border-tlfg-primary"
                  />
                </div>
                <div>
                  <Label htmlFor="contact-name">Contact Name *</Label>
                  <Input
                    id="contact-name"
                    type="text"
                    required
                    value={connectionData.contactName}
                    onChange={(e) => setConnectionData(prev => ({ ...prev, contactName: e.target.value }))}
                    className="focus:ring-tlfg-primary focus:border-tlfg-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="partner-email">Email *</Label>
                  <Input
                    id="partner-email"
                    type="email"
                    required
                    value={connectionData.email}
                    onChange={(e) => setConnectionData(prev => ({ ...prev, email: e.target.value }))}
                    className="focus:ring-tlfg-primary focus:border-tlfg-primary"
                  />
                </div>
                <div>
                  <Label htmlFor="partner-phone">Phone</Label>
                  <Input
                    id="partner-phone"
                    type="tel"
                    value={connectionData.phone}
                    onChange={(e) => setConnectionData(prev => ({ ...prev, phone: e.target.value }))}
                    className="focus:ring-tlfg-primary focus:border-tlfg-primary"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="website">Website</Label>
                <Input
                  id="website"
                  type="url"
                  value={connectionData.website}
                  onChange={(e) => setConnectionData(prev => ({ ...prev, website: e.target.value }))}
                  placeholder="https://yourcompany.com"
                  className="focus:ring-tlfg-primary focus:border-tlfg-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="connection-type">Connection Type *</Label>
                  <Select value={connectionData.connectionType} onValueChange={(value) => setConnectionData(prev => ({ ...prev, connectionType: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="How do you want to connect?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="equipment-manufacturer">Equipment Manufacturer</SelectItem>
                      <SelectItem value="equipment-distributor">Equipment Distributor</SelectItem>
                      <SelectItem value="service-provider">Service Provider</SelectItem>
                      <SelectItem value="supplier">Product Supplier</SelectItem>
                      <SelectItem value="partnership">Strategic Partnership</SelectItem>
                      <SelectItem value="referral-program">Referral Program</SelectItem>
                      <SelectItem value="advertising">Advertising Opportunity</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="business-type">Business Type</Label>
                  <Select value={connectionData.businessType} onValueChange={(value) => setConnectionData(prev => ({ ...prev, businessType: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="What type of business?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="commercial-laundry">Commercial Laundry Equipment</SelectItem>
                      <SelectItem value="payment-systems">Payment Systems</SelectItem>
                      <SelectItem value="real-estate">Real Estate Services</SelectItem>
                      <SelectItem value="construction">Construction/Renovation</SelectItem>
                      <SelectItem value="utilities">Utilities (Water, Gas, Electric)</SelectItem>
                      <SelectItem value="chemicals">Chemicals/Supplies</SelectItem>
                      <SelectItem value="pos-software">POS/Management Software</SelectItem>
                      <SelectItem value="security">Security Systems</SelectItem>
                      <SelectItem value="maintenance">Maintenance Services</SelectItem>
                      <SelectItem value="financial">Financial Services</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="partner-description">Partnership Description *</Label>
                <Textarea
                  id="partner-description"
                  required
                  value={connectionData.description}
                  onChange={(e) => setConnectionData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your company, products/services, and how you'd like to connect with TLFG and the laundromat community..."
                  rows={4}
                  className="focus:ring-tlfg-primary focus:border-tlfg-primary"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-tlfg-primary hover:bg-tlfg-secondary text-white"
                disabled={!connectionData.companyName || !connectionData.contactName || !connectionData.email || !connectionData.connectionType || !connectionData.description}
              >
                Submit Partnership Request
              </Button>
            </form>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-bold text-green-900 mb-2">Why Partner with TLFG?</h4>
              <ul className="text-green-800 text-sm space-y-1">
                <li>• Access to 65K+ member Facebook group "The Laundromat"</li>
                <li>• Three generations of industry credibility and trust</li>
                <li>• Direct connection to active laundromat owners and investors</li>
                <li>• Proven track record in the commercial laundry industry</li>
              </ul>
            </div>
          </TabsContent>
        </Tabs>

        <div className="border-t pt-4 mt-6">
          <div className="text-center text-sm text-gray-600">
            <p>Questions? Email us directly at <strong>thelaundromatfb@gmail.com</strong></p>
            <p className="mt-1">Nick Kremers - Leader of 65K+ "The Laundromat" Facebook Group</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}