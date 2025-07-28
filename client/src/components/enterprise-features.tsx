import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, Zap, Users, BarChart3, Globe, Lock, Clock, Star } from "lucide-react";

export default function EnterpriseFeatures() {
  const enterpriseFeatures = [
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "SOC 2 Type II compliance, end-to-end encryption, role-based access control",
      tier: "Enterprise",
      color: "bg-red-500"
    },
    {
      icon: Users,
      title: "Multi-Tenant Architecture",
      description: "Dedicated instances, custom branding, white-label deployment",
      tier: "Enterprise",
      color: "bg-blue-500"
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Real-time dashboards, predictive analytics, custom KPI tracking",
      tier: "Professional",
      color: "bg-green-500"
    },
    {
      icon: Globe,
      title: "Global Scalability",
      description: "Multi-region deployment, CDN integration, 99.99% uptime SLA",
      tier: "Enterprise",
      color: "bg-purple-500"
    },
    {
      icon: Zap,
      title: "AI Performance Engine",
      description: "Sub-second response times, intelligent caching, auto-scaling",
      tier: "Professional",
      color: "bg-yellow-500"
    },
    {
      icon: Lock,
      title: "Data Governance",
      description: "GDPR compliance, data residency controls, audit trails",
      tier: "Enterprise",
      color: "bg-indigo-500"
    }
  ];

  return (
    <div className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white text-lg px-6 py-2 mb-4">
            <Star className="w-4 h-4 mr-2" />
            ENTERPRISE GRADE PLATFORM
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
            Built for <span className="text-purple-600">Enterprise Scale</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Mission-critical infrastructure with enterprise security, compliance, and performance 
            that Fortune 500 companies trust for their most important business operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {enterpriseFeatures.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="border border-gray-200 hover:border-purple-300 transition-all duration-300 hover:shadow-lg">
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <Badge variant="outline" className="mb-2">
                    {feature.tier}
                  </Badge>
                  <CardTitle className="text-xl text-gray-900">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Enterprise Metrics */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
          <h3 className="text-3xl font-bold text-center mb-8 text-gray-900">Enterprise Performance Metrics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">99.99%</div>
              <div className="text-gray-600">Uptime SLA</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">&lt;100ms</div>
              <div className="text-gray-600">Response Time</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">10M+</div>
              <div className="text-gray-600">API Calls/Day</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">24/7</div>
              <div className="text-gray-600">Expert Support</div>
            </div>
          </div>
        </div>

        {/* Compliance & Certifications */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-6 text-gray-900">Enterprise Compliance & Certifications</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {["SOC 2 Type II", "GDPR", "HIPAA", "ISO 27001", "PCI DSS", "FedRAMP"].map((cert) => (
              <Badge key={cert} variant="outline" className="text-base px-4 py-2">
                <Shield className="w-4 h-4 mr-2" />
                {cert}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}