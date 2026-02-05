import { useEffect, useState } from "react";
import { X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const SupportPopup = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show popup after 5 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 animate-in fade-in duration-300">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleClose}
      />
      
      {/* Popup */}
      <div className="relative bg-gradient-to-br from-purple-600 via-purple-700 to-pink-600 rounded-2xl shadow-2xl p-8 max-w-md w-full border-2 border-white/20 animate-in zoom-in-95 duration-300 glow-purple">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
          aria-label="Close popup"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Content */}
        <div className="text-center space-y-6">
          {/* Headline */}
          <h2 className="text-3xl font-bold text-white tracking-tight">
            Internet not working?
          </h2>

          {/* Subtext */}
          <p className="text-white/90 text-lg leading-relaxed">
            Get instant help for slow internet, outages, setup issues, or cable problems.
          </p>

          {/* CTA Button */}
          <a href="tel:+18883386402" className="block">
            <Button 
              size="lg"
              className="w-full bg-white text-purple-600 hover:bg-white/90 font-bold text-lg py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
            >
              <Phone className="w-5 h-5 mr-2" />
              CALL SUPPORT NOW
            </Button>
          </a>

          {/* Trust Line */}
          <div className="pt-4 border-t border-white/20">
            <p className="text-white/70 text-xs uppercase tracking-wider font-semibold">
              Quick Assistance · No Forms · Talk to Real Agent
            </p>
            <a 
              href="tel:+18883386402" 
              className="text-white font-bold text-sm mt-2 inline-block hover:underline"
            >
              1-888-338-6402
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportPopup;
