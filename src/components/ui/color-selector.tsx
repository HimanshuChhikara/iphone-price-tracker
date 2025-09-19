import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Palette } from "lucide-react";
import { iPhoneModels } from "@/lib/iphone-prices";

interface ColorSelectorProps {
  selectedModel: string;
  selectedColor: string;
  onColorChange: (color: string) => void;
}

export function ColorSelector({ selectedModel, selectedColor, onColorChange }: ColorSelectorProps) {
  const currentModel = iPhoneModels.find(model => model.id === selectedModel);
  
  if (!currentModel) {
    return null;
  }

  return (
    <div className="flex items-center gap-2">
      <Palette className="h-4 w-4 text-muted-foreground" />
      <Select value={selectedColor} onValueChange={onColorChange}>
        <SelectTrigger className="w-48">
          <SelectValue placeholder="Select color">
            <div className="flex items-center gap-2">
              <div 
                className="w-5 h-5 rounded-full border-2 border-gray-300 shadow-sm"
                style={{ 
                  background: getColorGradient(selectedColor),
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
              />
              <span className="font-medium">{selectedColor}</span>
            </div>
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {currentModel.colors.map((color) => (
            <SelectItem key={color} value={color}>
              <div className="flex items-center gap-3">
                <div 
                  className="w-5 h-5 rounded-full border-2 border-gray-300 shadow-sm"
                  style={{ 
                    background: getColorGradient(color),
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}
                />
                <span className="font-medium">{color}</span>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

// Helper function to get color hex values
function getColorHex(color: string): string {
  const colorMap: Record<string, string> = {
    // Titanium colors
    'Natural Titanium': '#8E8E93',
    'Blue Titanium': '#007AFF',
    'White Titanium': '#F2F2F7',
    'Black Titanium': '#1C1C1E',
    
    // Standard colors
    'Blue': '#007AFF',
    'Pink': '#FF2D92',
    'Yellow': '#FFCC00',
    'Green': '#30D158',
    'Black': '#1C1C1E',
    'Purple': '#AF52DE',
    'Red': '#FF3B30',
    
    // iPhone 14 Pro colors
    'Deep Purple': '#4A154B',
    'Gold': '#FFD700',
    'Silver': '#C0C0C0',
    'Space Black': '#1C1C1E',
    
    // iPhone 14 colors
    'Midnight': '#1C1C1E',
    'Starlight': '#F2F2F7'
  };
  
  return colorMap[color] || '#8E8E93';
}

// Helper function to get gradient for special colors
function getColorGradient(color: string): string {
  const gradientMap: Record<string, string> = {
    'Natural Titanium': 'linear-gradient(135deg, #8E8E93 0%, #A8A8AC 100%)',
    'Blue Titanium': 'linear-gradient(135deg, #007AFF 0%, #0056CC 100%)',
    'White Titanium': 'linear-gradient(135deg, #F2F2F7 0%, #E5E5EA 100%)',
    'Black Titanium': 'linear-gradient(135deg, #1C1C1E 0%, #2C2C2E 100%)',
    'Deep Purple': 'linear-gradient(135deg, #4A154B 0%, #6A1B6A 100%)',
    'Gold': 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
    'Silver': 'linear-gradient(135deg, #C0C0C0 0%, #A8A8AC 100%)',
    'Space Black': 'linear-gradient(135deg, #1C1C1E 0%, #2C2C2E 100%)',
    'Midnight': 'linear-gradient(135deg, #1C1C1E 0%, #2C2C2E 100%)',
    'Starlight': 'linear-gradient(135deg, #F2F2F7 0%, #E5E5EA 100%)'
  };
  
  return gradientMap[color] || getColorHex(color);
}
