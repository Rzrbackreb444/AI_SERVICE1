import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, XCircle, Clock, ExternalLink, Settings } from "lucide-react";

interface IntegrationStatus {
  configured: boolean;
  status: string;
  priority: string;
  cost: string;
  setupTime?: string;
}

interface IntegrationsData {
  summary: {
    configured: number;
    total: number;
    percentage: number;
    readyToImplement: number;
    requiresPartnerships: number;
  };
  integrations: Record<string, IntegrationStatus>;
  nextSteps: string[];
}

export default function RealIntegrationsStatus() {
  const [integrationsData, setIntegrationsData] = useState<IntegrationsData | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    fetchIntegrationStatus();
  }, []);

  const fetchIntegrationStatus = async () => {
    try {
      const response = await fetch('/api/real/integration-status');
      const data = await response.json();
      setIntegrationsData(data);
    } catch (error) {
      console.error('Failed to fetch integration status:', error);
      toast({
        title: "Connection Error",
        description: "Could not load integration status",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-6">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin w-8 h-8 border-4 border-cyan-500 border-t-transparent rounded-full"></div>
        </div>
      </div>
    );
  }

  if (!integrationsData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-6">
        <div className="text-center text-slate-400">Failed to load integration status</div>
      </div>
    );
  }

  const getStatusIcon = (configured: boolean, cost: string) => {
    if (configured) return <CheckCircle className="w-5 h-5 text-green-400" />;
    if (cost.includes('partnership')) return <Clock className="w-5 h-5 text-yellow-400" />;
    return <XCircle className="w-5 h-5 text-red-400" />;
  };

  const getStatusColor = (configured: boolean, cost: string) => {
    if (configured) return 'bg-green-600';
    if (cost.includes('partnership')) return 'bg-yellow-600';
    return 'bg-red-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-white">
            🔗 Real API Integration Status
          </h1>
          <p className="text-xl text-slate-300">
            No demonstrations - only legitimate external system connections
          </p>
        </div>

        {/* Summary Dashboard */}
        <Card className="bg-gradient-to-br from-slate-800 to-slate-700 border-cyan-500">
          <CardHeader>
            <CardTitle className="text-cyan-400 text-2xl">Integration Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-slate-700 rounded">
                <div className="text-3xl font-bold text-green-400">
                  {integrationsData.summary.configured}
                </div>
                <div className="text-sm text-slate-300">Configured</div>
              </div>
              <div className="text-center p-4 bg-slate-700 rounded">
                <div className="text-3xl font-bold text-cyan-400">
                  {integrationsData.summary.percentage}%
                </div>
                <div className="text-sm text-slate-300">Complete</div>
              </div>
              <div className="text-center p-4 bg-slate-700 rounded">
                <div className="text-3xl font-bold text-yellow-400">
                  {integrationsData.summary.readyToImplement}
                </div>
                <div className="text-sm text-slate-300">Ready (Free)</div>
              </div>
              <div className="text-center p-4 bg-slate-700 rounded">
                <div className="text-3xl font-bold text-orange-400">
                  {integrationsData.summary.requiresPartnerships}
                </div>
                <div className="text-sm text-slate-300">Need Partners</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Working Integrations */}
        <Card className="bg-gradient-to-br from-slate-800 to-slate-700 border-green-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-400">
              <CheckCircle className="w-6 h-6" />
              ✅ Working Real Integrations
            </CardTitle>
            <p className="text-sm text-slate-300">Legitimate APIs currently functioning</p>
          </CardHeader>
          <CardContent>
            <div className="grid lg:grid-cols-3 gap-4">
              {Object.entries(integrationsData.integrations)
                .filter(([_, integration]) => integration.configured)
                .map(([key, integration]) => (
                  <div key={key} className="p-4 bg-slate-700 rounded border-l-4 border-green-500">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-green-400 capitalize">
                        {key === 'openai' ? 'OpenAI GPT-4o' : 
                         key === 'stripe' ? 'Stripe Payments' :
                         key === 'database' ? 'PostgreSQL Database' : key.replace('_', ' ')}
                      </span>
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    </div>
                    <div className="text-sm text-slate-300">{integration.status}</div>
                    <Badge className="bg-green-600 mt-2" size="sm">
                      {integration.priority} Priority
                    </Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Ready to Configure */}
        <Card className="bg-gradient-to-br from-slate-800 to-slate-700 border-yellow-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-yellow-400">
              <Settings className="w-6 h-6" />
              ⚡ Ready to Configure (Free)
            </CardTitle>
            <p className="text-sm text-slate-300">Free APIs ready for immediate setup</p>
          </CardHeader>
          <CardContent>
            <div className="grid lg:grid-cols-2 gap-4">
              {Object.entries(integrationsData.integrations)
                .filter(([_, integration]) => !integration.configured && integration.cost === 'Free')
                .map(([key, integration]) => (
                  <div key={key} className="p-4 bg-slate-700 rounded border-l-4 border-yellow-500">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-yellow-400 capitalize">
                        {key === 'census' ? 'US Census Bureau' : key.replace('_', ' ')}
                      </span>
                      <Clock className="w-5 h-5 text-yellow-400" />
                    </div>
                    <div className="text-sm text-slate-300 mb-2">{integration.status}</div>
                    <div className="flex justify-between items-center text-xs">
                      <Badge className="bg-yellow-600" size="sm">
                        {integration.priority} Priority
                      </Badge>
                      <span className="text-slate-400">Setup: {integration.setupTime}</span>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Requires Partnerships */}
        <Card className="bg-gradient-to-br from-slate-800 to-slate-700 border-orange-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-400">
              <ExternalLink className="w-6 h-6" />
              🤝 Requires Business Partnerships
            </CardTitle>
            <p className="text-sm text-slate-300">Need supplier/dealer relationships</p>
          </CardHeader>
          <CardContent>
            <div className="grid lg:grid-cols-2 gap-4">
              {Object.entries(integrationsData.integrations)
                .filter(([_, integration]) => !integration.configured && integration.cost.includes('partnership'))
                .map(([key, integration]) => (
                  <div key={key} className="p-4 bg-slate-700 rounded border-l-4 border-orange-500">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-orange-400 capitalize">
                        {key === 'alliance' ? 'Alliance Laundry Systems' :
                         key === 'aadvantage' ? 'AAdvantage (Ryan Smith)' : key.replace('_', ' ')}
                      </span>
                      <ExternalLink className="w-5 h-5 text-orange-400" />
                    </div>
                    <div className="text-sm text-slate-300 mb-2">{integration.status}</div>
                    <div className="flex justify-between items-center text-xs">
                      <Badge className="bg-orange-600" size="sm">
                        {integration.priority} Priority
                      </Badge>
                      <span className="text-slate-400">{integration.cost}</span>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Other Systems */}
        <Card className="bg-gradient-to-br from-slate-800 to-slate-700 border-slate-500">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-slate-400">
              <Settings className="w-6 h-6" />
              🔧 Other System Integrations
            </CardTitle>
            <p className="text-sm text-slate-300">Additional business system connections</p>
          </CardHeader>
          <CardContent>
            <div className="grid lg:grid-cols-2 gap-4">
              {Object.entries(integrationsData.integrations)
                .filter(([_, integration]) => 
                  !integration.configured && 
                  !integration.cost.includes('partnership') && 
                  integration.cost !== 'Free'
                )
                .map(([key, integration]) => (
                  <div key={key} className="p-4 bg-slate-700 rounded border-l-4 border-slate-500">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-slate-400 capitalize">
                        {key.replace('_', ' ')}
                      </span>
                      <XCircle className="w-5 h-5 text-slate-400" />
                    </div>
                    <div className="text-sm text-slate-300 mb-2">{integration.status}</div>
                    <div className="flex justify-between items-center text-xs">
                      <Badge className="bg-slate-600" size="sm">
                        {integration.priority} Priority
                      </Badge>
                      <span className="text-slate-400">{integration.cost}</span>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-gradient-to-br from-slate-800 to-slate-700 border-cyan-500">
          <CardHeader>
            <CardTitle className="text-cyan-400">🎯 Immediate Next Steps</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {integrationsData.nextSteps.map((step, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-slate-700 rounded">
                  <div className="w-6 h-6 bg-cyan-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {idx + 1}
                  </div>
                  <span className="text-slate-300">{step}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Refresh Button */}
        <div className="text-center">
          <Button 
            onClick={fetchIntegrationStatus}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
          >
            🔄 Refresh Integration Status
          </Button>
        </div>
      </div>
    </div>
  );
}