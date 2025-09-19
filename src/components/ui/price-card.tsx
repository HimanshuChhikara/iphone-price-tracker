import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, TrendingDown, TrendingUp } from "lucide-react";
import { formatCurrency, convertCurrency } from "@/lib/currency";

interface PriceCardProps {
  country: string;
  flag: string;
  price: number;
  currency: string;
  usdPrice: number;
  inrPrice: number;
  savings?: number;
  availability: 'in-stock' | 'limited' | 'out-of-stock';
  retailer: string;
  isLowestPrice?: boolean;
  displayCurrency?: string;
}

export function PriceCard({ 
  country, 
  flag, 
  price, 
  currency, 
  usdPrice, 
  inrPrice,
  savings, 
  availability, 
  retailer,
  isLowestPrice = false,
  displayCurrency = 'USD'
}: PriceCardProps) {
  const getAvailabilityBadge = () => {
    switch (availability) {
      case 'in-stock':
        return <Badge variant="secondary" className="bg-success text-success-foreground">In Stock</Badge>;
      case 'limited':
        return <Badge variant="outline" className="border-yellow-500 text-yellow-600">Limited</Badge>;
      case 'out-of-stock':
        return <Badge variant="destructive">Out of Stock</Badge>;
    }
  };

  return (
    <Card className={`p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
      isLowestPrice ? 'ring-2 ring-primary shadow-glow bg-gradient-secondary' : 'hover:bg-card-hover'
    }`}>
      {isLowestPrice && (
        <div className="mb-4">
          <Badge className="bg-primary text-primary-foreground font-semibold">
            🏆 Best Price
          </Badge>
        </div>
      )}
      
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{flag}</span>
          <div>
            <h3 className="font-semibold text-lg">{country}</h3>
            <p className="text-muted-foreground text-sm">{retailer}</p>
          </div>
        </div>
        {getAvailabilityBadge()}
      </div>
      
      <div className="space-y-3">
                <div>
                  <div className="text-2xl font-bold text-foreground">
                    {formatCurrency(price, currency)}
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div>≈ {formatCurrency(inrPrice, 'INR')}</div>
                    <div>≈ {formatCurrency(usdPrice, 'USD')}</div>
                  </div>
                </div>
        
        {savings && (
          <div className="flex items-center gap-2">
            {savings > 0 ? (
              <>
                <TrendingDown className="h-4 w-4 text-success" />
                <span className="text-success font-medium">
                  Save ${savings}
                </span>
              </>
            ) : (
              <>
                <TrendingUp className="h-4 w-4 text-destructive" />
                <span className="text-destructive font-medium">
                  +${Math.abs(savings)}
                </span>
              </>
            )}
          </div>
        )}
      </div>
      
      <Button 
        className="w-full mt-4" 
        variant={isLowestPrice ? "default" : "outline"}
        disabled={availability === 'out-of-stock'}
      >
        {availability === 'out-of-stock' ? 'Notify When Available' : 'View Deal'}
        <ExternalLink className="ml-2 h-4 w-4" />
      </Button>
    </Card>
  );
}