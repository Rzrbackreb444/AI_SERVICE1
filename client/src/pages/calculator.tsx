import LoanCalculator from "@/components/loan-calculator";
import OptimalSocialMeta from "@/components/optimal-social-meta";

export default function Calculator() {
  return (
    <div>
      <OptimalSocialMeta 
        title="Loan Calculator - Estimate Your Laundromat Funding"
        description="Calculate loan payments and funding needs for your laundromat investment. Interactive calculator with expert recommendations and financing options."
        image={`${window.location.origin}/assets/tlfg social_1753661960023.png`}
        url={window.location.href}
      />
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-tlfg-primary to-tlfg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">Loan Calculator</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Estimate your funding needs and payment schedules with our interactive calculator. 
            Make informed decisions about your laundromat investment.
          </p>
        </div>
      </section>

      {/* Calculator Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <LoanCalculator />
        </div>
      </section>
    </div>
  );
}
