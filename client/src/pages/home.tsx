import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Rocket, TrendingUp, Handshake, Calculator } from "lucide-react";

export default function Home() {
  const showContactModal = () => {
    const event = new CustomEvent('showContactModal');
    window.dispatchEvent(event);
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-tlfg-primary to-tlfg-secondary min-h-screen flex items-center">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(rgba(29, 181, 132, 0.9), rgba(15, 118, 110, 0.9)), url('https://images.unsplash.com/photo-1582735689369-4fe89db7114c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Fund Your<br />
            <span className="text-yellow-300">Laundromat Dreams</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Professional funding consultation for the commercial laundry industry. 
            From startup capital to equipment financing – we help build your success.
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold mb-2">Up to $500K</h3>
                <p className="text-lg">Startup Funding</p>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold mb-2">$10K - $5M</h3>
                <p className="text-lg">Business Financing</p>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-6 text-center">
                <h3 className="text-2xl font-bold mb-2">Same Day</h3>
                <p className="text-lg">Funding Available</p>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex justify-center">
            <Link href="/startup-funding">
              <Button className="bg-yellow-400 text-tlfg-dark hover:bg-yellow-300 px-8 py-4 text-lg font-bold w-full sm:w-auto">
                Get Startup Funding
              </Button>
            </Link>
            <Link href="/calculator">
              <Button variant="outline" className="bg-white/20 backdrop-blur-sm text-white border-white hover:bg-white hover:text-tlfg-primary px-8 py-4 text-lg font-bold w-full sm:w-auto">
                Calculate Loan
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-tlfg-dark mb-4">Complete Funding Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Three decades of industry expertise helping laundromat owners secure the right funding at every stage of their business journey.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Link href="/startup-funding">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardContent className="p-8">
                  <Rocket className="h-12 w-12 text-tlfg-primary mb-4" />
                  <h3 className="text-xl font-bold text-tlfg-dark mb-4">Startup Funding</h3>
                  <p className="text-gray-600 mb-4">Personal credit-based funding up to $500,000 for new laundromat ventures.</p>
                  <div className="text-tlfg-primary font-semibold">Learn More →</div>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/business-financing">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardContent className="p-8">
                  <TrendingUp className="h-12 w-12 text-tlfg-primary mb-4" />
                  <h3 className="text-xl font-bold text-tlfg-dark mb-4">Business Financing</h3>
                  <p className="text-gray-600 mb-4">ROK Financial partnership providing $10K-$5M for established businesses.</p>
                  <div className="text-tlfg-primary font-semibold">Learn More →</div>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/acquisitions">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardContent className="p-8">
                  <Handshake className="h-12 w-12 text-tlfg-primary mb-4" />
                  <h3 className="text-xl font-bold text-tlfg-dark mb-4">Acquisitions</h3>
                  <p className="text-gray-600 mb-4">Specialized funding for purchasing existing laundromat businesses.</p>
                  <div className="text-tlfg-primary font-semibold">Learn More →</div>
                </CardContent>
              </Card>
            </Link>
            
            <Link href="/calculator">
              <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full">
                <CardContent className="p-8">
                  <Calculator className="h-12 w-12 text-tlfg-primary mb-4" />
                  <h3 className="text-xl font-bold text-tlfg-dark mb-4">Loan Calculator</h3>
                  <p className="text-gray-600 mb-4">Interactive tool to estimate funding needs and payment schedules.</p>
                  <div className="text-tlfg-primary font-semibold">Calculate Now →</div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-tlfg-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-4xl font-bold text-tlfg-primary mb-2">30+</div>
              <div className="text-lg">Years Industry Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-tlfg-primary mb-2">$500K</div>
              <div className="text-lg">Maximum Startup Funding</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-tlfg-primary mb-2">Same Day</div>
              <div className="text-lg">Funding Available</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
