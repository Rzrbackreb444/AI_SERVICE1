import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, Lock, Key, Eye, Server, Globe, FileCheck, UserCheck } from "lucide-react";

export default function EnterpriseSecurity() {
  const securityFeatures = [
    {
      icon: Shield,
      title: "SOC 2 Type II Compliance",
      description: "Comprehensive security controls audited by third-party assessors",
      status: "Certified",
      color: "bg-green-500"
    },
    {
      icon: Lock,
      title: "End-to-End Encryption",
      description: "AES-256 encryption for data at rest and TLS 1.3 for data in transit",
      status: "Active",
      color: "bg-blue-500"
    },
    {
      icon: Key,
      title: "Zero-Trust Architecture",
      description: "Identity verification for every user and device before access",
      status: "Implemented",
      color: "bg-purple-500"
    },
    {
      icon: Eye,
      title: "Real-Time Monitoring",
      description: "24/7 security operations center with threat detection",
      status: "Monitoring",
      color: "bg-orange-500"
    },
    {
      icon: Server,
      title: "Infrastructure Security",
      description: "Hardened servers, network segmentation, DDoS protection",
      status: "Secured",
      color: "bg-indigo-500"
    },
    {
      icon: FileCheck,
      title: "Compliance Management",
      description: "GDPR, HIPAA, PCI DSS compliance with automated reporting",
      status: "Compliant",
      color: "bg-teal-500"
    }
  ];

  const auditTrail = [
    { timestamp: "2025-01-27 23:45:32", user: "admin@enterprise.com", action: "User Access Granted", risk: "Low" },
    { timestamp: "2025-01-27 23:42:15", user: "security@enterprise.com", action: "Security Policy Updated", risk: "Medium" },
    { timestamp: "2025-01-27 23:38:47", user: "system", action: "Automated Backup Completed", risk: "Low" },
    { timestamp: "2025-01-27 23:35:12", user: "api@service.com", action: "API Rate Limit Triggered", risk: "High" },
    { timestamp: "2025-01-27 23:31:58", user: "integration@client.com", action: "Data Export Requested", risk: "Medium" }
  ];

  return (
    <div className="py-16 bg-gradient-to-br from-slate-900 to-blue-900 text-white">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="text-center mb-12">
          <Badge className="bg-gradient-to-r from-red-600 to-orange-600 text-white text-lg px-6 py-2 mb-4">
            <Shield className="w-4 h-4 mr-2" />
            ENTERPRISE SECURITY
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Bank-Grade <span className="text-red-400">Security Standards</span>
          </h2>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
            Military-grade security infrastructure protecting your most sensitive business data 
            with zero-compromise security architecture and continuous threat monitoring.
          </p>
        </div>

        {/* Security Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {securityFeatures.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="bg-white/10 border-white/20 hover:bg-white/15 transition-all duration-300">
                <CardHeader className="text-center pb-4">
                  <div className={`w-16 h-16 ${feature.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <Badge variant="outline" className="mb-2 text-green-400 border-green-400">
                    {feature.status}
                  </Badge>
                  <CardTitle className="text-xl text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-blue-200 leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Security Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-white/10 border-white/20 text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-green-400 mb-2">99.99%</div>
              <div className="text-blue-200">Security Uptime</div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 border-white/20 text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-blue-400 mb-2">&lt;5ms</div>
              <div className="text-blue-200">Threat Detection</div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 border-white/20 text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-purple-400 mb-2">Zero</div>
              <div className="text-blue-200">Data Breaches</div>
            </CardContent>
          </Card>
          <Card className="bg-white/10 border-white/20 text-center">
            <CardContent className="pt-6">
              <div className="text-3xl font-bold text-orange-400 mb-2">24/7</div>
              <div className="text-blue-200">Security Monitoring</div>
            </CardContent>
          </Card>
        </div>

        {/* Security Audit Trail */}
        <Card className="bg-white/10 border-white/20 mb-12">
          <CardHeader>
            <CardTitle className="text-2xl text-white flex items-center">
              <FileCheck className="w-6 h-6 mr-3 text-green-400" />
              Real-Time Security Audit Trail
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {auditTrail.map((event, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="text-sm text-blue-300">{event.timestamp}</div>
                    <div className="text-white font-medium">{event.user}</div>
                    <div className="text-blue-200">{event.action}</div>
                  </div>
                  <Badge 
                    variant="outline" 
                    className={`${
                      event.risk === 'High' ? 'text-red-400 border-red-400' :
                      event.risk === 'Medium' ? 'text-yellow-400 border-yellow-400' :
                      'text-green-400 border-green-400'
                    }`}
                  >
                    {event.risk} Risk
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Compliance Certifications */}
        <div className="text-center">
          <h3 className="text-3xl font-bold mb-8 text-white">Security Certifications & Compliance</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: "SOC 2", desc: "Type II" },
              { name: "ISO 27001", desc: "Certified" },
              { name: "GDPR", desc: "Compliant" },
              { name: "HIPAA", desc: "Ready" },
              { name: "PCI DSS", desc: "Level 1" },
              { name: "FedRAMP", desc: "Authorized" }
            ].map((cert) => (
              <Card key={cert.name} className="bg-white/10 border-white/20 text-center hover:bg-white/15 transition-colors">
                <CardContent className="pt-6">
                  <Shield className="w-8 h-8 text-green-400 mx-auto mb-3" />
                  <div className="text-white font-bold">{cert.name}</div>
                  <div className="text-blue-300 text-sm">{cert.desc}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Security Contact */}
        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-r from-red-600/20 to-orange-600/20 border-red-400/30 max-w-2xl mx-auto">
            <CardContent className="pt-6">
              <h3 className="text-2xl font-bold text-white mb-4">Enterprise Security Contact</h3>
              <p className="text-blue-200 mb-6">
                Dedicated security team available 24/7 for enterprise customers with 
                direct escalation paths and incident response procedures.
              </p>
              <Button className="bg-red-600 hover:bg-red-700 text-white">
                Contact Security Team
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}