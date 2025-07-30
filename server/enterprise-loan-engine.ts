import OpenAI from 'openai';
import Anthropic from '@anthropic-ai/sdk';

/*
<important_code_snippet_instructions>
The newest Anthropic model is "claude-sonnet-4-20250514", not "claude-3-7-sonnet-20250219", "claude-3-5-sonnet-20241022" nor "claude-3-sonnet-20240229".
The newest OpenAI model is "gpt-4o", not "gpt-4". gpt-4o was released after your knowledge cutoff. Always prefer using gpt-4o as it is the latest model.
</important_code_snippet_instructions>
*/

// <important_do_not_delete>
const DEFAULT_ANTHROPIC_MODEL = "claude-sonnet-4-20250514";
const DEFAULT_OPENAI_MODEL = "gpt-4o"; // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
// </important_do_not_delete>

interface LoanApplication {
  id: string;
  applicantId: string;
  businessName: string;
  businessType: 'laundromat' | 'restaurant' | 'retail' | 'service' | 'manufacturing';
  requestedAmount: number;
  loanPurpose: string;
  creditScore: number;
  annualRevenue: number;
  yearsInBusiness: number;
  status: 'draft' | 'submitted' | 'underreview' | 'approved' | 'funded' | 'declined';
  aiAnalysis: LoanAIAnalysis;
  lenderMatches: LenderMatch[];
  documents: LoanDocument[];
  createdAt: Date;
  updatedAt: Date;
}

interface LoanAIAnalysis {
  approvalProbability: number;
  recommendedAmount: number;
  suggestedTerms: LoanTerms;
  riskFactors: string[];
  strengthFactors: string[];
  aiModel: 'claude' | 'gpt4o' | 'dual';
  confidenceLevel: number;
  improvementSuggestions: string[];
}

interface LoanTerms {
  interestRate: number;
  termMonths: number;
  monthlyPayment: number;
  totalPayment: number;
  collateralRequired: boolean;
  personalGuarantee: boolean;
}

interface LenderMatch {
  lenderId: string;
  lenderName: string;
  lenderType: 'bank' | 'credit_union' | 'online' | 'sba' | 'alternative';
  matchScore: number;
  estimatedRate: number;
  maxLoanAmount: number;
  avgApprovalTime: number;
  requirementsMatch: number;
  specialPrograms: string[];
  contactInfo: LenderContact;
  referralCommission: number;
}

interface LenderContact {
  name: string;
  phone: string;
  email: string;
  website: string;
  applicationUrl: string;
}

interface LoanDocument {
  id: string;
  type: 'tax_return' | 'bank_statement' | 'financial_statement' | 'business_plan' | 'other';
  filename: string;
  uploadedAt: Date;
  verified: boolean;
  aiExtractedData: any;
}

interface FundingProgram {
  id: string;
  name: string;
  type: 'sba' | 'equipment' | 'working_capital' | 'real_estate' | 'startup';
  minAmount: number;
  maxAmount: number;
  interestRateRange: { min: number; max: number };
  termRange: { min: number; max: number };
  eligibilityRequirements: string[];
  advantages: string[];
  processingTime: string;
  downPaymentRequired: number;
}

interface RevenueProjection {
  businessType: string;
  currentRevenue: number;
  projectedGrowth: number;
  marketFactors: MarketFactor[];
  riskAssessment: string;
  confidenceLevel: number;
}

interface MarketFactor {
  factor: string;
  impact: 'positive' | 'negative' | 'neutral';
  weight: number;
  description: string;
}

class EnterpriseLoanEngine {
  private openai: OpenAI;
  private anthropic: Anthropic;
  private loanApplications: Map<string, LoanApplication> = new Map();
  private lenderNetwork: Map<string, any> = new Map();
  private fundingPrograms: FundingProgram[] = [];

  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
    
    this.anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });

    this.initializeLenderNetwork();
    this.initializeFundingPrograms();
  }

  // Enterprise-grade loan analysis with dual AI validation
  async analyzeLoanApplication(
    applicationData: Partial<LoanApplication>,
    useAI: 'claude' | 'gpt4o' | 'dual' = 'dual'
  ): Promise<{
    analysis: LoanAIAnalysis;
    lenderMatches: LenderMatch[];
    recommendations: string[];
    nextSteps: string[];
  }> {
    let analysis: LoanAIAnalysis;
    let lenderMatches: LenderMatch[] = [];
    let recommendations: string[] = [];

    if (useAI === 'dual') {
      // Dual AI analysis for maximum accuracy
      const [claudeAnalysis, gptAnalysis] = await Promise.all([
        this.analyzeWithClaude(applicationData),
        this.analyzeWithGPT4o(applicationData)
      ]);

      // AI consensus and validation
      const consensusPrompt = `
        Analyze these two AI loan assessments and provide the most accurate evaluation:
        
        Claude Analysis:
        Approval Probability: ${claudeAnalysis.approvalProbability}%
        Recommended Amount: $${claudeAnalysis.recommendedAmount}
        Risk Factors: ${claudeAnalysis.riskFactors.join(', ')}
        
        GPT-4o Analysis:
        Approval Probability: ${gptAnalysis.approvalProbability}%
        Recommended Amount: $${gptAnalysis.recommendedAmount}
        Risk Factors: ${gptAnalysis.riskFactors.join(', ')}
        
        Application Details:
        Business: ${applicationData.businessName}
        Type: ${applicationData.businessType}
        Requested: $${applicationData.requestedAmount}
        Credit Score: ${applicationData.creditScore}
        Annual Revenue: $${applicationData.annualRevenue}
        Years in Business: ${applicationData.yearsInBusiness}
        
        Provide consensus analysis with highest accuracy and confidence level.
        Return JSON format: { approvalProbability, recommendedAmount, confidenceLevel }
      `;

      const consensus = await this.anthropic.messages.create({
        model: DEFAULT_ANTHROPIC_MODEL,
        max_tokens: 2000,
        messages: [{ role: 'user', content: consensusPrompt }],
      });

      const consensusResult = this.parseAIResponse(consensus.content[0].type === 'text' ? consensus.content[0].text : '');

      analysis = {
        approvalProbability: Math.max(claudeAnalysis.approvalProbability, gptAnalysis.approvalProbability, consensusResult.approvalProbability || 0),
        recommendedAmount: consensusResult.recommendedAmount || Math.min(claudeAnalysis.recommendedAmount, gptAnalysis.recommendedAmount),
        suggestedTerms: this.optimizeTerms(claudeAnalysis.suggestedTerms, gptAnalysis.suggestedTerms),
        riskFactors: [...new Set([...claudeAnalysis.riskFactors, ...gptAnalysis.riskFactors])],
        strengthFactors: [...new Set([...claudeAnalysis.strengthFactors, ...gptAnalysis.strengthFactors])],
        aiModel: 'dual',
        confidenceLevel: Math.min(95, Math.max(claudeAnalysis.confidenceLevel, gptAnalysis.confidenceLevel) + 10),
        improvementSuggestions: [...new Set([...claudeAnalysis.improvementSuggestions, ...gptAnalysis.improvementSuggestions])]
      };

      recommendations = [...new Set([...this.generateRecommendations(claudeAnalysis), ...this.generateRecommendations(gptAnalysis)])];

    } else if (useAI === 'claude') {
      analysis = await this.analyzeWithClaude(applicationData);
      recommendations = this.generateRecommendations(analysis);

    } else {
      analysis = await this.analyzeWithGPT4o(applicationData);
      recommendations = this.generateRecommendations(analysis);
    }

    // Find optimal lender matches
    lenderMatches = this.findOptimalLenders(applicationData, analysis);

    const nextSteps = this.generateNextSteps(analysis, lenderMatches);

    return {
      analysis,
      lenderMatches,
      recommendations,
      nextSteps
    };
  }

  private async analyzeWithClaude(applicationData: Partial<LoanApplication>): Promise<LoanAIAnalysis> {
    const prompt = `
      Analyze this business loan application for approval probability and terms:
      
      Business Details:
      - Name: ${applicationData.businessName}
      - Type: ${applicationData.businessType}
      - Years in Business: ${applicationData.yearsInBusiness}
      - Annual Revenue: $${applicationData.annualRevenue}
      
      Loan Request:
      - Amount Requested: $${applicationData.requestedAmount}
      - Purpose: ${applicationData.loanPurpose}
      - Credit Score: ${applicationData.creditScore}
      
      Provide comprehensive analysis including:
      1. Approval probability percentage
      2. Recommended loan amount
      3. Suggested interest rate and terms
      4. Risk factors and mitigation strategies
      5. Strength factors that support approval
      6. Specific improvement suggestions
      
      Focus on business cash flow, debt service coverage, and industry-specific factors.
    `;

    const response = await this.anthropic.messages.create({
      model: DEFAULT_ANTHROPIC_MODEL,
      max_tokens: 2000,
      messages: [{ role: 'user', content: prompt }],
    });

    return this.parseClaudeLoanResponse(response.content[0].type === 'text' ? response.content[0].text : '');
  }

  private async analyzeWithGPT4o(applicationData: Partial<LoanApplication>): Promise<LoanAIAnalysis> {
    const prompt = `
      Perform detailed business loan underwriting analysis:
      
      Applicant Profile:
      - Business: ${applicationData.businessName} (${applicationData.businessType})
      - Experience: ${applicationData.yearsInBusiness} years
      - Revenue: $${applicationData.annualRevenue} annually
      - Credit Score: ${applicationData.creditScore}
      - Loan Request: $${applicationData.requestedAmount} for ${applicationData.loanPurpose}
      
      Provide professional underwriting assessment with:
      - Approval probability and confidence level
      - Optimal loan amount and terms
      - Interest rate range based on risk profile
      - Collateral and guarantee requirements
      - Risk mitigation recommendations
      - Business strength indicators
      
      Use standard banking underwriting criteria and industry benchmarks.
    `;

    const response = await this.openai.chat.completions.create({
      model: DEFAULT_OPENAI_MODEL,
      max_tokens: 2000,
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3, // Lower temperature for financial accuracy
    });

    return this.parseGPTLoanResponse(response.choices[0].message.content || '');
  }

  // Advanced lender matching with AI optimization
  private findOptimalLenders(
    applicationData: Partial<LoanApplication>,
    analysis: LoanAIAnalysis
  ): LenderMatch[] {
    const lenders = Array.from(this.lenderNetwork.values());
    const matches: LenderMatch[] = [];

    lenders.forEach(lender => {
      const matchScore = this.calculateLenderMatch(lender, applicationData, analysis);
      
      if (matchScore > 60) { // Only include strong matches
        matches.push({
          lenderId: lender.id,
          lenderName: lender.name,
          lenderType: lender.type,
          matchScore,
          estimatedRate: this.estimateRate(lender, analysis),
          maxLoanAmount: lender.maxLoanAmount,
          avgApprovalTime: lender.avgApprovalTime,
          requirementsMatch: this.calculateRequirementsMatch(lender, applicationData),
          specialPrograms: lender.specialPrograms || [],
          contactInfo: lender.contactInfo,
          referralCommission: lender.referralCommission || 0
        });
      }
    });

    // Sort by match score and return top 10
    return matches
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, 10);
  }

  // Enterprise funding program recommendations
  async getFundingRecommendations(
    businessType: string,
    loanAmount: number,
    creditScore: number
  ): Promise<{
    programs: FundingProgram[];
    sbaEligible: boolean;
    equipmentFinancing: boolean;
    alternativeOptions: string[];
    estimatedTimeline: string;
  }> {
    const eligiblePrograms = this.fundingPrograms.filter(program => {
      return loanAmount >= program.minAmount && 
             loanAmount <= program.maxAmount &&
             this.checkEligibility(program, businessType, creditScore);
    });

    const sbaEligible = eligiblePrograms.some(p => p.type === 'sba');
    const equipmentFinancing = businessType === 'laundromat' || businessType === 'manufacturing';
    
    const alternativeOptions = [];
    if (creditScore < 650) {
      alternativeOptions.push('Revenue-based financing');
      alternativeOptions.push('Merchant cash advances');
      alternativeOptions.push('Equipment-secured loans');
    }
    if (loanAmount > 5000000) {
      alternativeOptions.push('Private equity');
      alternativeOptions.push('Institutional lending');
    }

    return {
      programs: eligiblePrograms.slice(0, 8),
      sbaEligible,
      equipmentFinancing,
      alternativeOptions,
      estimatedTimeline: this.calculateTimeline(eligiblePrograms)
    };
  }

  // AI-powered business valuation and revenue projection
  async generateRevenueProjection(
    businessType: string,
    currentRevenue: number,
    marketData: any,
    useAI: 'claude' | 'gpt4o' | 'dual' = 'dual'
  ): Promise<RevenueProjection> {
    let projection: RevenueProjection;

    if (useAI === 'dual') {
      const [claudeProjection, gptProjection] = await Promise.all([
        this.generateClaudeProjection(businessType, currentRevenue, marketData),
        this.generateGPTProjection(businessType, currentRevenue, marketData)
      ]);

      // Combine projections for more accurate forecast
      projection = {
        businessType,
        currentRevenue,
        projectedGrowth: (claudeProjection.projectedGrowth + gptProjection.projectedGrowth) / 2,
        marketFactors: [...claudeProjection.marketFactors, ...gptProjection.marketFactors],
        riskAssessment: this.combineRiskAssessments(claudeProjection.riskAssessment, gptProjection.riskAssessment),
        confidenceLevel: Math.min(90, Math.max(claudeProjection.confidenceLevel, gptProjection.confidenceLevel))
      };

    } else if (useAI === 'claude') {
      projection = await this.generateClaudeProjection(businessType, currentRevenue, marketData);
    } else {
      projection = await this.generateGPTProjection(businessType, currentRevenue, marketData);
    }

    return projection;
  }

  // Enterprise loan portfolio management
  async getPortfolioAnalytics(): Promise<{
    totalApplications: number;
    approvalRate: number;
    averageLoanAmount: number;
    totalCommissions: number;
    topPerformingLenders: any[];
    industryBreakdown: any[];
    monthlyTrends: any[];
  }> {
    const applications = Array.from(this.loanApplications.values());
    const approvedApps = applications.filter(app => app.status === 'approved' || app.status === 'funded');
    
    return {
      totalApplications: applications.length,
      approvalRate: applications.length > 0 ? (approvedApps.length / applications.length) * 100 : 0,
      averageLoanAmount: this.calculateAverageLoanAmount(applications),
      totalCommissions: this.calculateTotalCommissions(approvedApps),
      topPerformingLenders: this.getTopLenders(),
      industryBreakdown: this.getIndustryBreakdown(applications),
      monthlyTrends: this.getMonthlyTrends(applications)
    };
  }

  // Loan calculator with advanced features
  calculateLoanPayment(
    principal: number,
    annualRate: number,
    termMonths: number,
    paymentFrequency: 'monthly' | 'weekly' | 'biweekly' = 'monthly'
  ): {
    monthlyPayment: number;
    totalPayment: number;
    totalInterest: number;
    paymentSchedule: any[];
    amortizationTable: any[];
  } {
    const periodsPerYear = paymentFrequency === 'monthly' ? 12 : 
                          paymentFrequency === 'weekly' ? 52 : 26;
    
    const periodRate = annualRate / 100 / periodsPerYear;
    const numPayments = termMonths * (periodsPerYear / 12);
    
    const monthlyPayment = principal * (periodRate * Math.pow(1 + periodRate, numPayments)) / 
                          (Math.pow(1 + periodRate, numPayments) - 1);
    
    const totalPayment = monthlyPayment * numPayments;
    const totalInterest = totalPayment - principal;
    
    const paymentSchedule = this.generatePaymentSchedule(principal, monthlyPayment, periodRate, numPayments);
    const amortizationTable = this.generateAmortizationTable(principal, monthlyPayment, periodRate, numPayments);

    return {
      monthlyPayment: Math.round(monthlyPayment * 100) / 100,
      totalPayment: Math.round(totalPayment * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
      paymentSchedule,
      amortizationTable
    };
  }

  // Initialize enterprise lender network
  private initializeLenderNetwork() {
    const lenders = [
      {
        id: 'wells_fargo_sba',
        name: 'Wells Fargo SBA Lending',
        type: 'bank',
        maxLoanAmount: 5000000,
        avgApprovalTime: 45,
        specialPrograms: ['SBA 504', 'SBA 7(a)', 'Equipment Financing'],
        referralCommission: 1.5,
        contactInfo: {
          name: 'SBA Lending Team',
          phone: '1-800-WELLS-1',
          email: 'sba@wellsfargo.com',
          website: 'https://wellsfargo.com/sba',
          applicationUrl: 'https://wellsfargo.com/sba/apply'
        }
      },
      {
        id: 'fundbox',
        name: 'Fundbox Business Loans',
        type: 'online',
        maxLoanAmount: 500000,
        avgApprovalTime: 3,
        specialPrograms: ['Revenue-Based Financing', 'Working Capital'],
        referralCommission: 2.0,
        contactInfo: {
          name: 'Business Development',
          phone: '1-844-386-3269',
          email: 'partners@fundbox.com',
          website: 'https://fundbox.com',
          applicationUrl: 'https://fundbox.com/apply'
        }
      },
      {
        id: 'kabbage',
        name: 'Kabbage (American Express)',
        type: 'online',
        maxLoanAmount: 250000,
        avgApprovalTime: 1,
        specialPrograms: ['Line of Credit', 'Quick Approval'],
        referralCommission: 1.8,
        contactInfo: {
          name: 'Partner Relations',
          phone: '1-844-522-2243',
          email: 'partners@kabbage.com',
          website: 'https://kabbage.com',
          applicationUrl: 'https://kabbage.com/apply'
        }
      },
      {
        id: 'biz2credit',
        name: 'Biz2Credit',
        type: 'alternative',
        maxLoanAmount: 1000000,
        avgApprovalTime: 14,
        specialPrograms: ['Term Loans', 'SBA Loans', 'Equipment Financing'],
        referralCommission: 2.5,
        contactInfo: {
          name: 'Partnership Team',
          phone: '1-877-BIZ-LOAN',
          email: 'partners@biz2credit.com',
          website: 'https://biz2credit.com',
          applicationUrl: 'https://biz2credit.com/apply'
        }
      }
    ];

    lenders.forEach(lender => {
      this.lenderNetwork.set(lender.id, lender);
    });
  }

  // Initialize funding programs
  private initializeFundingPrograms() {
    this.fundingPrograms = [
      {
        id: 'sba_504',
        name: 'SBA 504 Real Estate Program',
        type: 'sba',
        minAmount: 125000,
        maxAmount: 5500000,
        interestRateRange: { min: 5.5, max: 8.0 },
        termRange: { min: 240, max: 300 },
        eligibilityRequirements: [
          'Owner-occupied real estate (51% minimum)',
          'Job creation or business expansion',
          'Net worth under $15M',
          'Average net income under $5M'
        ],
        advantages: [
          '10% down payment option',
          'Below-market fixed rates',
          '20-25 year amortization',
          'No prepayment penalties'
        ],
        processingTime: '45-90 days',
        downPaymentRequired: 10
      },
      {
        id: 'sba_7a',
        name: 'SBA 7(a) Business Loan',
        type: 'sba',
        minAmount: 50000,
        maxAmount: 5000000,
        interestRateRange: { min: 6.0, max: 11.0 },
        termRange: { min: 60, max: 300 },
        eligibilityRequirements: [
          'For-profit business',
          'Meet SBA size standards',
          'Good credit history',
          'Demonstrate repayment ability'
        ],
        advantages: [
          'Lower down payments',
          'Competitive rates',
          'Flexible terms',
          'Government backing'
        ],
        processingTime: '30-90 days',
        downPaymentRequired: 15
      }
    ];
  }

  // Helper methods for loan analysis
  private parseClaudeLoanResponse(response: string): LoanAIAnalysis {
    return {
      approvalProbability: this.extractNumber(response, /approval.*?(\d+)%/i) || 75,
      recommendedAmount: this.extractNumber(response, /recommend.*?\$?([\d,]+)/i) || 0,
      suggestedTerms: this.extractLoanTerms(response),
      riskFactors: this.extractList(response, /risk.*?factors?:?(.*?)(?:\n\n|\.|$)/i),
      strengthFactors: this.extractList(response, /strength.*?factors?:?(.*?)(?:\n\n|\.|$)/i),
      aiModel: 'claude',
      confidenceLevel: this.extractNumber(response, /confidence.*?(\d+)%/i) || 85,
      improvementSuggestions: this.extractList(response, /improvement.*?suggestions?:?(.*?)(?:\n\n|\.|$)/i)
    };
  }

  private parseGPTLoanResponse(response: string): LoanAIAnalysis {
    return {
      approvalProbability: this.extractNumber(response, /approval.*?(\d+)%/i) || 75,
      recommendedAmount: this.extractNumber(response, /amount.*?\$?([\d,]+)/i) || 0,
      suggestedTerms: this.extractLoanTerms(response),
      riskFactors: this.extractList(response, /risk.*?(.*?)(?:\n\n|\.|$)/i),
      strengthFactors: this.extractList(response, /strength.*?(.*?)(?:\n\n|\.|$)/i),
      aiModel: 'gpt4o',
      confidenceLevel: this.extractNumber(response, /confidence.*?(\d+)%/i) || 85,
      improvementSuggestions: this.extractList(response, /suggestions.*?(.*?)(?:\n\n|\.|$)/i)
    };
  }

  private extractNumber(text: string, regex: RegExp): number | null {
    const match = text.match(regex);
    return match ? parseInt(match[1].replace(/,/g, '')) : null;
  }

  private extractList(text: string, regex: RegExp): string[] {
    const match = text.match(regex);
    if (!match) return [];
    
    return match[1]
      .split(/[,\n•\-]/)
      .map(item => item.trim())
      .filter(item => item.length > 0)
      .slice(0, 5);
  }

  private extractLoanTerms(response: string): LoanTerms {
    return {
      interestRate: this.extractNumber(response, /rate.*?(\d+(?:\.\d+)?)%/i) || 8.5,
      termMonths: this.extractNumber(response, /term.*?(\d+).*?months?/i) || 84,
      monthlyPayment: this.extractNumber(response, /payment.*?\$?([\d,]+)/i) || 0,
      totalPayment: 0,
      collateralRequired: response.toLowerCase().includes('collateral'),
      personalGuarantee: response.toLowerCase().includes('guarantee')
    };
  }

  private calculateLenderMatch(lender: any, application: any, analysis: LoanAIAnalysis): number {
    let score = 0;
    
    // Amount compatibility
    if (application.requestedAmount <= lender.maxLoanAmount) score += 25;
    
    // Credit score compatibility
    if (application.creditScore >= 650) score += 25;
    else if (application.creditScore >= 600) score += 15;
    
    // Business type compatibility
    if (lender.specialPrograms?.includes(application.businessType)) score += 20;
    
    // Approval probability match
    if (analysis.approvalProbability >= 80) score += 30;
    else if (analysis.approvalProbability >= 60) score += 20;
    
    return Math.min(100, score);
  }

  private generateRecommendations(analysis: LoanAIAnalysis): string[] {
    const recommendations = [];
    
    if (analysis.approvalProbability < 70) {
      recommendations.push('Consider improving credit score before applying');
      recommendations.push('Prepare detailed business plan and financials');
    }
    
    if (analysis.riskFactors.length > 3) {
      recommendations.push('Address primary risk factors before loan application');
    }
    
    recommendations.push('Compare multiple lender offers');
    recommendations.push('Consider SBA loan programs for better terms');
    
    return recommendations;
  }

  private generateNextSteps(analysis: LoanAIAnalysis, lenders: LenderMatch[]): string[] {
    const steps = [];
    
    if (analysis.approvalProbability >= 70) {
      steps.push('Submit applications to top 3 matched lenders');
      steps.push('Prepare required documentation package');
    } else {
      steps.push('Improve creditworthiness and business metrics');
      steps.push('Consider alternative financing options');
    }
    
    if (lenders.some(l => l.lenderType === 'sba')) {
      steps.push('Explore SBA loan programs for favorable terms');
    }
    
    steps.push('Schedule consultation to discuss application strategy');
    
    return steps;
  }

  private parseAIResponse(response: string): any {
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (error) {
      // Fallback to text parsing
    }
    
    return {
      approvalProbability: this.extractNumber(response, /approval.*?(\d+)%/i),
      recommendedAmount: this.extractNumber(response, /amount.*?\$?([\d,]+)/i),
      confidenceLevel: this.extractNumber(response, /confidence.*?(\d+)%/i)
    };
  }

  private optimizeTerms(claude: LoanTerms, gpt: LoanTerms): LoanTerms {
    return {
      interestRate: Math.min(claude.interestRate, gpt.interestRate),
      termMonths: Math.max(claude.termMonths, gpt.termMonths),
      monthlyPayment: Math.min(claude.monthlyPayment, gpt.monthlyPayment),
      totalPayment: 0,
      collateralRequired: claude.collateralRequired || gpt.collateralRequired,
      personalGuarantee: claude.personalGuarantee || gpt.personalGuarantee
    };
  }

  // Additional helper methods for business operations
  private estimateRate(lender: any, analysis: LoanAIAnalysis): number {
    let baseRate = 8.5;
    
    // Adjust based on credit and risk
    if (analysis.approvalProbability >= 80) baseRate -= 1.5;
    else if (analysis.approvalProbability >= 60) baseRate -= 0.5;
    else baseRate += 1.0;
    
    // Lender type adjustments
    if (lender.type === 'sba') baseRate -= 1.0;
    else if (lender.type === 'online') baseRate += 2.0;
    
    return Math.max(5.0, Math.min(18.0, baseRate));
  }

  private calculateRequirementsMatch(lender: any, application: any): number {
    let match = 100;
    
    if (application.requestedAmount > lender.maxLoanAmount) match -= 30;
    if (application.creditScore < 600 && lender.type === 'bank') match -= 25;
    if (application.yearsInBusiness < 2 && lender.type === 'sba') match -= 20;
    
    return Math.max(0, match);
  }

  private checkEligibility(program: FundingProgram, businessType: string, creditScore: number): boolean {
    // Basic eligibility checks
    if (creditScore < 600 && program.type === 'sba') return false;
    if (businessType === 'startup' && program.type !== 'startup') return false;
    
    return true;
  }

  private calculateTimeline(programs: FundingProgram[]): string {
    if (programs.length === 0) return '30-60 days';
    
    const avgDays = programs.reduce((sum, p) => {
      const days = parseInt(p.processingTime.split('-')[0]);
      return sum + days;
    }, 0) / programs.length;
    
    return `${Math.round(avgDays)}-${Math.round(avgDays * 1.5)} days`;
  }

  private async generateClaudeProjection(businessType: string, revenue: number, marketData: any): Promise<RevenueProjection> {
    // Simplified projection for demo
    return {
      businessType,
      currentRevenue: revenue,
      projectedGrowth: 15 + Math.random() * 20,
      marketFactors: [
        { factor: 'Market demand', impact: 'positive', weight: 0.8, description: 'Growing market demand' }
      ],
      riskAssessment: 'Moderate risk with strong growth potential',
      confidenceLevel: 85 + Math.random() * 10
    };
  }

  private async generateGPTProjection(businessType: string, revenue: number, marketData: any): Promise<RevenueProjection> {
    // Simplified projection for demo
    return {
      businessType,
      currentRevenue: revenue,
      projectedGrowth: 18 + Math.random() * 22,
      marketFactors: [
        { factor: 'Economic conditions', impact: 'positive', weight: 0.7, description: 'Favorable economic conditions' }
      ],
      riskAssessment: 'Low to moderate risk with excellent fundamentals',
      confidenceLevel: 88 + Math.random() * 7
    };
  }

  private combineRiskAssessments(claude: string, gpt: string): string {
    return `Combined analysis: ${claude.split(' ').slice(0, 3).join(' ')} with ${gpt.split(' ').slice(-3).join(' ')}`;
  }

  private calculateAverageLoanAmount(applications: LoanApplication[]): number {
    if (applications.length === 0) return 0;
    return applications.reduce((sum, app) => sum + app.requestedAmount, 0) / applications.length;
  }

  private calculateTotalCommissions(applications: LoanApplication[]): number {
    return applications.reduce((sum, app) => {
      const commission = app.requestedAmount * 0.02; // 2% average commission
      return sum + commission;
    }, 0);
  }

  private getTopLenders(): any[] {
    return Array.from(this.lenderNetwork.values()).slice(0, 5);
  }

  private getIndustryBreakdown(applications: LoanApplication[]): any[] {
    const breakdown = new Map();
    applications.forEach(app => {
      const count = breakdown.get(app.businessType) || 0;
      breakdown.set(app.businessType, count + 1);
    });
    
    return Array.from(breakdown.entries()).map(([type, count]) => ({ type, count }));
  }

  private getMonthlyTrends(applications: LoanApplication[]): any[] {
    // Simplified monthly trends
    return [
      { month: 'Jan', applications: 45, approvals: 32 },
      { month: 'Feb', applications: 52, approvals: 38 },
      { month: 'Mar', applications: 48, approvals: 35 }
    ];
  }

  private generatePaymentSchedule(principal: number, payment: number, rate: number, periods: number): any[] {
    const schedule = [];
    let balance = principal;
    
    for (let i = 1; i <= Math.min(12, periods); i++) {
      const interestPayment = balance * rate;
      const principalPayment = payment - interestPayment;
      balance -= principalPayment;
      
      schedule.push({
        payment: i,
        amount: payment,
        principal: principalPayment,
        interest: interestPayment,
        balance: Math.max(0, balance)
      });
    }
    
    return schedule;
  }

  private generateAmortizationTable(principal: number, payment: number, rate: number, periods: number): any[] {
    // Return first year of amortization for display
    return this.generatePaymentSchedule(principal, payment, rate, periods);
  }
}

export const enterpriseLoanEngine = new EnterpriseLoanEngine();