/**
 * Intelligent Task Routing System
 * Automatically selects the appropriate AI complexity level based on task requirements
 */

export interface TaskComplexity {
  level: 'simple' | 'standard' | 'complex' | 'enterprise';
  reasoning: string;
  recommendedAI: 'single' | 'dual' | 'multi-validation';
}

export class IntelligentRouting {
  /**
   * Analyze task complexity and route to appropriate AI system
   */
  assessTaskComplexity(
    taskType: string,
    dataComplexity: 'low' | 'medium' | 'high',
    businessImpact: 'low' | 'medium' | 'high' | 'critical',
    accuracyRequired: number
  ): TaskComplexity {
    
    // Simple tasks: Basic diagnostics, routine checks
    if (taskType.includes('status') || taskType.includes('basic') || businessImpact === 'low') {
      return {
        level: 'simple',
        reasoning: 'Routine operational task with low business risk',
        recommendedAI: 'single'
      };
    }

    // Standard tasks: Equipment diagnostics, maintenance predictions
    if (dataComplexity === 'medium' && businessImpact === 'medium' && accuracyRequired < 95) {
      return {
        level: 'standard',
        reasoning: 'Standard diagnostic requiring reliable accuracy',
        recommendedAI: 'single'
      };
    }

    // Complex tasks: Critical equipment failures, expensive repairs
    if (businessImpact === 'high' || accuracyRequired >= 95) {
      return {
        level: 'complex',
        reasoning: 'High-stakes decision requiring maximum accuracy',
        recommendedAI: 'dual'
      };
    }

    // Enterprise tasks: Strategic decisions, major investments
    if (businessImpact === 'critical' || taskType.includes('strategic') || taskType.includes('investment')) {
      return {
        level: 'enterprise',
        reasoning: 'Mission-critical decision with significant business impact',
        recommendedAI: 'multi-validation'
      };
    }

    // Default to standard
    return {
      level: 'standard',
      reasoning: 'Standard processing for typical business operations',
      recommendedAI: 'single'
    };
  }

  /**
   * Route task to appropriate processing system
   */
  routeTask(complexity: TaskComplexity, taskData: any) {
    switch (complexity.recommendedAI) {
      case 'single':
        return this.processSingleAI(taskData);
      case 'dual':
        return this.processDualAI(taskData);
      case 'multi-validation':
        return this.processMultiValidation(taskData);
      default:
        return this.processSingleAI(taskData);
    }
  }

  private processSingleAI(taskData: any) {
    // Route to OpenAI for standard processing
    return { system: 'openai', complexity: 'standard' };
  }

  private processDualAI(taskData: any) {
    // Route to dual AI validation system
    return { system: 'dual-validation', complexity: 'high' };
  }

  private processMultiValidation(taskData: any) {
    // Route to enterprise multi-AI validation with business impact analysis
    return { system: 'enterprise-validation', complexity: 'maximum' };
  }
}

export const intelligentRouter = new IntelligentRouting();