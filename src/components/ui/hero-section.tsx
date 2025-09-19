import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-iphones.jpg";

export function HeroSection() {
  const scrollToComparison = () => {
    const element = document.getElementById('price-comparison');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="iPhone models comparison" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Find the Best
          <br />
          <span className="bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            iPhone Prices
          </span>
          <br />
          Worldwide
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-2xl mx-auto leading-relaxed">
          Compare iPhone 14 to iPhone 17 series prices across 70+ countries with INR as the base currency.
          Find the best global deals and save thousands on your next iPhone purchase.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button 
            onClick={scrollToComparison}
            size="lg" 
            className="bg-white text-primary hover:bg-blue-50 px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-glow transition-all duration-300"
          >
            Compare Prices Now
            <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
          
          <Button 
            variant="outline" 
            size="lg"
            className="border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold backdrop-blur-sm transition-all duration-300"
          >
            How It Works
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="text-3xl font-bold mb-2">70+</div>
            <div className="text-blue-100">Countries Tracked</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="text-3xl font-bold mb-2">₹50K+</div>
            <div className="text-blue-100">Average Savings</div>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
            <div className="text-3xl font-bold mb-2">₹₹₹</div>
            <div className="text-blue-100">INR Conversion</div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-white/60" />
      </div>
    </section>
  );
}