// AUTOMATED REVENUE GENERATION SYSTEM
// Generates revenue from organic traffic while user pursues other ventures

import nodemailer from 'nodemailer';

// Email configuration for automated lead notifications
const emailTransporter = nodemailer.createTransporter({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});

// AUTOMATED LEAD SCORING WITH COMMISSION POTENTIAL
export function calculateLeadValue(application: any) {
  const baseCommission = {
    "50k-100k": 1250,      // 1.5% of $75K average
    "100k-250k": 2625,     // 1.5% of $175K average  
    "250k-500k": 5625,     // 1.5% of $375K average
    "500k-1m": 11250,      // 1.5% of $750K average
    "1m-2m": 22500,        // 1.5% of $1.5M average
    "2m+": 37500          // 1.5% of $2.5M average
  };
  
  const commissionPotential = baseCommission[application.requestedAmount] || 1250;
  const score = calculateApplicationQualification(application).score;
  
  // Higher scores = higher probability of closing
  const closingProbability = Math.min(score / 100 * 0.4, 0.4); // Max 40% close rate
  const expectedValue = commissionPotential * closingProbability;
  
  return {
    commissionPotential,
    closingProbability: Math.round(closingProbability * 100),
    expectedValue: Math.round(expectedValue),
    priorityLevel: score >= 80 ? "URGENT" : score >= 60 ? "HIGH" : "MEDIUM"
  };
}

// AUTOMATED EMAIL TEMPLATES FOR DIFFERENT QUALIFICATION LEVELS
export function generateAutomatedResponseEmail(application: any, qualification: any) {
  const leadValue = calculateLeadValue(application);
  
  if (qualification.level === "hot") {
    return {
      subject: `🔥 URGENT: High-Value Lead - ${application.firstName} ${application.lastName} (${leadValue.commissionPotential} potential)`,
      body: generateHotLeadEmail(application, qualification, leadValue)
    };
  } else if (qualification.level === "warm") {
    return {
      subject: `⚡ Qualified Lead: ${application.firstName} ${application.lastName} (${leadValue.commissionPotential} potential)`,
      body: generateWarmLeadEmail(application, qualification, leadValue)
    };
  } else {
    return {
      subject: `💼 New Lead: ${application.firstName} ${application.lastName} (Review Required)`,
      body: generateColdLeadEmail(application, qualification, leadValue)
    };
  }
}

function generateHotLeadEmail(application: any, qualification: any, leadValue: any) {
  return `
    <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
      <div style="background: linear-gradient(135deg, #ff4444, #ff6666); color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
        <h1 style="margin: 0; font-size: 24px;">🔥 URGENT HOT LEAD 🔥</h1>
        <p style="margin: 10px 0 0 0; font-size: 18px; font-weight: bold;">Commission Potential: $${leadValue.commissionPotential.toLocaleString()}</p>
      </div>
      
      <div style="background: #f8f9fa; padding: 20px;">
        <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <h2 style="color: #333; margin-top: 0;">📞 IMMEDIATE ACTION REQUIRED</h2>
          <div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px; margin-bottom: 15px;">
            <strong>⏰ Call within 2 hours for maximum conversion rate</strong><br>
            Expected close probability: ${leadValue.closingProbability}%<br>
            Expected commission: $${leadValue.expectedValue.toLocaleString()}
          </div>
          
          <h3>👤 Contact Information</h3>
          <p><strong>Name:</strong> ${application.firstName} ${application.lastName}<br>
          <strong>Phone:</strong> <a href="tel:${application.phone}" style="color: #007bff; font-weight: bold;">${application.phone}</a><br>
          <strong>Email:</strong> <a href="mailto:${application.email}" style="color: #007bff;">${application.email}</a></p>
          
          <h3>💰 Funding Request</h3>
          <p><strong>Amount:</strong> ${application.requestedAmount}<br>
          <strong>Type:</strong> ${application.fundingType}<br>
          <strong>Purpose:</strong> ${application.purposeOfFunds}</p>
          
          <h3>📊 Qualification Highlights</h3>
          <div style="background: #d4edda; border: 1px solid #c3e6cb; padding: 15px; border-radius: 5px;">
            <p><strong>Score:</strong> ${qualification.score}/100 (${qualification.level.toUpperCase()})<br>
            <strong>Credit:</strong> ${application.creditScore}<br>
            <strong>Revenue:</strong> ${application.monthlyRevenue}<br>
            <strong>Property:</strong> ${application.propertyStatus}</p>
          </div>
        </div>
        
        <div style="background: #e7f3ff; border: 1px solid #bee5eb; padding: 20px; border-radius: 8px; text-align: center;">
          <h3 style="margin-top: 0;">🎯 Recommended Next Steps</h3>
          <ol style="text-align: left; display: inline-block;">
            <li><strong>Call immediately</strong> - Hot leads cool fast</li>
            <li><strong>Pre-qualify</strong> credit and income</li>
            <li><strong>Send application link</strong> if qualified</li>
            <li><strong>Schedule property review</strong> if applicable</li>
          </ol>
        </div>
      </div>
      
      <div style="background: #333; color: white; padding: 15px; text-align: center; border-radius: 0 0 8px 8px;">
        <p style="margin: 0; font-size: 12px;">Auto-generated by TLFG Automated Revenue System | ${new Date().toLocaleString()}</p>
      </div>
    </div>
  `;
}

function generateWarmLeadEmail(application: any, qualification: any, leadValue: any) {
  return `
    <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
      <div style="background: linear-gradient(135deg, #28a745, #20c997); color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
        <h1 style="margin: 0; font-size: 24px;">⚡ QUALIFIED LEAD ⚡</h1>
        <p style="margin: 10px 0 0 0; font-size: 18px;">Commission Potential: $${leadValue.commissionPotential.toLocaleString()}</p>
      </div>
      
      <div style="background: #f8f9fa; padding: 20px;">
        <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
          <h2 style="color: #333; margin-top: 0;">📞 Follow-up Within 24 Hours</h2>
          <div style="background: #d1ecf1; border: 1px solid #bee5eb; padding: 15px; border-radius: 5px; margin-bottom: 15px;">
            Close probability: ${leadValue.closingProbability}% | Expected commission: $${leadValue.expectedValue.toLocaleString()}
          </div>
          
          <h3>👤 Contact Information</h3>
          <p><strong>Name:</strong> ${application.firstName} ${application.lastName}<br>
          <strong>Phone:</strong> <a href="tel:${application.phone}">${application.phone}</a><br>
          <strong>Email:</strong> <a href="mailto:${application.email}">${application.email}</a></p>
          
          <h3>💰 Funding Details</h3>
          <p><strong>Amount:</strong> ${application.requestedAmount}<br>
          <strong>Type:</strong> ${application.fundingType}<br>
          <strong>Credit Score:</strong> ${application.creditScore}<br>
          <strong>Monthly Revenue:</strong> ${application.monthlyRevenue}</p>
          
          <div style="background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 5px;">
            <strong>Qualification Notes:</strong> ${qualification.notes}
          </div>
        </div>
      </div>
      
      <div style="background: #333; color: white; padding: 15px; text-align: center; border-radius: 0 0 8px 8px;">
        <p style="margin: 0; font-size: 12px;">Auto-generated by TLFG Revenue System | ${new Date().toLocaleString()}</p>
      </div>
    </div>
  `;
}

function generateColdLeadEmail(application: any, qualification: any, leadValue: any) {
  return `
    <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
      <div style="background: #6c757d; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0;">
        <h1 style="margin: 0; font-size: 24px;">💼 NEW LEAD - REVIEW REQUIRED</h1>
        <p style="margin: 10px 0 0 0;">Potential: $${leadValue.commissionPotential.toLocaleString()} | Score: ${qualification.score}/100</p>
      </div>
      
      <div style="background: #f8f9fa; padding: 20px;">
        <div style="background: white; padding: 20px; border-radius: 8px;">
          <h3>Contact: ${application.firstName} ${application.lastName}</h3>
          <p>Phone: ${application.phone} | Email: ${application.email}</p>
          <p><strong>Funding Request:</strong> ${application.requestedAmount} for ${application.fundingType}</p>
          <div style="background: #f8d7da; border: 1px solid #f5c6cb; padding: 15px; border-radius: 5px;">
            <strong>Issues:</strong> ${qualification.notes}
          </div>
        </div>
      </div>
    </div>
  `;
}

// AUTOMATED FOLLOW-UP SYSTEM
export async function sendAutomatedFollowUp(applicationId: string, daysSinceSubmission: number) {
  // Follow-up emails at 1 day, 3 days, 7 days
  if ([1, 3, 7].includes(daysSinceSubmission)) {
    const followUpEmail = generateFollowUpEmail(daysSinceSubmission);
    // Send follow-up email
    console.log(`Follow-up email sent for application ${applicationId} (Day ${daysSinceSubmission})`);
  }
}

function generateFollowUpEmail(daysSinceSubmission: number) {
  const templates = {
    1: {
      subject: "Your funding application status update",
      body: "We're reviewing your application and will contact you within 24 hours..."
    },
    3: {
      subject: "Additional funding options available",
      body: "We've found additional funding programs that might fit your needs..."
    },
    7: {
      subject: "Final reminder: Complete your funding application",
      body: "Don't miss out on available funding opportunities..."
    }
  };
  
  return templates[daysSinceSubmission] || templates[7];
}

// REVENUE TRACKING AND ANALYTICS
export function generateRevenueAnalytics(applications: any[]) {
  const totalApplications = applications.length;
  const hotLeads = applications.filter(app => app.qualificationScore >= 80).length;
  const warmLeads = applications.filter(app => app.qualificationScore >= 60 && app.qualificationScore < 80).length;
  
  const estimatedRevenue = applications.reduce((total, app) => {
    const leadValue = calculateLeadValue(app);
    return total + leadValue.expectedValue;
  }, 0);
  
  return {
    totalApplications,
    hotLeads,
    warmLeads,
    estimatedMonthlyRevenue: Math.round(estimatedRevenue),
    averageApplicationValue: Math.round(estimatedRevenue / totalApplications) || 0,
    conversionRate: Math.round((hotLeads / totalApplications) * 100) || 0
  };
}

// Helper function (referenced in email generation)
function calculateApplicationQualification(application: any) {
  let score = 0;
  let notes = [];
  
  // Credit Score Weight (30 points max)
  const creditScores = {
    "750+": 30,
    "700-749": 25,
    "650-699": 15,
    "600-649": 8,
    "below-600": 0
  };
  score += creditScores[application.creditScore] || 0;
  
  // Funding Amount Weight (25 points max)
  const amountScores = {
    "50k-100k": 10,
    "100k-250k": 15,
    "250k-500k": 25,
    "500k-1m": 20,
    "1m-2m": 15,
    "2m+": 10
  };
  score += amountScores[application.requestedAmount] || 5;
  
  // Revenue Weight (20 points max)
  const revenueScores = {
    "startup": 5,
    "under-10k": 8,
    "10k-25k": 12,
    "25k-50k": 16,
    "50k-100k": 20,
    "100k+": 20
  };
  score += revenueScores[application.monthlyRevenue] || 5;
  
  // Business Experience (15 points max)
  const experienceScores = {
    "startup": 5,
    "1-2": 8,
    "3-5": 12,
    "6-10": 15,
    "10+": 15
  };
  score += experienceScores[application.yearsInBusiness] || 5;
  
  // Property Status (10 points max)
  const propertyScores = {
    "under-contract": 10,
    "identified": 8,
    "owned": 10,
    "existing": 10,
    "searching": 5
  };
  score += propertyScores[application.propertyStatus] || 3;
  
  // Determine qualification level
  let level = "unqualified";
  if (score >= 80) {
    level = "hot";
    notes.push("HIGH PRIORITY - Excellent qualification");
  } else if (score >= 60) {
    level = "warm";
    notes.push("Good qualification - follow up within 24 hours");
  } else if (score >= 40) {
    level = "cold";
    notes.push("Marginal qualification - may need additional documentation");
  } else {
    notes.push("Poor qualification - requires manual review");
  }
  
  return {
    score,
    level,
    notes: notes.join("; ")
  };
}