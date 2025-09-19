import { useState, useEffect } from "react";
import { HeroSection } from "@/components/ui/hero-section";
import { ModelSelector } from "@/components/ui/model-selector";
import { PriceComparison } from "@/components/ui/price-comparison";
import { ColorSelector } from "@/components/ui/color-selector";
import { iPhoneModels } from "@/lib/iphone-prices";

const Index = () => {
  const [selectedModel, setSelectedModel] = useState("iphone-17-pro");
  const [selectedColor, setSelectedColor] = useState("Blue Titanium");

  // Update selected color when model changes
  useEffect(() => {
    const currentModel = iPhoneModels.find(model => model.id === selectedModel);
    if (currentModel) {
      setSelectedColor(currentModel.defaultColor);
    }
  }, [selectedModel]);

  return (
    <div className="min-h-screen">
      <HeroSection />
      <ModelSelector 
        selectedModel={selectedModel} 
        onModelChange={setSelectedModel} 
      />
      
      {/* Color Selector Section */}
      <section className="py-8 bg-gradient-to-r from-background to-secondary/20 border-t">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold mb-2">Choose Your Color</h3>
              <p className="text-muted-foreground">Select the perfect color for your iPhone</p>
            </div>
            <ColorSelector 
              selectedModel={selectedModel}
              selectedColor={selectedColor}
              onColorChange={setSelectedColor}
            />
          </div>
        </div>
      </section>
      
      <PriceComparison 
        selectedModel={selectedModel} 
        selectedColor={selectedColor}
      />
    </div>
  );
};

export default Index;