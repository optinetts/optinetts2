import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";
import { Link } from "react-router-dom";

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      speed: "300 Mbps",
      price: "49",
      features: [
        "300 Mbps download",
        "300 Mbps upload",
        "Unlimited data",
        "Free installation",
        "WiFi 6 router included",
        "24/7 support",
      ],
    },
    {
      name: "Pro",
      speed: "1 Gbps",
      price: "79",
      popular: true,
      features: [
        "1 Gbps download",
        "1 Gbps upload",
        "Unlimited data",
        "Free installation",
        "WiFi 6E mesh system",
        "Priority support",
        "Static IP available",
      ],
    },
    {
      name: "Ultra",
      speed: "2 Gbps",
      price: "129",
      features: [
        "2 Gbps download",
        "2 Gbps upload",
        "Unlimited data",
        "Free installation",
        "Premium mesh WiFi",
        "Dedicated support",
        "Static IP included",
        "Advanced security",
      ],
    },
    {
      name: "Enterprise",
      speed: "10 Gbps",
      price: "299",
      features: [
        "10 Gbps download",
        "10 Gbps upload",
        "Unlimited data",
        "Professional installation",
        "Enterprise WiFi system",
        "Account manager",
        "Multiple static IPs",
        "Advanced security suite",
        "99.9% SLA",
      ],
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Simple <span className="text-gradient">Pricing</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            No contracts. No hidden fees. Cancel anytime.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {plans.map((plan, i) => (
            <Card
              key={i}
              className={`p-8 hover:scale-105 transition-all duration-300 animate-fade-in-up relative ${
                plan.popular
                  ? "border-primary shadow-lg shadow-primary/20"
                  : "bg-card/50 backdrop-blur"
              }`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 gradient-purple-blue rounded-full flex items-center gap-1">
                  <Star className="w-4 h-4 text-white fill-white" />
                  <span className="text-sm font-semibold text-white">Most Popular</span>
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="text-muted-foreground mb-4">{plan.speed}</div>
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold">${plan.price}</span>
                  <span className="text-muted-foreground ml-2">/month</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link to="/contact">
                <Button
                  className={`w-full ${
                    plan.popular ? "gradient-purple-blue text-white" : ""
                  }`}
                  variant={plan.popular ? "default" : "outline"}
                >
                  Get Started
                </Button>
              </Link>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 bg-card/50 backdrop-blur animate-fade-in">
            <h2 className="text-2xl font-bold mb-6 text-center">What's Included</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-gradient mb-2">$0</div>
                <div className="text-sm text-muted-foreground">Installation Fee</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient mb-2">$0</div>
                <div className="text-sm text-muted-foreground">Equipment Rental</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient mb-2">$0</div>
                <div className="text-sm text-muted-foreground">Activation Fee</div>
              </div>
            </div>
          </Card>
        </div>

        {/* FAQ */}
        <div className="max-w-3xl mx-auto mt-16">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              {
                q: "Are there any contracts?",
                a: "No! All our plans are month-to-month with no long-term contracts. Cancel anytime.",
              },
              {
                q: "What's the installation process?",
                a: "Our professional technicians handle everything. Installation typically takes 2-3 hours and is completely free.",
              },
              {
                q: "Can I upgrade or downgrade my plan?",
                a: "Yes, you can change your plan at any time. Changes take effect on your next billing cycle.",
              },
              {
                q: "Is there a data cap?",
                a: "Absolutely not. All plans include unlimited data with no throttling or overage fees.",
              },
            ].map((faq, i) => (
              <Card key={i} className="p-6 bg-card/50 backdrop-blur animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16 animate-fade-in">
          <p className="text-xl text-muted-foreground mb-6">
            Need help choosing the right plan?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="gradient-purple-blue text-white">
                Contact Sales
              </Button>
            </Link>
            <a href="tel:+18883386402">
              <Button size="lg" variant="outline" className="border-2">
                Call +1 (888) 338-6402
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
