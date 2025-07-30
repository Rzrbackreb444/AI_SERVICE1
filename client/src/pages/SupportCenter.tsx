import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MessageCircle, Phone, Mail, BookOpen, Search, 
  CheckCircle, Clock, AlertCircle, HelpCircle,
  Monitor, Wrench, DollarSign, Users, FileText,
  Video, Download, ExternalLink
} from 'lucide-react';

export default function SupportCenter() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const supportChannels = [
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: 'Live Chat',
      description: 'Instant help from our support team',
      availability: 'Mon-Fri 8AM-8PM EST',
      response: 'Immediate',
      action: 'Start Chat'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone Support',
      description: 'Direct line to technical experts',
      availability: '(479) 883-4314',
      response: 'Mon-Fri 9AM-6PM EST',
      action: 'Call Now'
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email Support',
      description: 'Detailed help via email',
      availability: 'support@laundryiq.solutions',
      response: 'Within 4 hours',
      action: 'Send Email'
    }
  ];

  const faqCategories = [
    { id: 'all', name: 'All Topics', icon: <HelpCircle className="w-4 h-4" /> },
    { id: 'setup', name: 'Setup & Installation', icon: <Monitor className="w-4 h-4" /> },
    { id: 'features', name: 'Features & Tools', icon: <Wrench className="w-4 h-4" /> },
    { id: 'billing', name: 'Billing & Plans', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'account', name: 'Account Management', icon: <Users className="w-4 h-4" /> }
  ];

  const faqs = [
    {
      category: 'setup',
      question: 'How long does it take to set up LaundryIQ?',
      answer: 'Most customers complete setup in under 2 hours. Our guided onboarding walks you through connecting machines, configuring alerts, and customizing your dashboard. Our support team can also handle setup remotely if needed.'
    },
    {
      category: 'setup', 
      question: 'What equipment is compatible with LaundryIQ?',
      answer: 'LaundryIQ works with all major commercial laundry brands including Dexter, Speed Queen, Huebsch, UniMac, and more. Our AI adapts to any equipment type and learns your specific machine patterns.'
    },
    {
      category: 'features',
      question: 'How accurate is the predictive maintenance?',
      answer: 'Our AI achieves 94.2% accuracy in predicting equipment failures 2-3 weeks in advance. This gives you time to schedule maintenance during off-peak hours and order parts in advance.'
    },
    {
      category: 'features',
      question: 'Can I monitor multiple locations?',
      answer: 'Yes! The Professional ($149) and Enterprise ($299) plans support multiple locations with centralized monitoring, cross-location analytics, and unified reporting.'
    },
    {
      category: 'billing',
      question: 'Is there a free trial?',
      answer: 'Yes! We offer a 10-day free trial with full access to all features. No credit card required. You can cancel anytime during the trial with zero charges.'
    },
    {
      category: 'billing',
      question: 'Can I change plans anytime?',
      answer: 'Absolutely. You can upgrade or downgrade your plan at any time. Changes take effect immediately, and billing is prorated automatically.'
    },
    {
      category: 'account',
      question: 'How do I cancel my subscription?',
      answer: 'You can cancel anytime from your account dashboard with one click. No cancellation fees, no questions asked. Your data remains accessible for 30 days after cancellation.'
    },
    {
      category: 'account',
      question: 'Is my data secure?',
      answer: 'Yes. We use enterprise-grade encryption, SOC 2 compliance, and secure cloud infrastructure. Your business data is protected with the same security standards used by Fortune 500 companies.'
    }
  ];

  const resources = [
    {
      title: 'Getting Started Guide',
      description: 'Complete setup walkthrough with screenshots',
      type: 'PDF Guide',
      icon: <FileText className="w-5 h-5" />,
      action: 'Download'
    },
    {
      title: 'Video Tutorials',
      description: '15+ step-by-step video guides',
      type: 'Video Library',
      icon: <Video className="w-5 h-5" />,
      action: 'Watch Now'
    },
    {
      title: 'API Documentation',
      description: 'Technical integration guides',
      type: 'Developer Docs',
      icon: <ExternalLink className="w-5 h-5" />,
      action: 'View Docs'
    },
    {
      title: 'Best Practices',
      description: 'Optimization tips from top customers',
      type: 'Knowledge Base',
      icon: <BookOpen className="w-5 h-5" />,
      action: 'Read More'
    }
  ];

  const statusItems = [
    {
      service: 'AI Diagnostics Engine',
      status: 'operational',
      uptime: '99.9%'
    },
    {
      service: 'Real-time Monitoring',
      status: 'operational', 
      uptime: '99.8%'
    },
    {
      service: 'Alert System',
      status: 'operational',
      uptime: '100%'
    },
    {
      service: 'Dashboard & Analytics',
      status: 'operational',
      uptime: '99.7%'
    }
  ];

  const filteredFaqs = selectedCategory === 'all' 
    ? faqs.filter(faq => faq.question.toLowerCase().includes(searchQuery.toLowerCase()))
    : faqs.filter(faq => faq.category === selectedCategory && faq.question.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-6">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-6">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            LaundryIQ Support Center
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Get help, find answers, and connect with our expert support team
          </p>
        </div>

        {/* Support Channels */}
        <section className="space-y-8">
          <h2 className="text-3xl font-bold text-center mb-8">Get Help Now</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {supportChannels.map((channel, index) => (
              <Card key={index} className="border-blue-200 hover:border-blue-300 transition-colors">
                <CardHeader className="text-center">
                  <div className="flex items-center justify-center mb-4">
                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600">
                      {channel.icon}
                    </div>
                  </div>
                  <CardTitle className="text-xl">{channel.title}</CardTitle>
                  <p className="text-gray-600 dark:text-gray-400">{channel.description}</p>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <div className="space-y-2">
                    <div className="font-semibold">{channel.availability}</div>
                    <div className="text-sm text-gray-600">{channel.response}</div>
                  </div>
                  <Button className="w-full">{channel.action}</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Find quick answers to common questions
            </p>
          </div>

          <Card className="border-gray-200">
            <CardContent className="p-6">
              <div className="space-y-6">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Search frequently asked questions..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap gap-2">
                  {faqCategories.map((category) => (
                    <Button
                      key={category.id}
                      variant={selectedCategory === category.id ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category.id)}
                      className="flex items-center gap-2"
                    >
                      {category.icon}
                      {category.name}
                    </Button>
                  ))}
                </div>

                {/* FAQ List */}
                <div className="space-y-4">
                  {filteredFaqs.map((faq, index) => (
                    <Card key={index} className="border-gray-100">
                      <CardContent className="p-4">
                        <h3 className="font-semibold mb-2">{faq.question}</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                          {faq.answer}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredFaqs.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-gray-500">No questions found matching your search.</p>
                    <Button variant="outline" className="mt-4" onClick={() => setSearchQuery('')}>
                      Clear Search
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Resources */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">Resources & Documentation</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Guides, tutorials, and technical documentation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((resource, index) => (
              <Card key={index} className="border-gray-200 hover:border-purple-300 transition-colors">
                <CardContent className="p-6 text-center">
                  <div className="flex items-center justify-center mb-4">
                    <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600">
                      {resource.icon}
                    </div>
                  </div>
                  <h3 className="font-bold mb-2">{resource.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{resource.description}</p>
                  <Badge variant="outline" className="mb-4">{resource.type}</Badge>
                  <Button variant="outline" size="sm" className="w-full">
                    {resource.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* System Status */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-4">System Status</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Real-time status of all LaundryIQ services
            </p>
          </div>

          <Card className="border-green-200 bg-green-50/30 dark:bg-green-900/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                All Systems Operational
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {statusItems.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="font-medium">{item.service}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge className="bg-green-100 text-green-800">Operational</Badge>
                      <span className="text-sm text-gray-600">{item.uptime} uptime</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Contact Form */}
        <Card className="border-blue-200 bg-blue-50/30 dark:bg-blue-900/10">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Still Need Help?</CardTitle>
            <p className="text-center text-gray-600 dark:text-gray-300">
              Send us a detailed message and we'll get back to you within 4 hours
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-medium">Your Name</label>
                <Input placeholder="Enter your name" />
              </div>
              <div>
                <label className="text-sm font-medium">Email Address</label>
                <Input placeholder="Enter your email" type="email" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium">Subject</label>
              <Input placeholder="Brief description of your issue" />
            </div>
            <div>
              <label className="text-sm font-medium">Message</label>
              <Textarea placeholder="Provide detailed information about your question or issue..." rows={5} />
            </div>
            <div className="text-center">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Send Message
              </Button>
              <p className="text-sm text-gray-500 mt-2">
                We typically respond within 4 hours during business hours
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}