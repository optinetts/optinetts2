import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Wifi, Home, Building2, Briefcase, ArrowRight } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Home,
      title: "Residential Internet",
      description: "Perfect for homes and families who demand fast, reliable connectivity for streaming, gaming, and remote work.",
      features: [
        "Speeds up to 2 Gbps",
        "Unlimited data",
        "Free installation",
        "No contracts required",
        "24/7 customer support",
      ],
    },
    {
      icon: Building2,
      title: "Business Solutions",
      description: "Enterprise-grade connectivity designed for businesses of all sizes with dedicated support and guaranteed uptime.",
      features: [
        "Speeds up to 10 Gbps",
        "Dedicated fiber lines",
        "Static IP addresses",
        "Priority support",
        "99.9% SLA guarantee",
      ],
    },
    {
      icon: Briefcase,
      title: "Custom Enterprise",
      description: "Tailored solutions for large organizations with specific requirements and multi-location needs.",
      features: [
        "Custom bandwidth options",
        "Multi-site connectivity",
        "Dedicated account manager",
        "Advanced security features",
        "Custom SLA agreements",
      ],
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <div className="w-16 h-16 rounded-full bg-gradient-purple-blue flex items-center justify-center mx-auto mb-6">
            <Wifi className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our <span className="text-gradient">Services</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Comprehensive internet solutions tailored to your needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, i) => (
            <Card
              key={i}
              className="p-8 hover:border-primary transition-all duration-300 hover:scale-105 animate-fade-in-up bg-card/50 backdrop-blur"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="w-16 h-16 rounded-full bg-gradient-purple-blue flex items-center justify-center mb-6">
                <service.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-muted-foreground mb-6">{service.description}</p>
              <ul className="space-y-3 mb-8">
                {service.features.map((feature, j) => (
                  <li key={j} className="flex items-start">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link to="/pricing">
                <Button className="w-full gradient-purple-blue text-white">
                  View Plans <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
            </Card>
          ))}
        </div>

        {/* Additional Services */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Additional Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Professional Installation",
                desc: "Expert technicians handle everything from fiber installation to equipment setup.",
              },
              {
                title: "Network Security",
                desc: "Advanced firewall and security features to protect your connection.",
              },
              {
                title: "Equipment Rental",
                desc: "High-performance routers and modems available for rent or purchase.",
              },
              {
                title: "Technical Support",
                desc: "24/7 expert support team available via phone, email, or chat.",
              },
            ].map((item, i) => (
              <Card
                key={i}
                className="p-6 bg-card/50 backdrop-blur animate-fade-in"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-20 animate-fade-in">
          <Card className="p-12 max-w-3xl mx-auto bg-card/80 backdrop-blur">
            <h2 className="text-3xl font-bold mb-4">Need Help Choosing?</h2>
            <p className="text-muted-foreground mb-6">
              Our team is ready to help you find the perfect internet solution for your needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="gradient-purple-blue text-white">
                  Contact Us
                </Button>
              </Link>
              <a href="tel:+18883386402">
                <Button size="lg" variant="outline" className="border-2">
                  Call +1 (888) 338-6402
                </Button>
              </a>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Services;
