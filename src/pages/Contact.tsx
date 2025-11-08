import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Get In <span className="text-gradient">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Have questions? We're here to help. Reach out anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="p-6 bg-card/50 backdrop-blur animate-fade-in">
              <div className="w-12 h-12 rounded-lg bg-gradient-purple-blue flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Phone</h3>
              <a
                href="tel:+18883386402"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                +1 (888) 338-6402
              </a>
              <p className="text-sm text-muted-foreground mt-2">Mon-Fri 8am-8pm EST</p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <div className="w-12 h-12 rounded-lg bg-gradient-purple-blue flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Email</h3>
              <a
                href="mailto:info@optinetts.com"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                info@optinetts.com
              </a>
              <p className="text-sm text-muted-foreground mt-2">24-hour response time</p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="w-12 h-12 rounded-lg bg-gradient-purple-blue flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-semibold mb-2">Support Hours</h3>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Monday - Friday: 24/7</p>
                <p>Saturday - Sunday: 24/7</p>
                <p className="font-semibold text-foreground mt-2">We're always here!</p>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-8 bg-card/50 backdrop-blur animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <h2 className="text-2xl font-bold mb-6">Send Us A Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="John Doe"
                    className="bg-background"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="bg-background"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Phone Number
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(555) 123-4567"
                      className="bg-background"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us how we can help..."
                    rows={6}
                    className="bg-background resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full gradient-purple-blue text-white">
                  Send Message
                </Button>
              </form>
            </Card>

            {/* Quick Links */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="p-6 bg-card/50 backdrop-blur">
                <h3 className="font-semibold mb-2">Sales Inquiries</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Interested in our services? Our sales team is ready to help.
                </p>
                <a href="tel:+18883386402" className="text-sm text-primary hover:underline">
                  Call Sales: +1 (888) 338-6402
                </a>
              </Card>

              <Card className="p-6 bg-card/50 backdrop-blur">
                <h3 className="font-semibold mb-2">Technical Support</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Need help with your service? We're available 24/7.
                </p>
                <a href="tel:+18883386402" className="text-sm text-primary hover:underline">
                  Call Support: +1 (888) 338-6402
                </a>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
