import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import {
  Card,
  Title,
  Text,
  Button,
  Callout,
} from '@tremor/react';
import {
  CheckCircleIcon,
  ArrowRightIcon,
} from '@heroicons/react/24/outline';

/**
 * Service Tech AI Subscription Success Page
 * 
 * This page confirms successful subscription to Service Tech AI and guides
 * users to their next steps in the onboarding process.
 */
const Success = () => {
  const [sessionId, setSessionId] = useState<string>('');

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sessionIdParam = urlParams.get('session_id');
    if (sessionIdParam) {
      setSessionId(sessionIdParam);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <div className="max-w-4xl mx-auto pt-20">
        <div className="text-center mb-8">
          <CheckCircleIcon className="h-20 w-20 text-emerald-400 mx-auto mb-6" />
          <Title className="text-4xl font-bold text-white mb-4">
            Welcome to Service Tech AI!
          </Title>
          <Text className="text-xl text-slate-300 mb-6">
            Your subscription has been successfully activated
          </Text>
        </div>

        <Card className="bg-slate-800 border-slate-700 mb-8">
          <div className="p-8 text-center">
            <Title className="text-white text-2xl mb-4">
              Your Service Tech AI Platform is Ready
            </Title>
            <Text className="text-slate-300 mb-6">
              Congratulations on joining the Service Tech AI platform! You now have access 
              to exclusive AI-powered predictive maintenance technology that no other dealer 
              in North America can offer their customers.
            </Text>
            
            <div className="bg-slate-700 p-6 rounded-lg mb-6">
              <Text className="text-slate-200 font-semibold mb-3">What happens next:</Text>
              <div className="text-left space-y-3">
                <div className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-emerald-400 mr-3 mt-0.5 flex-shrink-0" />
                  <Text className="text-slate-300">
                    Account setup email sent to your registered email address
                  </Text>
                </div>
                <div className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-emerald-400 mr-3 mt-0.5 flex-shrink-0" />
                  <Text className="text-slate-300">
                    Dedicated account manager will contact you within 24 hours
                  </Text>
                </div>
                <div className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-emerald-400 mr-3 mt-0.5 flex-shrink-0" />
                  <Text className="text-slate-300">
                    Custom onboarding session scheduled for your team
                  </Text>
                </div>
                <div className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-emerald-400 mr-3 mt-0.5 flex-shrink-0" />
                  <Text className="text-slate-300">
                    Equipment integration begins immediately
                  </Text>
                </div>
              </div>
            </div>

            {sessionId && (
              <div className="bg-blue-900 p-4 rounded-lg mb-6">
                <Text className="text-blue-200 text-sm">Session ID: {sessionId}</Text>
                <Text className="text-blue-300 text-xs">
                  Save this reference number for your records
                </Text>
              </div>
            )}
          </div>
        </Card>

        <Callout
          title="Continue Exploring Service Tech AI"
          icon={ArrowRightIcon}
          color="emerald"
          className="mb-8"
        >
          <Text className="text-slate-200 mb-4">
            While you wait for your account activation, continue exploring the Service Tech AI 
            platform to see all the features and capabilities included in your subscription.
          </Text>
          <div className="flex justify-center space-x-4">
            <Link href="/servicetech-demo">
              <Button className="bg-emerald-600 hover:bg-emerald-700">
                Explore Platform Demo
              </Button>
            </Link>
            <Link href="/pricing">
              <Button variant="secondary">
                View All Plans
              </Button>
            </Link>
          </div>
        </Callout>

        <Card className="bg-slate-800 border-slate-700">
          <div className="p-6 text-center">
            <Title className="text-white mb-3">Need Immediate Assistance?</Title>
            <Text className="text-slate-300 mb-4">
              Our Service Tech AI support team is ready to help you get started.
            </Text>
            <div className="space-y-2">
              <Text className="text-slate-400 text-sm">
                Email: support@servicetechai.com
              </Text>
              <Text className="text-slate-400 text-sm">
                Phone: 1-800-SERVICE-AI
              </Text>
              <Text className="text-slate-400 text-sm">
                Hours: 24/7 Support for Enterprise Customers
              </Text>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Success;