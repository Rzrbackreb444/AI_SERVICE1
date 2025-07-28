import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Code, Key, Shield, Zap, Database, Globe } from "lucide-react";
import OptimalSocialMeta from "@/components/optimal-social-meta";

export default function APIDocumentation() {
  const endpoints = [
    {
      method: "POST",
      endpoint: "/api/v1/service-guy-ai/diagnose",
      description: "Submit equipment symptoms for AI diagnosis",
      rateLimit: "100 requests/minute",
      authentication: "API Key required",
      example: {
        request: `{
  "equipment_type": "commercial_washer",
  "symptoms": ["not_draining", "unusual_noise"],
  "model": "SQ_SC30",
  "error_codes": ["E03"]
}`,
        response: `{
  "diagnosis": {
    "primary_issue": "drain_pump_failure",
    "confidence": 0.92,
    "estimated_repair_cost": 285,
    "urgency": "high",
    "parts_needed": ["pump_assembly_sq30", "seal_kit_dr"]
  },
  "recommendations": [...],
  "estimated_downtime": "2-4 hours"
}`
      }
    },
    {
      method: "GET",
      endpoint: "/api/v1/location-analysis/{zip_code}",
      description: "Get comprehensive location intelligence data",
      rateLimit: "50 requests/minute",
      authentication: "API Key required",
      example: {
        request: "GET /api/v1/location-analysis/10001",
        response: `{
  "location_score": 87,
  "foot_traffic": {
    "daily_average": 2847,
    "peak_hours": ["7-9am", "6-8pm"],
    "seasonal_variance": 0.23
  },
  "demographics": {
    "median_income": 68400,
    "population_density": 3200,
    "laundromat_saturation": "low"
  },
  "revenue_projection": {
    "estimated_monthly": 24500,
    "confidence_interval": [21200, 27800]
  }
}`
      }
    },
    {
      method: "POST", 
      endpoint: "/api/v1/parts/search",
      description: "Search and order commercial laundry parts",
      rateLimit: "200 requests/minute",
      authentication: "API Key required",
      example: {
        request: `{
  "query": "speed queen drain pump",
  "equipment_model": "SC30",
  "urgent": false,
  "max_price": 300
}`,
        response: `{
  "parts": [{
    "part_number": "SQDR0285",
    "name": "Drain Pump Assembly",
    "price": 285.99,
    "availability": "in_stock",
    "supplier": "Alliance Laundry",
    "shipping_time": "1-2 days"
  }],
  "total_results": 8
}`
      }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-blue-900">
      <OptimalSocialMeta 
        title="API Documentation - Enterprise Integration | TLFG"
        description="Complete API documentation for TLFG AI tools. Integrate Service Guy AI, Location Analysis, and Parts System into your applications."
        image={`${window.location.origin}/assets/tlfg social_1753662514681.png`}
        url={window.location.href}
      />
      
      <div className="container mx-auto px-4 py-16 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="bg-green-500 text-white mb-4">
            ENTERPRISE API
          </Badge>
          <h1 className="text-5xl font-bold text-white mb-4">
            API Documentation
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Integrate TLFG AI tools directly into your applications. Enterprise-grade APIs with 99.9% uptime SLA.
          </p>
        </div>

        {/* Quick Start */}
        <Card className="mb-12 bg-white/10 backdrop-blur-sm border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Quick Start
            </CardTitle>
          </CardHeader>
          <CardContent className="text-gray-300">
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-white mb-2">1. Get Your API Key</h4>
                <p className="text-sm">Contact enterprise@thelaundromatfinancialgroup.com for API access</p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">2. Base URL</h4>
                <code className="bg-black/50 px-3 py-1 rounded text-green-400">
                  https://api.thelaundromatfinancialgroup.com/v1
                </code>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">3. Authentication</h4>
                <code className="bg-black/50 px-3 py-1 rounded text-green-400">
                  Authorization: Bearer YOUR_API_KEY
                </code>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Endpoints */}
        <div className="space-y-8">
          {endpoints.map((endpoint, index) => (
            <Card key={index} className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white flex items-center gap-3">
                    <Badge className={`${endpoint.method === 'GET' ? 'bg-blue-500' : 'bg-green-500'} text-white`}>
                      {endpoint.method}
                    </Badge>
                    <code className="text-green-400">{endpoint.endpoint}</code>
                  </CardTitle>
                  <div className="flex items-center gap-2 text-sm text-gray-400">
                    <Shield className="w-4 h-4" />
                    {endpoint.authentication}
                  </div>
                </div>
                <p className="text-gray-300">{endpoint.description}</p>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <div className="flex items-center gap-1">
                    <Zap className="w-4 h-4" />
                    {endpoint.rateLimit}
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-white mb-3">Request Example</h4>
                    <pre className="bg-black/50 p-4 rounded text-green-400 text-sm overflow-x-auto">
                      {endpoint.example.request}
                    </pre>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-3">Response Example</h4>
                    <pre className="bg-black/50 p-4 rounded text-blue-400 text-sm overflow-x-auto">
                      {endpoint.example.response}
                    </pre>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enterprise Features */}
        <Card className="mt-12 bg-gradient-to-r from-purple-900/50 to-blue-900/50 border-purple-500/30">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Globe className="w-5 h-5" />
              Enterprise Features
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
              <div>
                <Database className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <h4 className="font-semibold text-white mb-1">99.9% Uptime</h4>
                <p className="text-sm text-gray-300">SLA guaranteed</p>
              </div>
              <div>
                <Shield className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <h4 className="font-semibold text-white mb-1">SOC 2 Compliant</h4>
                <p className="text-sm text-gray-300">Enterprise security</p>
              </div>
              <div>
                <Zap className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <h4 className="font-semibold text-white mb-1">Sub-200ms Response</h4>
                <p className="text-sm text-gray-300">Global CDN</p>
              </div>
              <div>
                <Key className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <h4 className="font-semibold text-white mb-1">Unlimited Requests</h4>
                <p className="text-sm text-gray-300">Enterprise plans</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact */}
        <div className="text-center mt-12">
          <h3 className="text-2xl font-bold text-white mb-4">Ready to Integrate?</h3>
          <p className="text-gray-300 mb-6">
            Get enterprise API access and start building with TLFG AI tools today.
          </p>
          <Button className="bg-green-500 hover:bg-green-600 text-white px-8 py-3">
            <Key className="w-4 h-4 mr-2" />
            Request API Access
          </Button>
        </div>
      </div>
    </div>
  );
}