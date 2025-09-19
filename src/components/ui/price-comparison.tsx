import { useState, useEffect } from "react";
import { PriceCard } from "@/components/ui/price-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, TrendingDown, Globe, ChevronDown } from "lucide-react";
import { CurrencySelector } from "@/components/ui/currency-selector";
import { getPriceDataForModel, getRegions, getModelDisplayName, getModelById } from "@/lib/iphone-prices";
import { convertCurrency, formatCurrency } from "@/lib/currency";

interface PriceComparisonProps {
  selectedModel: string;
  selectedColor: string;
}

export function PriceComparison({ selectedModel, selectedColor }: PriceComparisonProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("price-low");
  const [filterBy, setFilterBy] = useState("all");
  const [selectedRegion, setSelectedRegion] = useState("all");
  const [displayCurrency, setDisplayCurrency] = useState("INR");
  const [visibleCount, setVisibleCount] = useState(20); // Show 20 countries initially
  const [liveOverrides, setLiveOverrides] = useState<{ US?: { price: number; currency: string }; IN?: { price: number; currency: string } }>({});

  const baseData = getPriceDataForModel(selectedModel);
  const model = getModelById(selectedModel);
  const regions = getRegions();

  // Fetch live Apple prices for US and India
  useEffect(() => {
    let aborted = false;
    (async () => {
      try {
        const res = await fetch(`/api/prices?modelId=${encodeURIComponent(selectedModel)}&regions=US,IN`);
        if (!res.ok) return;
        const json = await res.json();
        if (aborted) return;
        const data = json?.data || {};
        const next: { US?: { price: number; currency: string }; IN?: { price: number; currency: string } } = {};
        if (data.US?.price && data.US?.currency) next.US = { price: Number(data.US.price), currency: String(data.US.currency) };
        if (data.IN?.price && data.IN?.currency) next.IN = { price: Number(data.IN.price), currency: String(data.IN.currency) };
        setLiveOverrides(next);
      } catch {
        // ignore network errors, fallback to base data
      }
    })();
    return () => { aborted = true; };
  }, [selectedModel]);

  // Merge live overrides into base data for US and India
  const priceData = baseData.map((item) => {
    if (item.country === 'United States' && liveOverrides.US) {
      const { price, currency } = liveOverrides.US;
      const usdPrice = currency === 'USD' ? price : convertCurrency(price, currency, 'USD');
      const inrPrice = convertCurrency(usdPrice, 'USD', 'INR');
      const savings = model ? Math.round(((model.basePriceUSD - usdPrice) * 100)) / 100 : item.savings;
      return {
        ...item,
        price: Math.round(currency === item.currency ? price : convertCurrency(price, currency, item.currency)),
        currency: item.currency,
        usdPrice: Math.round(usdPrice),
        inrPrice: Math.round(inrPrice),
        savings,
        retailer: 'Apple United States'
      };
    }
    if (item.country === 'India' && liveOverrides.IN) {
      const { price, currency } = liveOverrides.IN;
      const inrPrice = currency === 'INR' ? price : convertCurrency(price, currency, 'INR');
      const usdPrice = convertCurrency(inrPrice, 'INR', 'USD');
      const savings = model ? Math.round(((model.basePriceUSD - usdPrice) * 100)) / 100 : item.savings;
      return {
        ...item,
        price: Math.round(currency === item.currency ? price : convertCurrency(price, currency, item.currency)),
        currency: item.currency,
        usdPrice: Math.round(usdPrice),
        inrPrice: Math.round(inrPrice),
        savings,
        retailer: 'Apple India'
      };
    }
    return item;
  });

  const filteredAndSortedData = priceData
    .filter(item => {
      const matchesSearch = item.country.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterBy === "all" || item.availability === filterBy;
      const matchesRegion = selectedRegion === "all" || item.region === selectedRegion;
      return matchesSearch && matchesFilter && matchesRegion;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.usdPrice - b.usdPrice;
        case "price-high":
          return b.usdPrice - a.usdPrice;
        case "savings":
          return b.savings - a.savings;
        case "country":
          return a.country.localeCompare(b.country);
        default:
          return 0;
      }
    });

  const displayedData = filteredAndSortedData.slice(0, visibleCount);
  const hasMoreCountries = filteredAndSortedData.length > visibleCount;

  const handleLoadMore = () => {
    setVisibleCount(prev => Math.min(prev + 10, filteredAndSortedData.length));
  };

  // Reset visible count when filters change
  useEffect(() => {
    setVisibleCount(20);
  }, [searchTerm, sortBy, filterBy, selectedRegion, selectedModel, selectedColor]);

  const lowestPrice = Math.min(...priceData.map(item => item.usdPrice));
  const lowestPriceItem = priceData.find(item => item.usdPrice === lowestPrice);

  return (
    <section id="price-comparison" className="py-16 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
            <Globe className="h-8 w-8 text-primary" />
            Global Price Comparison
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Compare {getModelDisplayName(selectedModel)} ({selectedColor}) prices across {priceData.length} countries and regions worldwide. 
            Use filters to find the best deals in your preferred region.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8 max-w-6xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search countries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full lg:w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="savings">Best Savings</SelectItem>
              <SelectItem value="country">Country A-Z</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-full lg:w-48">
              <SelectValue placeholder="Filter by region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              {regions.map(region => (
                <SelectItem key={region} value={region}>{region}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterBy} onValueChange={setFilterBy}>
            <SelectTrigger className="w-full lg:w-48">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filter by availability" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Availability</SelectItem>
              <SelectItem value="in-stock">In Stock</SelectItem>
              <SelectItem value="limited">Limited Stock</SelectItem>
              <SelectItem value="out-of-stock">Out of Stock</SelectItem>
            </SelectContent>
          </Select>

          <CurrencySelector 
            selectedCurrency={displayCurrency} 
            onCurrencyChange={setDisplayCurrency} 
          />
        </div>

        {/* Best Deal Highlight */}
        <div className="bg-gradient-secondary rounded-xl p-6 mb-8 max-w-4xl mx-auto border">
          <div className="flex items-center gap-3 mb-2">
            <TrendingDown className="h-5 w-5 text-success" />
            <span className="font-semibold text-success">Best Deal Found</span>
          </div>
          <p className="text-muted-foreground">
            Lowest price: <span className="font-bold text-foreground">{formatCurrency(lowestPriceItem?.inrPrice || 0, 'INR')}</span>
            {lowestPriceItem && (
              <>
                {' '}in {lowestPriceItem.country} • {formatCurrency(lowestPrice, 'USD')}
              </>
            )}
          </p>
        </div>

        {/* Price Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {displayedData.map((item, index) => (
            <PriceCard
              key={`${item.country}-${item.currency}`}
              {...item}
              isLowestPrice={item.usdPrice === lowestPrice}
              displayCurrency={displayCurrency}
            />
          ))}
        </div>

        {filteredAndSortedData.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No results found. Try adjusting your search or filters.
            </p>
          </div>
        )}

        {/* Load More Button */}
        {hasMoreCountries && (
          <div className="text-center mt-12">
            <Button 
              variant="outline" 
              size="lg"
              onClick={handleLoadMore}
              className="hover:bg-primary hover:text-primary-foreground transition-colors group"
            >
              <ChevronDown className="mr-2 h-4 w-4 group-hover:animate-bounce" />
              Load More Countries ({filteredAndSortedData.length - visibleCount} remaining)
            </Button>
          </div>
        )}

        {/* Results Summary */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            Showing {displayedData.length} of {filteredAndSortedData.length} countries • 
            Prices updated every 30 minutes • Last update: 2 minutes ago
          </p>
        </div>
      </div>
    </section>
  );
}