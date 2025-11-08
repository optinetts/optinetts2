import { Card } from "@/components/ui/card";
import { 
  Zap, Shield, Clock, Headphones, Wifi, Download, 
  Upload, Server, Lock, BarChart, Users, Award 
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast Speeds",
      desc: "Experience blazing speeds up to 10 Gbps for seamless streaming, gaming, and downloads.",
    },
    {
      icon: Shield,
      title: "Advanced Security",
      desc: "Enterprise-grade encryption and DDoS protection keep your data safe 24/7.",
    },
    {
      icon: Clock,
      title: "99.9% Uptime",
      desc: "Reliable connection backed by our industry-leading uptime guarantee.",
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      desc: "Expert technical support available anytime via phone, email, or live chat.",
    },
    {
      icon: Wifi,
      title: "Whole-Home WiFi",
      desc: "Mesh WiFi technology ensures strong signal coverage throughout your space.",
    },
    {
      icon: Download,
      title: "Unlimited Data",
      desc: "No data caps or throttling. Use as much bandwidth as you need.",
    },
    {
      icon: Upload,
      title: "Symmetric Speeds",
      desc: "Equal upload and download speeds perfect for content creators and remote work.",
    },
    {
      icon: Server,
      title: "Low Latency",
      desc: "Ultra-low ping times ideal for online gaming and video conferencing.",
    },
    {
      icon: Lock,
      title: "Privacy Protected",
      desc: "We never sell your data or track your online activity.",
    },
    {
      icon: BarChart,
      title: "Usage Dashboard",
      desc: "Monitor your connection and usage in real-time with our mobile app.",
    },
    {
      icon: Users,
      title: "Multiple Devices",
      desc: "Connect unlimited devices without compromising performance.",
    },
    {
      icon: Award,
      title: "Award Winning",
      desc: "Recognized as the #1 ISP for customer satisfaction three years running.",
    },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Powerful <span className="text-gradient">Features</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Everything you need for a superior internet experience
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20">
          {features.map((feature, i) => (
            <Card
              key={i}
              className="p-6 hover:border-primary transition-all duration-300 hover:scale-105 animate-fade-in-up bg-card/50 backdrop-blur"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-purple-blue flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.desc}</p>
            </Card>
          ))}
        </div>

        {/* Technical Specs */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Technical Specifications</h2>
          <Card className="p-8 bg-card/50 backdrop-blur animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold mb-4 text-gradient">Network</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex justify-between">
                    <span>Technology:</span>
                    <span className="font-semibold text-foreground">Fiber Optic (FTTH)</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Maximum Speed:</span>
                    <span className="font-semibold text-foreground">10 Gbps</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Latency:</span>
                    <span className="font-semibold text-foreground">&lt; 5ms</span>
                  </li>
                  <li className="flex justify-between">
                    <span>IPv6 Support:</span>
                    <span className="font-semibold text-foreground">Yes</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4 text-gradient">Equipment</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex justify-between">
                    <span>WiFi Standard:</span>
                    <span className="font-semibold text-foreground">WiFi 6E (802.11ax)</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Coverage:</span>
                    <span className="font-semibold text-foreground">Up to 3,000 sq ft</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Ethernet Ports:</span>
                    <span className="font-semibold text-foreground">4x Gigabit</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Mesh Compatible:</span>
                    <span className="font-semibold text-foreground">Yes</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </div>

        {/* Comparison */}
        <div className="max-w-4xl mx-auto mt-20">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Fiber?</h2>
          <Card className="overflow-hidden bg-card/50 backdrop-blur">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4">Feature</th>
                    <th className="text-center p-4 text-primary">Fiber</th>
                    <th className="text-center p-4">Cable</th>
                    <th className="text-center p-4">DSL</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr className="border-b border-border">
                    <td className="p-4">Maximum Speed</td>
                    <td className="text-center p-4 text-primary font-semibold">10 Gbps</td>
                    <td className="text-center p-4">1 Gbps</td>
                    <td className="text-center p-4">100 Mbps</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-4">Latency</td>
                    <td className="text-center p-4 text-primary font-semibold">&lt; 5ms</td>
                    <td className="text-center p-4">15-30ms</td>
                    <td className="text-center p-4">30-50ms</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-4">Reliability</td>
                    <td className="text-center p-4 text-primary font-semibold">99.9%</td>
                    <td className="text-center p-4">95%</td>
                    <td className="text-center p-4">90%</td>
                  </tr>
                  <tr>
                    <td className="p-4">Weather Impact</td>
                    <td className="text-center p-4 text-primary font-semibold">None</td>
                    <td className="text-center p-4">Moderate</td>
                    <td className="text-center p-4">High</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Features;
