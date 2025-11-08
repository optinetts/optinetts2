import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Zap, Shield, Clock, Users, ArrowRight, Check, X, Wifi, Monitor, Router, ChevronDown, ChevronUp, HelpCircle } from "lucide-react";
import videoSrc from "@/assets/video.mp4";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Unique Split Layout */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Hero Video Background */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="object-cover w-full h-full"
            src={videoSrc}
            style={{ filter: 'brightness(0.7)' }}
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 md:w-64 md:h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-1/3 right-1/4 w-24 h-24 md:w-48 md:h-48 bg-blue-500/20 rounded-full blur-3xl animate-bounce-slow" />
          <div className="absolute top-1/2 left-1/2 w-16 h-16 md:w-32 md:h-32 bg-cyan-500/20 rounded-full blur-2xl animate-float" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-screen py-20">
            
            {/* Left Side - Main Content */}
            <div className="lg:col-span-7 space-y-8">
              {/* Floating Badge */}
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium animate-slide-down">
                <Zap className="w-4 h-4 mr-2 text-yellow-400" />
                <span>Now Available: 10 Gbps Fiber Internet</span>
              </div>

              {/* Main Headline */}
              <div className="space-y-6">
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight animate-slide-up">
                  <span className="block">The Future of</span>
                  <span className="block">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 animate-gradient-x">
                      Internet
                    </span>
                  </span>
                  <span className="block">is Here</span>
                </h1>
                
                <p className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-2xl leading-relaxed animate-slide-up-delay">
                  Experience lightning-fast fiber internet with speeds up to 10 Gbps. 
                  No contracts, no compromises, just pure performance.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 animate-slide-up-delay-2">
                <Link to="/pricing">
                  <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold text-lg px-8 py-4 rounded-full transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-purple-500/25">
                    <Zap className="w-5 h-5 mr-2" />
                    Get Started Now
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto border-2 border-white/30 text-white hover:bg-white hover:text-black font-semibold text-lg px-8 py-4 rounded-full backdrop-blur-md transition-all duration-300 transform hover:scale-105">
                    <Users className="w-5 h-5 mr-2" />
                    Contact Sales
                  </Button>
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8 animate-fade-in-up">
                <div className="text-center lg:text-left">
                  <div className="text-2xl md:text-3xl font-bold text-white">10 Gbps</div>
                  <div className="text-sm text-gray-400">Max Speed</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl md:text-3xl font-bold text-white">99.9%</div>
                  <div className="text-sm text-gray-400">Uptime</div>
                </div>
                <div className="text-center lg:text-left">
                  <div className="text-2xl md:text-3xl font-bold text-white">24/7</div>
                  <div className="text-sm text-gray-400">Support</div>
                </div>
              </div>
            </div>

            {/* Right Side - Interactive Elements */}
            <div className="lg:col-span-5 relative">
              <div className="relative z-10 space-y-6">
                
                {/* Speed Test Card */}
                <Card className="p-6 bg-white/10 backdrop-blur-md border border-white/20 text-white transform hover:scale-105 transition-all duration-300 animate-slide-in-right">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Live Speed Test</h3>
                    <Monitor className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-300">Download</span>
                      <span className="text-xl font-bold text-green-400">9.2 Gbps</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div className="bg-gradient-to-r from-green-400 to-cyan-400 h-2 rounded-full w-[92%] animate-progress"></div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-300">Upload</span>
                      <span className="text-xl font-bold text-blue-400">8.8 Gbps</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div className="bg-gradient-to-r from-blue-400 to-purple-400 h-2 rounded-full w-[88%] animate-progress-delay"></div>
                    </div>
                  </div>
                </Card>

                {/* Features Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Card className="p-4 bg-white/10 backdrop-blur-md border border-white/20 text-white transform hover:scale-105 transition-all duration-300 animate-slide-in-right-delay">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-green-500/20 rounded-lg">
                        <Shield className="w-5 h-5 text-green-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">No Contracts</h4>
                        <p className="text-xs text-gray-400">Cancel anytime</p>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-4 bg-white/10 backdrop-blur-md border border-white/20 text-white transform hover:scale-105 transition-all duration-300 animate-slide-in-right-delay-2">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-500/20 rounded-lg">
                        <Clock className="w-5 h-5 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">Quick Install</h4>
                        <p className="text-xs text-gray-400">3-5 days setup</p>
                      </div>
                    </div>
                  </Card>
                </div>

                {/* Floating Network Visualization */}
                <div className="relative mt-8 animate-float">
                  <div className="w-full h-32 relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-lg backdrop-blur-sm border border-white/10">
                      <div className="p-4 h-full flex items-center justify-center">
                        <div className="grid grid-cols-4 gap-2 w-full">
                          {[...Array(16)].map((_, i) => (
                            <div
                              key={i}
                              className="h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded animate-pulse"
                              style={{ animationDelay: `${i * 0.1}s` }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
          <div className="flex flex-col items-center text-white/60">
            <span className="text-sm mb-2">Scroll to explore</span>
            <ChevronDown className="w-6 h-6" />
          </div>
        </div>
      </section>

      {/* Stats Section - Enhanced */}
      <section className="py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
            <div className="text-center group animate-slide-in-left hover-lift">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-gradient mb-2 group-hover:scale-110 transition-transform duration-300">
                10 Gbps
              </div>
              <div className="text-muted-foreground text-sm md:text-base">Maximum Speed</div>
              <div className="w-16 h-1 bg-gradient-purple-blue mx-auto mt-3 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
            <div className="text-center group animate-slide-in-left animate-stagger-1 hover-lift">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-gradient mb-2 group-hover:scale-110 transition-transform duration-300">
                99.9%
              </div>
              <div className="text-muted-foreground text-sm md:text-base">Uptime Guarantee</div>
              <div className="w-16 h-1 bg-gradient-purple-blue mx-auto mt-3 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
            <div className="text-center group animate-slide-in-left animate-stagger-2 hover-lift">
              <div className="text-4xl md:text-5xl lg:text-6xl font-bold text-gradient mb-2 group-hover:scale-110 transition-transform duration-300">
                24/7
              </div>
              <div className="text-muted-foreground text-sm md:text-base">Customer Support</div>
              <div className="w-16 h-1 bg-gradient-purple-blue mx-auto mt-3 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Enhanced */}
      <section className="py-16 md:py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-glow rounded-full blur-3xl opacity-10 animate-pulse-slow" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 animate-slide-up">
              Why Choose <span className="text-gradient">Optinetts</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-slide-up-delay">
              Experience the difference with our cutting-edge technology
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {[
              { icon: Zap, title: "Blazing Fast", desc: "Up to 10 Gbps speeds for seamless streaming and gaming", color: "from-yellow-400 to-orange-500" },
              { icon: Shield, title: "Secure Connection", desc: "Enterprise-grade security protecting your data 24/7", color: "from-green-400 to-blue-500" },
              { icon: Clock, title: "99.9% Uptime", desc: "Reliable connection you can count on, day and night", color: "from-blue-400 to-purple-500" },
              { icon: Users, title: "Expert Support", desc: "24/7 customer service ready to help when you need it", color: "from-purple-400 to-pink-500" },
            ].map((feature, i) => (
              <Card
                key={i}
                className={`group p-6 hover:border-primary transition-all duration-500 hover:scale-105 animate-scale-in bg-card/50 backdrop-blur border-0 hover:shadow-2xl hover-glow relative overflow-hidden animate-stagger-${i + 1}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  <feature.icon className="w-6 h-6 md:w-7 md:h-7 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-semibold mb-2 md:mb-3 group-hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed group-hover:text-foreground/80 transition-colors duration-300">
                  {feature.desc}
                </p>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Cutting-Edge <span className="text-gradient">Fiber Technology</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Experience the power of pure fiber optic internet
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <Card className="p-8 bg-card/50 backdrop-blur">
              <h3 className="text-2xl font-bold mb-6">Why Fiber is Superior</h3>
              <div className="space-y-4">
                {[
                  "100% fiber optic network - no copper cables",
                  "Symmetrical upload and download speeds",
                  "Lower latency for gaming and video calls",
                  "More reliable in extreme weather",
                  "Future-proof technology",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                    <Check className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </Card>

            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Fiber Speed", value: "Up to 10 Gbps", gradient: "from-purple-500 to-blue-500" },
                { label: "Cable Speed", value: "Up to 1 Gbps", gradient: "from-gray-500 to-gray-600" },
                { label: "Fiber Latency", value: "< 5ms", gradient: "from-purple-500 to-blue-500" },
                { label: "Cable Latency", value: "20-50ms", gradient: "from-gray-500 to-gray-600" },
              ].map((stat, i) => (
                <Card key={i} className="p-6 text-center bg-card/50 backdrop-blur animate-scale-in" style={{ animationDelay: `${i * 0.15}s` }}>
                  <div className={`text-3xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Installation Process Section */}
      <section className="py-20 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-glow rounded-full blur-3xl opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Simple <span className="text-gradient">Installation Process</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Get connected in 3 easy steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { step: "01", title: "Check Availability", desc: "Enter your address to see if fiber is available in your area" },
              { step: "02", title: "Choose Your Plan", desc: "Select the perfect speed tier for your household needs" },
              { step: "03", title: "Professional Install", desc: "Our certified technicians install everything - usually within 3-5 days" },
            ].map((item, i) => (
              <Card key={i} className="p-8 text-center bg-card/50 backdrop-blur hover:border-primary transition-all duration-300 animate-fade-in-up" style={{ animationDelay: `${i * 0.2}s` }}>
                <div className="text-5xl font-bold text-gradient mb-4">{item.step}</div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Coverage Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Expanding <span className="text-gradient">Coverage</span> Nationwide
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                We're rapidly expanding our fiber network across the country. Check if we're available in your area today.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  "500+ cities covered nationwide",
                  "20,000+ miles of fiber deployed",
                  "New neighborhoods added weekly",
                  "Rural expansion underway",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                    <div className="w-2 h-2 rounded-full bg-gradient-purple-blue" />
                    <span className="text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact">
                <Button size="lg" className="gradient-purple-blue text-white font-semibold">
                  Check Availability
                </Button>
              </Link>
            </div>

            <Card className="p-8 bg-card/50 backdrop-blur">
              <h3 className="text-2xl font-bold mb-6">Currently Serving</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "New York", "Los Angeles", "Chicago", "Houston",
                  "Phoenix", "Philadelphia", "San Antonio", "San Diego",
                  "Dallas", "Austin", "Seattle", "Denver"
                ].map((city, i) => (
                  <div key={i} className="p-3 rounded-lg bg-background/50 text-center text-sm animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                    {city}
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Comparison Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Optinetts vs <span className="text-gradient">Traditional ISPs</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              See why customers are switching to fiber
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-8 bg-gradient-purple-blue text-white">
                <h3 className="text-2xl font-bold mb-6">Optinetts Fiber</h3>
                <div className="space-y-4">
                  {[
                    "Up to 10 Gbps speeds",
                    "No data caps ever",
                    "No contracts required",
                    "Free installation",
                    "24/7 expert support",
                    "99.9% uptime guarantee",
                    "Free WiFi router included",
                    "Symmetrical speeds",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                      <Check className="w-5 h-5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-8 bg-card/50 backdrop-blur">
                <h3 className="text-2xl font-bold mb-6">Traditional Cable</h3>
                <div className="space-y-4">
                  {[
                    "Up to 1 Gbps (advertised)",
                    "Data caps and overage fees",
                    "1-2 year contracts",
                    "Installation fees ($50-200)",
                    "Limited support hours",
                    "Frequent outages",
                    "Router rental fees ($10-15/mo)",
                    "Slow upload speeds",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-muted-foreground animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                      <X className="w-5 h-5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery/Showcase Section - Enhanced */}
      <section className="py-16 md:py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 gradient-radial opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 animate-slide-up">
              See Our <span className="text-gradient">Network in Action</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto animate-slide-up-delay">
              Cutting-edge infrastructure delivering blazing-fast internet across the nation
            </p>
          </div>

          {/* Main Featured Image */}
          <div className="mb-8 md:mb-12 animate-scale-in">
            <Card className="overflow-hidden bg-card/50 backdrop-blur group hover-glow transition-all duration-500">
              <div className="relative h-64 md:h-96 lg:h-[500px]">
                <img
                  src="https://blog.lacnic.net/wp-content/uploads/2022/11/internet20an%CC%83os.jpeg"
                  alt="State-of-the-Art Fiber Network"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center">
                  <div className="p-6 md:p-8 lg:p-12 text-white max-w-xl lg:max-w-2xl">
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 md:mb-4 animate-slide-in-left">
                      State-of-the-Art Fiber Network
                    </h3>
                    <p className="text-base md:text-lg lg:text-xl mb-4 md:mb-6 opacity-90 animate-slide-in-left animate-stagger-1">
                      Our advanced fiber optic infrastructure delivers unparalleled speed and reliability directly to your home.
                    </p>
                    <Button size="lg" className="bg-white text-black hover:bg-gray-100 font-semibold transform hover:scale-105 transition-all duration-300 animate-slide-in-left animate-stagger-2">
                      Learn About Our Technology
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {[
              {
                src: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                title: "Data Centers",
                description: "Redundant infrastructure ensuring 99.9% uptime",
                color: "from-blue-500 to-cyan-500"
              },
              {
                src: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                title: "Professional Installation",
                description: "Expert technicians ensure perfect setup",
                color: "from-green-500 to-emerald-500"
              },
              {
                src: "https://images.unsplash.com/photo-1484807352052-23338990c6c6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                title: "Smart Homes",
                description: "Supporting all your connected devices",
                color: "from-purple-500 to-pink-500"
              },
              {
                src: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                title: "Gaming Paradise",
                description: "Ultra-low latency for competitive gaming",
                color: "from-red-500 to-orange-500"
              },
              {
                src: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
                title: "4K Streaming",
                description: "Buffer-free entertainment for the whole family",
                color: "from-indigo-500 to-purple-500"
              },
              {
                src: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
                title: "Business Ready",
                description: "Enterprise solutions for remote work",
                color: "from-teal-500 to-blue-500"
              }
            ].map((item, i) => (
              <Card key={i} className={`group overflow-hidden bg-card/50 backdrop-blur hover:scale-105 transition-all duration-500 hover-glow animate-rotate-in animate-stagger-${(i % 4) + 1}`}>
                <div className="relative h-48 md:h-64">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                  <div className="absolute inset-0 flex items-end">
                    <div className="p-4 md:p-6 text-white w-full">
                      <div className={`inline-block px-2 py-1 rounded-full bg-gradient-to-r ${item.color} text-xs font-medium mb-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0`}>
                        {item.title}
                      </div>
                      <h4 className="text-base md:text-lg font-semibold mb-1 md:mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        {item.title}
                      </h4>
                      <p className="text-xs md:text-sm opacity-90 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Stats Overlay - Enhanced */}
          <div className="mt-12 md:mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
            {[
              { value: "500+", label: "Cities Covered", icon: "🏙️" },
              { value: "1M+", label: "Happy Customers", icon: "😊" },
              { value: "20K+", label: "Miles of Fiber", icon: "🔌" },
              { value: "24/7", label: "Expert Support", icon: "🛠️" }
            ].map((stat, i) => (
              <div key={i} className={`group animate-fade-in-up animate-stagger-${i + 1} hover-lift`}>
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-gradient mb-2 group-hover:scale-105 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-muted-foreground text-sm md:text-base">{stat.label}</div>
                <div className="w-12 h-1 bg-gradient-purple-blue mx-auto mt-2 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Internet Solutions Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="text-gradient">Internet Solutions</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose from our range of high-speed internet and cable services designed for your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Fiber Internet */}
            <Card className="p-8 bg-card/50 backdrop-blur hover:border-primary transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Fiber Internet</h3>
              <p className="text-muted-foreground mb-6">
                Lightning-fast fiber optic internet with speeds up to 10Gbps. Perfect for streaming, gaming, and working from home.
              </p>
              <Button variant="outline" className="group">
                Learn More
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Card>

            {/* Cable Internet */}
            <Card className="p-8 bg-card/50 backdrop-blur hover:border-primary transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 rounded-lg bg-gradient-to-r from-green-500 to-blue-500 flex items-center justify-center mb-6">
                <Wifi className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Cable Internet</h3>
              <p className="text-muted-foreground mb-6">
                Reliable cable internet service with consistent speeds. Great value for households with moderate usage.
              </p>
              <Button variant="outline" className="group">
                Learn More
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Card>

            {/* WiFi Equipment */}
            <Card className="p-8 bg-card/50 backdrop-blur hover:border-primary transition-all duration-300 hover:scale-105">
              <div className="w-16 h-16 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mb-6">
                <Router className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4">WiFi Equipment</h3>
              <p className="text-muted-foreground mb-6">
                Professional-grade WiFi routers and mesh systems for whole-home coverage. Never worry about dead zones again.
              </p>
              <Button variant="outline" className="group">
                Learn More
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* WiFi & Smart Home Section */}
      <section className="py-20 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-glow rounded-full blur-3xl opacity-10" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              WiFi & <span className="text-gradient">Smart Home Solutions</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Complete connectivity solutions for modern homes
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h3 className="text-3xl font-bold mb-6">Whole-Home WiFi Coverage</h3>
              <div className="space-y-6">
                {[
                  {
                    icon: Wifi,
                    title: "Mesh Network Technology",
                    desc: "Seamless coverage throughout your entire home with no dead zones"
                  },
                  {
                    icon: Shield,
                    title: "Advanced Security",
                    desc: "WPA3 encryption and automatic security updates protect your network"
                  },
                  {
                    icon: Monitor,
                    title: "Smart Device Management",
                    desc: "Prioritize bandwidth for gaming, streaming, and work applications"
                  }
                ].map((feature, i) => (
                  <div key={i} className="flex items-start gap-4 animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s` }}>
                    <div className="w-12 h-12 rounded-lg bg-gradient-purple-blue flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold mb-2">{feature.title}</h4>
                      <p className="text-muted-foreground">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Card className="p-8 bg-card/50 backdrop-blur">
              <h3 className="text-2xl font-bold mb-6">Smart Home Ready</h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  "Smart TVs & Streaming",
                  "Gaming Consoles",
                  "Security Cameras",
                  "Smart Thermostats",
                  "Voice Assistants",
                  "IoT Devices",
                  "Home Automation",
                  "Video Conferencing"
                ].map((device, i) => (
                  <div key={i} className="p-3 rounded-lg bg-background/50 text-center text-sm animate-fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                    {device}
                  </div>
                ))}
              </div>
              <p className="text-muted-foreground text-sm">
                Our network supports 100+ connected devices simultaneously without performance degradation.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              Get answers to common questions about our internet services
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {[
              {
                question: "What internet speeds do you offer?",
                answer: "We offer fiber internet speeds ranging from 100 Mbps to 10 Gbps. Our most popular residential plans include 1 Gbps and 2 Gbps options, perfect for streaming, gaming, and working from home."
              },
              {
                question: "Is there a data cap on your internet plans?",
                answer: "No, all of our internet plans come with unlimited data. You'll never have to worry about overage fees or throttling due to data usage."
              },
              {
                question: "How long does installation take?",
                answer: "Professional installation typically takes 2-4 hours and is usually scheduled within 3-5 business days of your order. Our certified technicians handle everything from running cables to setting up your WiFi network."
              },
              {
                question: "Do you require long-term contracts?",
                answer: "No contracts required! We believe in earning your business through superior service, not binding agreements. You can cancel anytime without early termination fees."
              },
              {
                question: "What equipment is included?",
                answer: "All plans include a high-performance WiFi router/modem combo at no extra cost. For larger homes, we offer mesh network systems to ensure complete coverage."
              },
              {
                question: "Is customer support available 24/7?",
                answer: "Yes, our technical support team is available 24/7/365. You can reach us by phone, chat, or email whenever you need assistance."
              }
            ].map((faq, i) => (
              <Card key={i} className="mb-4 bg-card/50 backdrop-blur">
                <details className="group">
                  <summary className="flex items-center justify-between p-6 cursor-pointer hover:bg-muted/50 transition-colors">
                    <h3 className="text-lg font-semibold pr-4">{faq.question}</h3>
                    <ChevronDown className="w-5 h-5 text-muted-foreground group-open:rotate-180 transition-transform flex-shrink-0" />
                  </summary>
                  <div className="px-6 pb-6">
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                </details>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-2">
                <HelpCircle className="mr-2 w-5 h-5" />
                Contact Support
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 gradient-radial opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <Card className="p-12 text-center max-w-3xl mx-auto bg-card/80 backdrop-blur">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of satisfied customers enjoying lightning-fast internet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/pricing">
                <Button size="lg" className="gradient-purple-blue text-white font-semibold">
                  View Plans <ArrowRight className="ml-2 w-5 h-5" />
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
      </section>
    </div>
  );
};

export default Home;
