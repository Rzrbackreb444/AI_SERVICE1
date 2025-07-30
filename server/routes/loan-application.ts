import type { Express } from "express";
import { z } from "zod";

const loanApplicationSchema = z.object({
  loanAmount: z.string(),
  loanType: z.string(),
  businessType: z.string(),
  monthlyRevenue: z.string().optional(),
  creditScore: z.string(),
  applicantName: z.string(),
  email: z.string().email(),
  phone: z.string(),
  businessName: z.string().optional(),
  businessAddress: z.string().optional(),
  yearsInBusiness: z.string().optional(),
  currentDebt: z.string().optional(),
  collateral: z.string().optional(),
  useOfFunds: z.string().optional()
});

export function registerLoanRoutes(app: Express) {
  
  // Submit loan pre-application
  app.post("/api/loan-application", async (req, res) => {
    try {
      const applicationData = loanApplicationSchema.parse(req.body);
      
      // In production, this would:
      // 1. Save to database
      // 2. Send email notifications
      // 3. Integrate with lender APIs
      // 4. Generate application ID
      
      console.log('Loan Application Received:', {
        amount: applicationData.loanAmount,
        type: applicationData.loanType,
        business: applicationData.businessType,
        applicant: applicationData.applicantName,
        email: applicationData.email,
        timestamp: new Date().toISOString()
      });

      // Generate application ID
      const applicationId = `TLFG-${Date.now()}-${Math.random().toString(36).substring(7).toUpperCase()}`;
      
      res.json({
        success: true,
        applicationId,
        message: "Pre-application submitted successfully. Our funding specialists will contact you within 24 hours.",
        estimatedResponse: "24 hours",
        nextSteps: [
          "Document collection assistance",
          "Credit analysis and optimization recommendations", 
          "Lender matching and introductions",
          "Application preparation and submission",
          "Closing coordination and support"
        ]
      });
      
    } catch (error) {
      console.error('Loan application error:', error);
      res.status(400).json({
        success: false,
        error: "Invalid application data",
        message: "Please check all required fields and try again"
      });
    }
  });

  // Calculate loan estimates
  app.post("/api/loan-estimate", async (req, res) => {
    try {
      const { loanAmount, creditScore, loanType, businessType } = req.body;
      
      const amount = parseFloat(loanAmount);
      if (!amount || amount < 50000) {
        return res.status(400).json({
          error: "Minimum loan amount is $50,000"
        });
      }

      // Calculate estimates based on loan type and credit score
      let baseRate = 0.065; // 6.5% base rate
      
      // Adjust rate based on credit score
      switch (creditScore) {
        case 'excellent': baseRate -= 0.01; break; // 5.5%
        case 'good': baseRate -= 0.005; break; // 6.0%
        case 'fair': baseRate += 0.005; break; // 7.0%
        case 'poor': baseRate += 0.02; break; // 8.5%
      }
      
      // Adjust for loan type
      switch (loanType) {
        case 'startup': baseRate += 0.01; break;
        case 'equipment': baseRate -= 0.005; break;
        case 'acquisition': baseRate += 0.005; break;
      }
      
      // Calculate payment scenarios
      const terms = [60, 84, 120]; // 5, 7, 10 years
      const payments = terms.map(months => {
        const monthlyRate = baseRate / 12;
        const payment = (amount * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                       (Math.pow(1 + monthlyRate, months) - 1);
        return {
          term: `${Math.round(months/12)} years`,
          months,
          monthlyPayment: Math.round(payment),
          totalPayment: Math.round(payment * months),
          totalInterest: Math.round((payment * months) - amount)
        };
      });
      
      res.json({
        loanAmount: amount,
        estimatedRate: (baseRate * 100).toFixed(2) + '%',
        payments,
        recommended: payments[1], // 7-year term
        qualifications: {
          minCreditScore: creditScore === 'poor' ? 550 : 600,
          downPayment: loanType === 'startup' ? '10-20%' : '0-10%',
          timeInBusiness: loanType === 'startup' ? 'None' : '2+ years',
          cashFlow: 'Positive or projected positive'
        }
      });
      
    } catch (error) {
      console.error('Loan estimate error:', error);
      res.status(500).json({
        error: "Calculation error",
        message: "Unable to generate estimate. Please try again."
      });
    }
  });

  // Get financing programs
  app.get("/api/financing-programs", async (req, res) => {
    res.json({
      programs: [
        {
          id: 'sba-7a',
          name: 'SBA 7(a) Loans',
          description: 'Government-backed loans with favorable terms',
          maxAmount: '$5,000,000',
          downPayment: '10%',
          terms: '10-25 years',
          rates: '5.5-8.5%',
          bestFor: ['Startups', 'Real estate purchase', 'Working capital'],
          advantages: [
            'Low down payment requirements',
            'Long repayment terms', 
            'Competitive interest rates',
            'Government backing reduces lender risk'
          ]
        },
        {
          id: 'equipment-financing',
          name: 'Equipment Financing',
          description: 'Finance commercial laundry equipment',
          maxAmount: '$2,000,000',
          downPayment: '0-20%',
          terms: '3-7 years',
          rates: '4.5-9%',
          bestFor: ['Equipment purchase', 'Equipment upgrades', 'Fleet expansion'],
          advantages: [
            '100% financing available',
            'Equipment serves as collateral',
            'Fast approval process',
            'Tax benefits available'
          ]
        },
        {
          id: 'business-acquisition',
          name: 'Business Acquisition Loans',
          description: 'Purchase existing laundromat businesses',
          maxAmount: '$3,000,000',
          downPayment: '10-25%',
          terms: '5-10 years',
          rates: '6-10%',
          bestFor: ['Buying existing business', 'Multi-location acquisition', 'Franchise purchase'],
          advantages: [
            'Cash flow based approval',
            'Seller financing options',
            'Due diligence support',
            'Experienced business evaluation'
          ]
        },
        {
          id: 'line-of-credit',
          name: 'Business Line of Credit',
          description: 'Flexible financing for working capital',
          maxAmount: '$500,000',
          downPayment: 'None',
          terms: 'Revolving',
          rates: '7-12%',
          bestFor: ['Working capital', 'Seasonal fluctuations', 'Emergency repairs'],
          advantages: [
            'Draw funds as needed',
            'Pay interest only on used funds',
            'Renewable credit line',
            'Quick access to capital'
          ]
        }
      ]
    });
  });
}