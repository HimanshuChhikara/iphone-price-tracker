import { convertCurrency, formatCurrency } from './currency';

export interface iPhoneModel {
  id: string;
  name: string;
  storage: string;
  basePriceUSD: number;
  basePriceINR: number;
  isNew: boolean;
  colors: string[];
  defaultColor: string;
  releaseDate: string;
}

export interface PriceData {
  country: string;
  countryCode: string;
  flag: string;
  currency: string;
  price: number;
  usdPrice: number;
  inrPrice: number;
  savings: number;
  availability: 'in-stock' | 'limited' | 'out-of-stock';
  retailer: string;
  region: string;
}

export const iPhoneModels: iPhoneModel[] = [
  // iPhone 17 Series (Latest)
  {
    id: 'iphone-17-pro-max',
    name: 'iPhone 17 Pro Max',
    storage: '256GB',
    basePriceUSD: 1299,
    basePriceINR: 108144,
    isNew: true,
    colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium'],
    defaultColor: 'Natural Titanium',
    releaseDate: '2024-09-20'
  },
  {
    id: 'iphone-17-pro',
    name: 'iPhone 17 Pro',
    storage: '128GB',
    basePriceUSD: 1099,
    basePriceINR: 91493,
    isNew: true,
    colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium'],
    defaultColor: 'Blue Titanium',
    releaseDate: '2024-09-20'
  },
  {
    id: 'iphone-17-plus',
    name: 'iPhone 17 Plus',
    storage: '128GB',
    basePriceUSD: 999,
    basePriceINR: 83168,
    isNew: true,
    colors: ['Blue', 'Pink', 'Yellow', 'Green', 'Black'],
    defaultColor: 'Blue',
    releaseDate: '2024-09-20'
  },
  {
    id: 'iphone-17',
    name: 'iPhone 17',
    storage: '128GB',
    basePriceUSD: 899,
    basePriceINR: 74842,
    isNew: true,
    colors: ['Blue', 'Pink', 'Yellow', 'Green', 'Black'],
    defaultColor: 'Pink',
    releaseDate: '2024-09-20'
  },
  
  // iPhone 16 Series
  {
    id: 'iphone-16-pro-max',
    name: 'iPhone 16 Pro Max',
    storage: '256GB',
    basePriceUSD: 1249,
    basePriceINR: 103979,
    isNew: true,
    colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium'],
    defaultColor: 'Natural Titanium',
    releaseDate: '2024-09-20'
  },
  {
    id: 'iphone-16-pro',
    name: 'iPhone 16 Pro',
    storage: '128GB',
    basePriceUSD: 1049,
    basePriceINR: 87328,
    isNew: true,
    colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium'],
    defaultColor: 'Blue Titanium',
    releaseDate: '2024-09-20'
  },
  {
    id: 'iphone-16-plus',
    name: 'iPhone 16 Plus',
    storage: '128GB',
    basePriceUSD: 949,
    basePriceINR: 79003,
    isNew: true,
    colors: ['Blue', 'Pink', 'Yellow', 'Green', 'Black'],
    defaultColor: 'Blue',
    releaseDate: '2024-09-20'
  },
  {
    id: 'iphone-16',
    name: 'iPhone 16',
    storage: '128GB',
    basePriceUSD: 849,
    basePriceINR: 70678,
    isNew: true,
    colors: ['Blue', 'Pink', 'Yellow', 'Green', 'Black'],
    defaultColor: 'Pink',
    releaseDate: '2024-09-20'
  },
  
  // iPhone 15 Series
  {
    id: 'iphone-15-pro-max',
    name: 'iPhone 15 Pro Max',
    storage: '256GB',
    basePriceUSD: 1199,
    basePriceINR: 99817,
    isNew: false,
    colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium'],
    defaultColor: 'Natural Titanium',
    releaseDate: '2023-09-22'
  },
  {
    id: 'iphone-15-pro',
    name: 'iPhone 15 Pro',
    storage: '128GB',
    basePriceUSD: 999,
    basePriceINR: 83168,
    isNew: false,
    colors: ['Natural Titanium', 'Blue Titanium', 'White Titanium', 'Black Titanium'],
    defaultColor: 'Blue Titanium',
    releaseDate: '2023-09-22'
  },
  {
    id: 'iphone-15-plus',
    name: 'iPhone 15 Plus',
    storage: '128GB',
    basePriceUSD: 899,
    basePriceINR: 74842,
    isNew: false,
    colors: ['Blue', 'Pink', 'Yellow', 'Green', 'Black'],
    defaultColor: 'Blue',
    releaseDate: '2023-09-22'
  },
  {
    id: 'iphone-15',
    name: 'iPhone 15',
    storage: '128GB',
    basePriceUSD: 799,
    basePriceINR: 66517,
    isNew: false,
    colors: ['Blue', 'Pink', 'Yellow', 'Green', 'Black'],
    defaultColor: 'Pink',
    releaseDate: '2023-09-22'
  },
  
  // iPhone 14 Series
  {
    id: 'iphone-14-pro-max',
    name: 'iPhone 14 Pro Max',
    storage: '128GB',
    basePriceUSD: 1099,
    basePriceINR: 91493,
    isNew: false,
    colors: ['Deep Purple', 'Gold', 'Silver', 'Space Black'],
    defaultColor: 'Deep Purple',
    releaseDate: '2022-09-16'
  },
  {
    id: 'iphone-14-pro',
    name: 'iPhone 14 Pro',
    storage: '128GB',
    basePriceUSD: 899,
    basePriceINR: 74842,
    isNew: false,
    colors: ['Deep Purple', 'Gold', 'Silver', 'Space Black'],
    defaultColor: 'Deep Purple',
    releaseDate: '2022-09-16'
  },
  {
    id: 'iphone-14-plus',
    name: 'iPhone 14 Plus',
    storage: '128GB',
    basePriceUSD: 799,
    basePriceINR: 66517,
    isNew: false,
    colors: ['Blue', 'Purple', 'Yellow', 'Midnight', 'Starlight', 'Red'],
    defaultColor: 'Blue',
    releaseDate: '2022-09-16'
  },
  {
    id: 'iphone-14',
    name: 'iPhone 14',
    storage: '128GB',
    basePriceUSD: 699,
    basePriceINR: 58192,
    isNew: false,
    colors: ['Blue', 'Purple', 'Yellow', 'Midnight', 'Starlight', 'Red'],
    defaultColor: 'Blue',
    releaseDate: '2022-09-16'
  }
];

// Function to generate pricing data for any iPhone model
function generatePriceDataForModel(modelId: string, basePriceUSD: number): PriceData[] {
  // Regional pricing multipliers (relative to US price)
  const regionalMultipliers = {
    // Asia Pacific
    'Hong Kong': { multiplier: 1.125, currency: 'HKD', price: basePriceUSD * 1.125 * 7.82, region: 'Asia Pacific' },
    'Singapore': { multiplier: 1.219, currency: 'SGD', price: basePriceUSD * 1.219 * 1.35, region: 'Asia Pacific' },
    'Japan': { multiplier: 1.078, currency: 'JPY', price: basePriceUSD * 1.078 * 150.5, region: 'Asia Pacific' },
    'South Korea': { multiplier: 1.165, currency: 'KRW', price: basePriceUSD * 1.165 * 1330, region: 'Asia Pacific' },
    'Taiwan': { multiplier: 1.160, currency: 'TWD', price: basePriceUSD * 1.160 * 31.8, region: 'Asia Pacific' },
    'Thailand': { multiplier: 1.175, currency: 'THB', price: basePriceUSD * 1.175 * 36.5, region: 'Asia Pacific' },
    'Malaysia': { multiplier: 1.052, currency: 'MYR', price: basePriceUSD * 1.052 * 4.75, region: 'Asia Pacific' },
    'Indonesia': { multiplier: 1.214, currency: 'IDR', price: basePriceUSD * 1.214 * 15650, region: 'Asia Pacific' },
    'Philippines': { multiplier: 1.232, currency: 'PHP', price: basePriceUSD * 1.232 * 56.8, region: 'Asia Pacific' },
    'Vietnam': { multiplier: 1.224, currency: 'VND', price: basePriceUSD * 1.224 * 24500, region: 'Asia Pacific' },
    'India': { multiplier: 1.620, currency: 'INR', price: basePriceUSD * 1.620 * 83.25, region: 'Asia Pacific' },
    'China': { multiplier: 1.103, currency: 'CNY', price: basePriceUSD * 1.103 * 7.25, region: 'Asia Pacific' },
    'Australia': { multiplier: 1.201, currency: 'AUD', price: basePriceUSD * 1.201 * 1.52, region: 'Asia Pacific' },
    'New Zealand': { multiplier: 1.226, currency: 'NZD', price: basePriceUSD * 1.226 * 1.63, region: 'Asia Pacific' },
    'Bangladesh': { multiplier: 1.000, currency: 'BDT', price: basePriceUSD * 1.000 * 110, region: 'Asia Pacific' },
    'Sri Lanka': { multiplier: 1.000, currency: 'LKR', price: basePriceUSD * 1.000 * 325, region: 'Asia Pacific' },
    'Nepal': { multiplier: 1.000, currency: 'NPR', price: basePriceUSD * 1.000 * 133, region: 'Asia Pacific' },
    'Pakistan': { multiplier: 1.000, currency: 'PKR', price: basePriceUSD * 1.000 * 280, region: 'Asia Pacific' },
    'Afghanistan': { multiplier: 1.000, currency: 'AFN', price: basePriceUSD * 1.000 * 71.5, region: 'Asia Pacific' },
    'Iran': { multiplier: 1.000, currency: 'IRR', price: basePriceUSD * 1.000 * 42000, region: 'Asia Pacific' },

    // North America
    'United States': { multiplier: 1.000, currency: 'USD', price: basePriceUSD, region: 'North America' },
    'Canada': { multiplier: 0.998, currency: 'CAD', price: basePriceUSD * 0.998 * 1.35, region: 'North America' },
    'Mexico': { multiplier: 1.123, currency: 'MXN', price: basePriceUSD * 1.123 * 17.8, region: 'North America' },

    // Europe
    'United Kingdom': { multiplier: 1.255, currency: 'GBP', price: basePriceUSD * 1.255 * 0.79, region: 'Europe' },
    'Germany': { multiplier: 1.279, currency: 'EUR', price: basePriceUSD * 1.279 * 0.92, region: 'Europe' },
    'France': { multiplier: 1.279, currency: 'EUR', price: basePriceUSD * 1.279 * 0.92, region: 'Europe' },
    'Italy': { multiplier: 1.279, currency: 'EUR', price: basePriceUSD * 1.279 * 0.92, region: 'Europe' },
    'Spain': { multiplier: 1.279, currency: 'EUR', price: basePriceUSD * 1.279 * 0.92, region: 'Europe' },
    'Netherlands': { multiplier: 1.279, currency: 'EUR', price: basePriceUSD * 1.279 * 0.92, region: 'Europe' },
    'Switzerland': { multiplier: 1.249, currency: 'CHF', price: basePriceUSD * 1.249 * 0.88, region: 'Europe' },
    'Norway': { multiplier: 1.203, currency: 'NOK', price: basePriceUSD * 1.203 * 10.8, region: 'Europe' },
    'Sweden': { multiplier: 1.192, currency: 'SEK', price: basePriceUSD * 1.192 * 10.9, region: 'Europe' },
    'Poland': { multiplier: 1.243, currency: 'PLN', price: basePriceUSD * 1.243 * 4.02, region: 'Europe' },
    'Russia': { multiplier: 1.081, currency: 'RUB', price: basePriceUSD * 1.081 * 92.5, region: 'Europe' },
    'Turkey': { multiplier: 0.993, currency: 'TRY', price: basePriceUSD * 0.993 * 30.2, region: 'Europe' },

    // Middle East & Africa
    'UAE': { multiplier: 1.198, currency: 'AED', price: basePriceUSD * 1.198 * 3.67, region: 'Middle East & Africa' },
    'Saudi Arabia': { multiplier: 1.199, currency: 'SAR', price: basePriceUSD * 1.199 * 3.75, region: 'Middle East & Africa' },
    'Israel': { multiplier: 1.205, currency: 'ILS', price: basePriceUSD * 1.205 * 3.65, region: 'Middle East & Africa' },
    'South Africa': { multiplier: 1.216, currency: 'ZAR', price: basePriceUSD * 1.216 * 18.9, region: 'Middle East & Africa' },
    'Egypt': { multiplier: 1.602, currency: 'EGP', price: basePriceUSD * 1.602 * 31.2, region: 'Middle East & Africa' },
    'Nigeria': { multiplier: 1.217, currency: 'NGN', price: basePriceUSD * 1.217 * 780, region: 'Middle East & Africa' },
    'Kenya': { multiplier: 1.218, currency: 'KES', price: basePriceUSD * 1.218 * 160, region: 'Middle East & Africa' },
    'Morocco': { multiplier: 1.089, currency: 'MAD', price: basePriceUSD * 1.089 * 10.1, region: 'Middle East & Africa' },
    'Algeria': { multiplier: 1.007, currency: 'DZD', price: basePriceUSD * 1.007 * 134, region: 'Middle East & Africa' },
    'Tunisia': { multiplier: 0.961, currency: 'TND', price: basePriceUSD * 0.961 * 3.12, region: 'Middle East & Africa' },
    'Ghana': { multiplier: 0.991, currency: 'GHS', price: basePriceUSD * 0.991 * 12.1, region: 'Middle East & Africa' },
    'Ethiopia': { multiplier: 1.003, currency: 'ETB', price: basePriceUSD * 1.003 * 55.8, region: 'Middle East & Africa' },
    'Uganda': { multiplier: 1.000, currency: 'UGX', price: basePriceUSD * 1.000 * 3700, region: 'Middle East & Africa' },
    'Tanzania': { multiplier: 1.000, currency: 'TZS', price: basePriceUSD * 1.000 * 2500, region: 'Middle East & Africa' },
    'Rwanda': { multiplier: 1.000, currency: 'RWF', price: basePriceUSD * 1.000 * 1200, region: 'Middle East & Africa' },
    'Botswana': { multiplier: 0.992, currency: 'BWP', price: basePriceUSD * 0.992 * 13.6, region: 'Middle East & Africa' },
    'Zambia': { multiplier: 1.005, currency: 'ZMW', price: basePriceUSD * 1.005 * 18.9, region: 'Middle East & Africa' },
    'Malawi': { multiplier: 1.000, currency: 'MWK', price: basePriceUSD * 1.000 * 1700, region: 'Middle East & Africa' },
    'Swaziland': { multiplier: 1.005, currency: 'SZL', price: basePriceUSD * 1.005 * 18.9, region: 'Middle East & Africa' },
    'Lesotho': { multiplier: 1.005, currency: 'LSL', price: basePriceUSD * 1.005 * 18.9, region: 'Middle East & Africa' },
    'Namibia': { multiplier: 1.005, currency: 'NAD', price: basePriceUSD * 1.005 * 18.9, region: 'Middle East & Africa' },
    'Iraq': { multiplier: 1.000, currency: 'IQD', price: basePriceUSD * 1.000 * 1310, region: 'Middle East & Africa' },
    'Jordan': { multiplier: 1.006, currency: 'JOD', price: basePriceUSD * 1.006 * 0.71, region: 'Middle East & Africa' },
    'Lebanon': { multiplier: 1.000, currency: 'LBP', price: basePriceUSD * 1.000 * 89500, region: 'Middle East & Africa' },
    'Syria': { multiplier: 1.000, currency: 'SYP', price: basePriceUSD * 1.000 * 13000, region: 'Middle East & Africa' },
    'Yemen': { multiplier: 1.000, currency: 'YER', price: basePriceUSD * 1.000 * 250, region: 'Middle East & Africa' },
    'Oman': { multiplier: 1.010, currency: 'OMR', price: basePriceUSD * 1.010 * 0.38, region: 'Middle East & Africa' },
    'Qatar': { multiplier: 1.000, currency: 'QAR', price: basePriceUSD * 1.000 * 3.64, region: 'Middle East & Africa' },
    'Kuwait': { multiplier: 0.990, currency: 'KWD', price: basePriceUSD * 0.990 * 0.31, region: 'Middle East & Africa' },
    'Bahrain': { multiplier: 1.005, currency: 'BHD', price: basePriceUSD * 1.005 * 0.38, region: 'Middle East & Africa' },

    // South America
    'Brazil': { multiplier: 1.953, currency: 'BRL', price: basePriceUSD * 1.953 * 5.12, region: 'South America' },
    'Argentina': { multiplier: 1.000, currency: 'ARS', price: basePriceUSD * 1.000 * 850, region: 'South America' },
    'Chile': { multiplier: 1.000, currency: 'CLP', price: basePriceUSD * 1.000 * 920, region: 'South America' },
    'Colombia': { multiplier: 1.012, currency: 'COP', price: basePriceUSD * 1.012 * 4150, region: 'South America' },
    'Peru': { multiplier: 1.066, currency: 'PEN', price: basePriceUSD * 1.066 * 3.75, region: 'South America' }
  };

  return Object.entries(regionalMultipliers).map(([country, data]) => {
    const usdPrice = basePriceUSD * data.multiplier;
    const inrPrice = usdPrice * 83.25; // Convert to INR
    const savings = Math.round((basePriceUSD - usdPrice) * 100) / 100;
    
    // Determine availability based on country and model
    let availability: 'in-stock' | 'limited' | 'out-of-stock' = 'in-stock';
    if (['Afghanistan', 'Iran', 'Syria', 'Yemen'].includes(country)) {
      availability = 'out-of-stock';
    } else if (['Algeria', 'Ethiopia', 'Rwanda', 'Malawi', 'Pakistan', 'Sri Lanka', 'Lebanon'].includes(country)) {
      availability = 'limited';
    }

    return {
      country,
      countryCode: getCountryCode(country),
      flag: getCountryFlag(country),
      currency: data.currency,
      price: Math.round(data.price),
      usdPrice: Math.round(usdPrice),
      inrPrice: Math.round(inrPrice),
      savings,
      availability,
      retailer: `Apple ${country}`,
      region: data.region
    };
  });
}

// Helper function to get country codes
function getCountryCode(country: string): string {
  const countryCodes: Record<string, string> = {
    'Hong Kong': 'HK', 'Singapore': 'SG', 'Japan': 'JP', 'South Korea': 'KR', 'Taiwan': 'TW',
    'Thailand': 'TH', 'Malaysia': 'MY', 'Indonesia': 'ID', 'Philippines': 'PH', 'Vietnam': 'VN',
    'India': 'IN', 'China': 'CN', 'Australia': 'AU', 'New Zealand': 'NZ', 'Bangladesh': 'BD',
    'Sri Lanka': 'LK', 'Nepal': 'NP', 'Pakistan': 'PK', 'Afghanistan': 'AF', 'Iran': 'IR',
    'United States': 'US', 'Canada': 'CA', 'Mexico': 'MX', 'United Kingdom': 'GB', 'Germany': 'DE',
    'France': 'FR', 'Italy': 'IT', 'Spain': 'ES', 'Netherlands': 'NL', 'Switzerland': 'CH',
    'Norway': 'NO', 'Sweden': 'SE', 'Poland': 'PL', 'Russia': 'RU', 'Turkey': 'TR',
    'UAE': 'AE', 'Saudi Arabia': 'SA', 'Israel': 'IL', 'South Africa': 'ZA', 'Egypt': 'EG',
    'Nigeria': 'NG', 'Kenya': 'KE', 'Morocco': 'MA', 'Algeria': 'DZ', 'Tunisia': 'TN',
    'Ghana': 'GH', 'Ethiopia': 'ET', 'Uganda': 'UG', 'Tanzania': 'TZ', 'Rwanda': 'RW',
    'Botswana': 'BW', 'Zambia': 'ZM', 'Malawi': 'MW', 'Swaziland': 'SZ', 'Lesotho': 'LS',
    'Namibia': 'NA', 'Iraq': 'IQ', 'Jordan': 'JO', 'Lebanon': 'LB', 'Syria': 'SY',
    'Yemen': 'YE', 'Oman': 'OM', 'Qatar': 'QA', 'Kuwait': 'KW', 'Bahrain': 'BH',
    'Brazil': 'BR', 'Argentina': 'AR', 'Chile': 'CL', 'Colombia': 'CO', 'Peru': 'PE'
  };
  return countryCodes[country] || 'XX';
}

// Helper function to get country flags
function getCountryFlag(country: string): string {
  const countryFlags: Record<string, string> = {
    'Hong Kong': '🇭🇰', 'Singapore': '🇸🇬', 'Japan': '🇯🇵', 'South Korea': '🇰🇷', 'Taiwan': '🇹🇼',
    'Thailand': '🇹🇭', 'Malaysia': '🇲🇾', 'Indonesia': '🇮🇩', 'Philippines': '🇵🇭', 'Vietnam': '🇻🇳',
    'India': '🇮🇳', 'China': '🇨🇳', 'Australia': '🇦🇺', 'New Zealand': '🇳🇿', 'Bangladesh': '🇧🇩',
    'Sri Lanka': '🇱🇰', 'Nepal': '🇳🇵', 'Pakistan': '🇵🇰', 'Afghanistan': '🇦🇫', 'Iran': '🇮🇷',
    'United States': '🇺🇸', 'Canada': '🇨🇦', 'Mexico': '🇲🇽', 'United Kingdom': '🇬🇧', 'Germany': '🇩🇪',
    'France': '🇫🇷', 'Italy': '🇮🇹', 'Spain': '🇪🇸', 'Netherlands': '🇳🇱', 'Switzerland': '🇨🇭',
    'Norway': '🇳🇴', 'Sweden': '🇸🇪', 'Poland': '🇵🇱', 'Russia': '🇷🇺', 'Turkey': '🇹🇷',
    'UAE': '🇦🇪', 'Saudi Arabia': '🇸🇦', 'Israel': '🇮🇱', 'South Africa': '🇿🇦', 'Egypt': '🇪🇬',
    'Nigeria': '🇳🇬', 'Kenya': '🇰🇪', 'Morocco': '🇲🇦', 'Algeria': '🇩🇿', 'Tunisia': '🇹🇳',
    'Ghana': '🇬🇭', 'Ethiopia': '🇪🇹', 'Uganda': '🇺🇬', 'Tanzania': '🇹🇿', 'Rwanda': '🇷🇼',
    'Botswana': '🇧🇼', 'Zambia': '🇿🇲', 'Malawi': '🇲🇼', 'Swaziland': '🇸🇿', 'Lesotho': '🇱🇸',
    'Namibia': '🇳🇦', 'Iraq': '🇮🇶', 'Jordan': '🇯🇴', 'Lebanon': '🇱🇧', 'Syria': '🇸🇾',
    'Yemen': '🇾🇪', 'Oman': '🇴🇲', 'Qatar': '🇶🇦', 'Kuwait': '🇰🇼', 'Bahrain': '🇧🇭',
    'Brazil': '🇧🇷', 'Argentina': '🇦🇷', 'Chile': '🇨🇱', 'Colombia': '🇨🇴', 'Peru': '🇵🇪'
  };
  return countryFlags[country] || '🏳️';
}

// Global iPhone pricing data with regional variations
export const globalIPhonePrices: Record<string, PriceData[]> = {
  // iPhone 17 Series
  'iphone-17-pro-max': generatePriceDataForModel('iphone-17-pro-max', 1299),
  'iphone-17-pro': generatePriceDataForModel('iphone-17-pro', 1099),
  'iphone-17-plus': generatePriceDataForModel('iphone-17-plus', 999),
  'iphone-17': generatePriceDataForModel('iphone-17', 899),
  
  // iPhone 16 Series
  'iphone-16-pro-max': generatePriceDataForModel('iphone-16-pro-max', 1249),
  'iphone-16-pro': generatePriceDataForModel('iphone-16-pro', 1049),
  'iphone-16-plus': generatePriceDataForModel('iphone-16-plus', 949),
  'iphone-16': generatePriceDataForModel('iphone-16', 849),
  
  // iPhone 15 Series
  'iphone-15-pro-max': generatePriceDataForModel('iphone-15-pro-max', 1199),
  'iphone-15-pro': generatePriceDataForModel('iphone-15-pro', 999),
  'iphone-15-plus': generatePriceDataForModel('iphone-15-plus', 899),
  'iphone-15': generatePriceDataForModel('iphone-15', 799),
  
  // iPhone 14 Series
  'iphone-14-pro-max': generatePriceDataForModel('iphone-14-pro-max', 1099),
  'iphone-14-pro': generatePriceDataForModel('iphone-14-pro', 899),
  'iphone-14-plus': generatePriceDataForModel('iphone-14-plus', 799),
  'iphone-14': generatePriceDataForModel('iphone-14', 699)
};

export function getPriceDataForModel(modelId: string): PriceData[] {
  return globalIPhonePrices[modelId] || [];
}

export function getRegions(): string[] {
  const regions = new Set<string>();
  Object.values(globalIPhonePrices).forEach(prices => {
    prices.forEach(price => regions.add(price.region));
  });
  return Array.from(regions).sort();
}

export function getCountriesByRegion(region: string): PriceData[] {
  const allPrices: PriceData[] = [];
  Object.values(globalIPhonePrices).forEach(prices => {
    allPrices.push(...prices.filter(price => price.region === region));
  });
  return allPrices;
}

export function getModelById(modelId: string): iPhoneModel | undefined {
  return iPhoneModels.find(model => model.id === modelId);
}

export function getModelDisplayName(modelId: string): string {
  const model = getModelById(modelId);
  if (!model) return modelId;
  
  return model.name;
}