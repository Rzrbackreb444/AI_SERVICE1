import { Button } from "@/components/ui/button";
import { STARTUP_FUNDING_CONFIG } from "@shared/white-label-config";
import { ExternalLink, Mail } from "lucide-react";

interface FundingRouterProps {
  fundingType: "startup" | "general" | "equipment" | "working-capital" | "commercial-real-estate";
  className?: string;
}

export default function FundingRouter({ fundingType, className = "" }: FundingRouterProps) {
  const partnerLink = STARTUP_FUNDING_CONFIG.partnerLink;
  const contactEmail = STARTUP_FUNDING_CONFIG.contactEmail;
  
  const handleStartupFunding = () => {
    const subject = encodeURIComponent("Startup Business Funding Consultation Request");
    const body = encodeURIComponent(`
Hello LaundryIQ Team,

I'm interested in startup business funding consultation. Please provide information about:

- SBA 7(a) Loans for new businesses
- Equipment financing options
- Working capital solutions
- Business startup guidance

My business type: _______________
Funding amount needed: $__________
Timeline: _______________

Please contact me to discuss next steps.

Best regards,
[Your Name]
[Your Phone]
[Your Email]
    `);
    
    window.open(`mailto:${contactEmail}?subject=${subject}&body=${body}`, '_blank');
  };

  const handleGeneralFunding = () => {
    // Route all other funding types to partner link
    window.open(partnerLink, '_blank');
  };

  const getFundingTypeDisplay = () => {
    const types = {
      startup: "Startup Business Loans",
      general: "General Business Financing", 
      equipment: "Equipment Financing",
      "working-capital": "Working Capital",
      "commercial-real-estate": "Commercial Real Estate"
    };
    return types[fundingType] || "Business Funding";
  };

  return (
    <div className={`flex flex-col sm:flex-row gap-4 ${className}`}>
      {fundingType === "startup" ? (
        <>
          <Button 
            onClick={handleStartupFunding}
            className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            Contact LaundryIQ for Startup Loans
          </Button>
          <Button 
            onClick={handleGeneralFunding}
            variant="outline"
            className="border-blue-500 text-blue-600 hover:bg-blue-50 flex items-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            Explore Partner Options
          </Button>
        </>
      ) : (
        <>
          <Button 
            onClick={handleGeneralFunding}
            className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white flex items-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            Apply for {getFundingTypeDisplay()}
          </Button>
          <Button 
            onClick={handleStartupFunding}
            variant="outline"
            className="border-green-500 text-green-600 hover:bg-green-50 flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            Consult with LaundryIQ
          </Button>
        </>
      )}
    </div>
  );
}