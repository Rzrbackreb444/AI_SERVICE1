import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock, DollarSign, ArrowRight, Users, AlertTriangle } from 'lucide-react';
import { Link } from 'wouter';

const QuickWins: React.FC = () => {
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());

  const quickWinTasks = [
    {
      id: 'diagnose-equipment',
      title: 'Diagnose Equipment Issue',
      description: 'Get instant AI diagnosis for any equipment problem',
      timeToValue: '2 minutes',
      potentialSaving: '$450',
      difficulty: 'Easy',
      action: 'Try Service Guy AI',
      link: '/service-guy-ai'
    },
    {
      id: 'analyze-location',
      title: 'Analyze Your Location',
      description: 'Get demographic and foot traffic insights',
      timeToValue: '3 minutes', 
      potentialSaving: '$1,200',
      difficulty: 'Easy',
      action: 'Analyze Location',
      link: '/location-analysis'
    },
    {
      id: 'process-transaction',
      title: 'Process a Transaction',
      description: 'Try the complete POS system with a test order',
      timeToValue: '5 minutes',
      potentialSaving: '$300/month',
      difficulty: 'Easy',
      action: 'Try POS Demo',
      link: '/wash-fold-pos'
    },
    {
      id: 'forecast-revenue',
      title: 'Forecast Your Revenue',
      description: 'See 12-month business projections and optimization opportunities',
      timeToValue: '4 minutes',
      potentialSaving: '$2,800',
      difficulty: 'Medium',
      action: 'View Analytics',
      link: '/business-intelligence'
    }
  ];

  const completeTask = (taskId: string) => {
    setCompletedTasks(prev => new Set(Array.from(prev).concat(taskId)));
  };

  const completionRate = (completedTasks.size / quickWinTasks.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-20">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Progress Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-green-100 text-green-700 border-green-200">
            Quick Wins Challenge
          </Badge>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            See LaundryIQ Value in 15 Minutes
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
            Complete these 4 quick tasks to see how LaundryIQ can transform your business
          </p>
          
          {/* Progress Bar */}
          <div className="max-w-md mx-auto mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Progress</span>
              <span className="text-sm font-semibold text-blue-600">{Math.round(completionRate)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${completionRate}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Quick Win Tasks */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {quickWinTasks.map((task) => {
            const isCompleted = completedTasks.has(task.id);
            
            return (
              <Card 
                key={task.id} 
                className={`border-2 transition-all duration-300 ${
                  isCompleted 
                    ? 'border-green-200 bg-green-50' 
                    : 'border-gray-200 hover:border-blue-200 hover:shadow-lg'
                }`}
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2 flex items-center gap-2">
                        {isCompleted ? (
                          <CheckCircle className="w-5 h-5 text-green-500" />
                        ) : (
                          <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
                        )}
                        {task.title}
                      </CardTitle>
                      <p className="text-gray-600 text-sm">{task.description}</p>
                    </div>
                    <Badge 
                      variant={task.difficulty === 'Easy' ? 'secondary' : 'outline'}
                      className="ml-2"
                    >
                      {task.difficulty}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="text-center">
                      <Clock className="w-4 h-4 text-blue-500 mx-auto mb-1" />
                      <div className="text-xs text-gray-600">{task.timeToValue}</div>
                    </div>
                    <div className="text-center">
                      <DollarSign className="w-4 h-4 text-green-500 mx-auto mb-1" />
                      <div className="text-xs text-gray-600">{task.potentialSaving}</div>
                    </div>
                  </div>
                  
                  {isCompleted ? (
                    <Button variant="outline" className="w-full" disabled>
                      <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                      Completed!
                    </Button>
                  ) : (
                    <Link href={task.link}>
                      <Button 
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
                        onClick={() => completeTask(task.id)}
                      >
                        {task.action}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Completion Celebration */}
        {completionRate === 100 && (
          <Card className="border-2 border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
            <CardContent className="p-8 text-center">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Congratulations! You've Experienced LaundryIQ's Power
              </h3>
              <p className="text-gray-600 mb-6">
                You've just seen how LaundryIQ can save you thousands and optimize your operations. 
                Ready to make these savings permanent?
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 max-w-md mx-auto">
                <Link href="/magic-login?plan=professional">
                  <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-500">
                    Start 3-Day Free Trial
                  </Button>
                </Link>
                <Link href="/realistic-pricing">
                  <Button variant="outline" className="w-full">
                    View Pricing
                  </Button>
                </Link>
              </div>
              
              <p className="text-sm text-gray-500 mt-4">
                No credit card required • Cancel anytime • Full access
              </p>
            </CardContent>
          </Card>
        )}

        {/* Social Proof */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-600 mb-4">Join 850+ laundromat owners already saving with LaundryIQ</p>
          <div className="flex justify-center items-center gap-6 text-xs text-gray-500">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              850+ Active Users
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4" />
              $2.4M+ Saved
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              99.2% Uptime
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default QuickWins;