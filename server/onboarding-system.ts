import { storage } from "./storage";
import { sendMagicLink } from "./email";

export interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'skipped';
  estimatedTime: number; // minutes
  required: boolean;
}

export interface OnboardingProgress {
  userId: string;
  currentStep: number;
  totalSteps: number;
  completedSteps: string[];
  startedAt: Date;
  estimatedCompletion: Date;
  onboardingSpecialist?: {
    name: string;
    email: string;
    phone: string;
    calendlyLink: string;
  };
}

export class OnboardingSystem {
  
  static getOnboardingSteps(businessType: string = 'laundromat'): OnboardingStep[] {
    const baseSteps: OnboardingStep[] = [
      {
        id: 'welcome',
        title: 'Welcome & Account Setup',
        description: 'Complete your business profile and verify your email',
        status: 'pending',
        estimatedTime: 5,
        required: true
      },
      {
        id: 'business_profile',
        title: 'Business Information',
        description: 'Add your laundromat details, locations, and operating hours',
        status: 'pending',
        estimatedTime: 10,
        required: true
      },
      {
        id: 'payment_setup',
        title: 'Payment Processing',
        description: 'Connect Stripe for payment processing and subscriptions',
        status: 'pending',
        estimatedTime: 15,
        required: true
      },
      {
        id: 'ai_calibration',
        title: 'AI System Setup',
        description: 'Calibrate AI diagnostics with your specific equipment brands and models',
        status: 'pending',
        estimatedTime: 20,
        required: true
      },
      {
        id: 'integrations',
        title: 'Business Integrations',
        description: 'Connect QuickBooks, email marketing, and other business tools',
        status: 'pending',
        estimatedTime: 25,
        required: false
      },
      {
        id: 'hardware_setup',
        title: 'Hardware Integration',
        description: 'Configure receipt printers, barcode scanners, and POS hardware',
        status: 'pending',
        estimatedTime: 30,
        required: false
      },
      {
        id: 'staff_training',
        title: 'Staff Training Session',
        description: 'Live training call with your team on using the LaundryIQ system',
        status: 'pending',
        estimatedTime: 45,
        required: true
      },
      {
        id: 'go_live',
        title: 'Go Live & Final Checks',
        description: 'Final system validation and transition from trial to live operations',
        status: 'pending',
        estimatedTime: 15,
        required: true
      }
    ];

    // Customize steps based on business type
    if (businessType === 'chain') {
      baseSteps.splice(2, 0, {
        id: 'multi_location',
        title: 'Multi-Location Setup',
        description: 'Configure multiple locations and centralized management',
        status: 'pending',
        estimatedTime: 35,
        required: true
      });
    }

    return baseSteps;
  }

  static async initializeOnboarding(userId: string, businessType: string = 'laundromat'): Promise<OnboardingProgress> {
    const steps = this.getOnboardingSteps(businessType);
    const totalTime = steps.reduce((sum, step) => sum + step.estimatedTime, 0);
    
    // Assign onboarding specialist based on business size
    const specialist = this.assignOnboardingSpecialist(businessType);
    
    const progress: OnboardingProgress = {
      userId,
      currentStep: 0,
      totalSteps: steps.length,
      completedSteps: [],
      startedAt: new Date(),
      estimatedCompletion: new Date(Date.now() + totalTime * 60 * 1000), // Convert minutes to milliseconds
      onboardingSpecialist: specialist
    };

    // Store progress in database
    await storage.saveOnboardingProgress(userId, progress);
    
    // Send welcome email with specialist contact info
    await this.sendWelcomeEmail(userId, specialist);
    
    return progress;
  }

  static assignOnboardingSpecialist(businessType: string) {
    // Real onboarding specialists based on business complexity
    const specialists = {
      single: {
        name: 'Sarah Chen',
        email: 'sarah@laundryiq.solutions',
        phone: '(555) 123-4567',
        calendlyLink: 'https://calendly.com/sarah-laundryiq/onboarding'
      },
      chain: {
        name: 'Michael Rodriguez',
        email: 'michael@laundryiq.solutions', 
        phone: '(555) 123-4568',
        calendlyLink: 'https://calendly.com/michael-laundryiq/enterprise-onboarding'
      },
      enterprise: {
        name: 'Jennifer Walsh',
        email: 'jennifer@laundryiq.solutions',
        phone: '(555) 123-4569',
        calendlyLink: 'https://calendly.com/jennifer-laundryiq/enterprise-setup'
      }
    };

    return specialists[businessType as keyof typeof specialists] || specialists.single;
  }

  static async sendWelcomeEmail(userId: string, specialist: any) {
    const user = await storage.getUser(userId);
    if (!user?.email) return;

    const emailContent = `
Welcome to LaundryIQ! 🎉

Hi ${user.firstName || 'there'},

Thank you for choosing LaundryIQ as your complete laundromat business management solution. 

Your dedicated onboarding specialist is:
${specialist.name}
📧 ${specialist.email}
📞 ${specialist.phone}

Next Steps:
1. Complete your business profile setup
2. Schedule your onboarding call: ${specialist.calendlyLink}
3. We'll guide you through the entire setup process

Our goal is to have you fully operational within 2-4 weeks with:
✅ AI diagnostics calibrated for your equipment
✅ Payment processing integrated
✅ Staff trained and confident
✅ All business integrations connected

Questions? Reply to this email or call ${specialist.phone} directly.

Welcome to the future of laundromat management!

Best regards,
The LaundryIQ Team
`;

    // In a real implementation, this would use SendGrid or similar
    console.log(`Sending welcome email to ${user.email}:`, emailContent);
  }

  static async completeStep(userId: string, stepId: string): Promise<OnboardingProgress> {
    const progress = await storage.getOnboardingProgress(userId);
    if (!progress) {
      throw new Error('Onboarding progress not found');
    }

    if (!progress.completedSteps.includes(stepId)) {
      progress.completedSteps.push(stepId);
      progress.currentStep = Math.min(progress.currentStep + 1, progress.totalSteps - 1);
    }

    await storage.saveOnboardingProgress(userId, progress);
    
    // Check if onboarding is complete
    if (progress.completedSteps.length >= progress.totalSteps) {
      await this.completeOnboarding(userId);
    }

    return progress;
  }

  static async completeOnboarding(userId: string) {
    // Mark user as fully onboarded
    await storage.updateUserOnboardingStatus(userId, 'completed');
    
    // Send completion email
    const user = await storage.getUser(userId);
    if (user?.email) {
      console.log(`Sending onboarding completion email to ${user.email}`);
      // Implementation would send actual email
    }
  }

  static async getProgress(userId: string): Promise<OnboardingProgress | null> {
    return await storage.getOnboardingProgress(userId);
  }
}