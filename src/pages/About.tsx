import { Card } from "@/components/ui/card";
import { Users, Target, Award, TrendingUp } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About <span className="text-gradient">WaveNet</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            We're revolutionizing internet connectivity with cutting-edge fiber technology
            and customer-first service.
          </p>
        </div>

        {/* Mission Section */}
        <div className="max-w-4xl mx-auto mb-20">
          <Card className="p-8 md:p-12 bg-card/50 backdrop-blur animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 text-center">Our Mission</h2>
            <p className="text-lg text-muted-foreground text-center leading-relaxed">
              To provide lightning-fast, reliable internet connectivity that empowers individuals
              and businesses to thrive in the digital age. We believe everyone deserves access to
              world-class internet infrastructure without the burden of long-term contracts or
              hidden fees.
            </p>
          </Card>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Users,
                title: "Customer First",
                desc: "Your satisfaction is our priority. We're here 24/7 to support you.",
              },
              {
                icon: Target,
                title: "Innovation",
                desc: "Constantly evolving our technology to deliver the best experience.",
              },
              {
                icon: Award,
                title: "Excellence",
                desc: "Committed to maintaining 99.9% uptime and superior service quality.",
              },
              {
                icon: TrendingUp,
                title: "Growth",
                desc: "Growing with our community, expanding coverage to serve more areas.",
              },
            ].map((value, i) => (
              <Card
                key={i}
                className="p-6 text-center hover:border-primary transition-all duration-300 hover:scale-105 animate-fade-in-up bg-card/50 backdrop-blur"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="w-16 h-16 rounded-full bg-gradient-purple-blue flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.desc}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Story */}
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 md:p-12 bg-card/50 backdrop-blur animate-fade-in">
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Founded in 2020, WaveNet was born from a simple idea: internet service doesn't
                have to be complicated, expensive, or unreliable. Our founders, frustrated with
                traditional ISPs, set out to create a better alternative.
              </p>
              <p>
                Starting with a single city, we've grown to serve thousands of customers across
                multiple states. Our fiber-optic network delivers speeds up to 10 Gbps,
                empowering remote work, online education, and digital entertainment.
              </p>
              <p>
                Today, WaveNet continues to expand, bringing high-speed internet to underserved
                communities and setting new standards for what internet service can be. We're
                not just an ISP – we're your partner in staying connected.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default About;
