import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { iPhoneModels } from "@/lib/iphone-prices";

interface ModelSelectorProps {
  selectedModel: string;
  onModelChange: (modelId: string) => void;
}

export function ModelSelector({ selectedModel, onModelChange }: ModelSelectorProps) {
  return (
    <section className="py-16 bg-secondary/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Choose Your iPhone Model
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Select the iPhone model you're interested in to see global price comparisons
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {iPhoneModels.map((model) => (
            <Card 
              key={model.id}
              className={`p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                selectedModel === model.id 
                  ? 'ring-2 ring-primary bg-gradient-secondary shadow-glow' 
                  : 'hover:bg-card-hover'
              }`}
              onClick={() => onModelChange(model.id)}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  {model.isNew && (
                    <Badge className="mb-2 bg-primary text-primary-foreground">
                      New
                    </Badge>
                  )}
                  <h3 className="font-bold text-lg">{model.name}</h3>
                  <p className="text-muted-foreground">{model.storage} • {model.defaultColor}</p>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold">
                    ₹{model.basePriceINR.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    India Base Price
                  </div>
                </div>
              </div>
              
              <Button 
                variant={selectedModel === model.id ? "default" : "outline"}
                className="w-full"
              >
                {selectedModel === model.id ? 'Selected' : 'Compare Prices'}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}