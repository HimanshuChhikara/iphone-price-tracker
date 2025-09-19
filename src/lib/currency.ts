// Currency conversion utilities and exchange rates
// Note: In a real application, you would fetch these from a live API like exchangerate-api.com

export interface CurrencyRate {
  code: string;
  name: string;
  symbol: string;
  rate: number; // Rate relative to USD
}

export const CURRENCY_RATES: Record<string, CurrencyRate> = {
  USD: { code: 'USD', name: 'US Dollar', symbol: '$', rate: 1 },
  INR: { code: 'INR', name: 'Indian Rupee', symbol: '₹', rate: 83.25 },
  EUR: { code: 'EUR', name: 'Euro', symbol: '€', rate: 0.92 },
  GBP: { code: 'GBP', name: 'British Pound', symbol: '£', rate: 0.79 },
  JPY: { code: 'JPY', name: 'Japanese Yen', symbol: '¥', rate: 150.5 },
  CAD: { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', rate: 1.35 },
  AUD: { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', rate: 1.52 },
  SGD: { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', rate: 1.35 },
  HKD: { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$', rate: 7.82 },
  AED: { code: 'AED', name: 'UAE Dirham', symbol: 'AED', rate: 3.67 },
  SAR: { code: 'SAR', name: 'Saudi Riyal', symbol: 'SAR', rate: 3.75 },
  KRW: { code: 'KRW', name: 'South Korean Won', symbol: '₩', rate: 1330 },
  THB: { code: 'THB', name: 'Thai Baht', symbol: '฿', rate: 36.5 },
  MYR: { code: 'MYR', name: 'Malaysian Ringgit', symbol: 'RM', rate: 4.75 },
  IDR: { code: 'IDR', name: 'Indonesian Rupiah', symbol: 'Rp', rate: 15650 },
  PHP: { code: 'PHP', name: 'Philippine Peso', symbol: '₱', rate: 56.8 },
  VND: { code: 'VND', name: 'Vietnamese Dong', symbol: '₫', rate: 24500 },
  BRL: { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', rate: 5.12 },
  MXN: { code: 'MXN', name: 'Mexican Peso', symbol: '$', rate: 17.8 },
  ZAR: { code: 'ZAR', name: 'South African Rand', symbol: 'R', rate: 18.9 },
  TRY: { code: 'TRY', name: 'Turkish Lira', symbol: '₺', rate: 30.2 },
  RUB: { code: 'RUB', name: 'Russian Ruble', symbol: '₽', rate: 92.5 },
  CNY: { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', rate: 7.25 },
  TWD: { code: 'TWD', name: 'Taiwan Dollar', symbol: 'NT$', rate: 31.8 },
  NZD: { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$', rate: 1.63 },
  CHF: { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', rate: 0.88 },
  NOK: { code: 'NOK', name: 'Norwegian Krone', symbol: 'kr', rate: 10.8 },
  SEK: { code: 'SEK', name: 'Swedish Krona', symbol: 'kr', rate: 10.9 },
  DKK: { code: 'DKK', name: 'Danish Krone', symbol: 'kr', rate: 6.87 },
  PLN: { code: 'PLN', name: 'Polish Zloty', symbol: 'zł', rate: 4.02 },
  CZK: { code: 'CZK', name: 'Czech Koruna', symbol: 'Kč', rate: 22.8 },
  HUF: { code: 'HUF', name: 'Hungarian Forint', symbol: 'Ft', rate: 360 },
  ILS: { code: 'ILS', name: 'Israeli Shekel', symbol: '₪', rate: 3.65 },
  EGP: { code: 'EGP', name: 'Egyptian Pound', symbol: 'E£', rate: 31.2 },
  NGN: { code: 'NGN', name: 'Nigerian Naira', symbol: '₦', rate: 780 },
  KES: { code: 'KES', name: 'Kenyan Shilling', symbol: 'KSh', rate: 160 },
  GHS: { code: 'GHS', name: 'Ghanaian Cedi', symbol: '₵', rate: 12.1 },
  MAD: { code: 'MAD', name: 'Moroccan Dirham', symbol: 'MAD', rate: 10.1 },
  TND: { code: 'TND', name: 'Tunisian Dinar', symbol: 'DT', rate: 3.12 },
  DZD: { code: 'DZD', name: 'Algerian Dinar', symbol: 'DA', rate: 134 },
  LYD: { code: 'LYD', name: 'Libyan Dinar', symbol: 'LD', rate: 4.85 },
  ETB: { code: 'ETB', name: 'Ethiopian Birr', symbol: 'Br', rate: 55.8 },
  UGX: { code: 'UGX', name: 'Ugandan Shilling', symbol: 'USh', rate: 3700 },
  TZS: { code: 'TZS', name: 'Tanzanian Shilling', symbol: 'TSh', rate: 2500 },
  RWF: { code: 'RWF', name: 'Rwandan Franc', symbol: 'RF', rate: 1200 },
  BWP: { code: 'BWP', name: 'Botswana Pula', symbol: 'P', rate: 13.6 },
  ZMW: { code: 'ZMW', name: 'Zambian Kwacha', symbol: 'ZK', rate: 18.9 },
  MWK: { code: 'MWK', name: 'Malawian Kwacha', symbol: 'MK', rate: 1700 },
  SZL: { code: 'SZL', name: 'Swazi Lilangeni', symbol: 'L', rate: 18.9 },
  LSL: { code: 'LSL', name: 'Lesotho Loti', symbol: 'L', rate: 18.9 },
  NAD: { code: 'NAD', name: 'Namibian Dollar', symbol: 'N$', rate: 18.9 },
  BDT: { code: 'BDT', name: 'Bangladeshi Taka', symbol: '৳', rate: 110 },
  LKR: { code: 'LKR', name: 'Sri Lankan Rupee', symbol: 'Rs', rate: 325 },
  NPR: { code: 'NPR', name: 'Nepalese Rupee', symbol: 'Rs', rate: 133 },
  PKR: { code: 'PKR', name: 'Pakistani Rupee', symbol: 'Rs', rate: 280 },
  AFN: { code: 'AFN', name: 'Afghan Afghani', symbol: '؋', rate: 71.5 },
  IRR: { code: 'IRR', name: 'Iranian Rial', symbol: '﷼', rate: 42000 },
  IQD: { code: 'IQD', name: 'Iraqi Dinar', symbol: 'ع.د', rate: 1310 },
  JOD: { code: 'JOD', name: 'Jordanian Dinar', symbol: 'د.ا', rate: 0.71 },
  LBP: { code: 'LBP', name: 'Lebanese Pound', symbol: 'ل.ل', rate: 89500 },
  SYP: { code: 'SYP', name: 'Syrian Pound', symbol: '£', rate: 13000 },
  YER: { code: 'YER', name: 'Yemeni Rial', symbol: '﷼', rate: 250 },
  OMR: { code: 'OMR', name: 'Omani Rial', symbol: 'ر.ع.', rate: 0.38 },
  QAR: { code: 'QAR', name: 'Qatari Riyal', symbol: 'ر.ق', rate: 3.64 },
  KWD: { code: 'KWD', name: 'Kuwaiti Dinar', symbol: 'د.ك', rate: 0.31 },
  BHD: { code: 'BHD', name: 'Bahraini Dinar', symbol: 'د.ب', rate: 0.38 },
  ISK: { code: 'ISK', name: 'Icelandic Krona', symbol: 'kr', rate: 138 },
  RON: { code: 'RON', name: 'Romanian Leu', symbol: 'lei', rate: 4.58 },
  BGN: { code: 'BGN', name: 'Bulgarian Lev', symbol: 'лв', rate: 1.80 },
  HRK: { code: 'HRK', name: 'Croatian Kuna', symbol: 'kn', rate: 6.87 },
  RSD: { code: 'RSD', name: 'Serbian Dinar', symbol: 'дин', rate: 108 },
  MKD: { code: 'MKD', name: 'Macedonian Denar', symbol: 'ден', rate: 56.8 },
  ALL: { code: 'ALL', name: 'Albanian Lek', symbol: 'L', rate: 93.5 },
  BAM: { code: 'BAM', name: 'Bosnia-Herzegovina Mark', symbol: 'KM', rate: 1.80 },
  MDL: { code: 'MDL', name: 'Moldovan Leu', symbol: 'L', rate: 18.0 },
  UAH: { code: 'UAH', name: 'Ukrainian Hryvnia', symbol: '₴', rate: 36.6 },
  BYN: { code: 'BYN', name: 'Belarusian Ruble', symbol: 'Br', rate: 3.28 },
  GEL: { code: 'GEL', name: 'Georgian Lari', symbol: '₾', rate: 2.65 },
  AMD: { code: 'AMD', name: 'Armenian Dram', symbol: '֏', rate: 405 },
  AZN: { code: 'AZN', name: 'Azerbaijani Manat', symbol: '₼', rate: 1.70 },
  KZT: { code: 'KZT', name: 'Kazakhstani Tenge', symbol: '₸', rate: 450 },
  UZS: { code: 'UZS', name: 'Uzbekistani Som', symbol: 'лв', rate: 12350 },
  KGS: { code: 'KGS', name: 'Kyrgyzstani Som', symbol: 'лв', rate: 89.5 },
  TJS: { code: 'TJS', name: 'Tajikistani Somoni', symbol: 'SM', rate: 10.9 },
  TMT: { code: 'TMT', name: 'Turkmenistani Manat', symbol: 'T', rate: 3.50 },
  MNT: { code: 'MNT', name: 'Mongolian Tugrik', symbol: '₮', rate: 3400 },
  KHR: { code: 'KHR', name: 'Cambodian Riel', symbol: '៛', rate: 4100 },
  LAK: { code: 'LAK', name: 'Lao Kip', symbol: '₭', rate: 20500 },
  MMK: { code: 'MMK', name: 'Myanmar Kyat', symbol: 'K', rate: 2100 },
  BND: { code: 'BND', name: 'Brunei Dollar', symbol: 'B$', rate: 1.35 },
  FJD: { code: 'FJD', name: 'Fijian Dollar', symbol: 'FJ$', rate: 2.25 },
  PGK: { code: 'PGK', name: 'Papua New Guinea Kina', symbol: 'K', rate: 3.75 },
  SBD: { code: 'SBD', name: 'Solomon Islands Dollar', symbol: 'SI$', rate: 8.45 },
  VUV: { code: 'VUV', name: 'Vanuatu Vatu', symbol: 'Vt', rate: 119 },
  WST: { code: 'WST', name: 'Samoan Tala', symbol: 'WS$', rate: 2.70 },
  TOP: { code: 'TOP', name: 'Tongan Paʻanga', symbol: 'T$', rate: 2.35 },
  XPF: { code: 'XPF', name: 'CFP Franc', symbol: '₣', rate: 110 },
  ARS: { code: 'ARS', name: 'Argentine Peso', symbol: '$', rate: 850 },
  CLP: { code: 'CLP', name: 'Chilean Peso', symbol: '$', rate: 920 },
  COP: { code: 'COP', name: 'Colombian Peso', symbol: '$', rate: 4150 },
  PEN: { code: 'PEN', name: 'Peruvian Sol', symbol: 'S/', rate: 3.75 },
  UYU: { code: 'UYU', name: 'Uruguayan Peso', symbol: '$U', rate: 39.8 },
  PYG: { code: 'PYG', name: 'Paraguayan Guarani', symbol: '₲', rate: 7300 },
  BOB: { code: 'BOB', name: 'Bolivian Boliviano', symbol: 'Bs', rate: 6.91 },
  VES: { code: 'VES', name: 'Venezuelan Bolívar', symbol: 'Bs.S', rate: 36.2 },
  GYD: { code: 'GYD', name: 'Guyanese Dollar', symbol: 'G$', rate: 209 },
  SRD: { code: 'SRD', name: 'Surinamese Dollar', symbol: 'SRD', rate: 37.8 },
  TTD: { code: 'TTD', name: 'Trinidad and Tobago Dollar', symbol: 'TT$', rate: 6.78 },
  BBD: { code: 'BBD', name: 'Barbadian Dollar', symbol: 'Bds$', rate: 2.02 },
  JMD: { code: 'JMD', name: 'Jamaican Dollar', symbol: 'J$', rate: 155 },
  BZD: { code: 'BZD', name: 'Belize Dollar', symbol: 'BZ$', rate: 2.02 },
  GTQ: { code: 'GTQ', name: 'Guatemalan Quetzal', symbol: 'Q', rate: 7.82 },
  HNL: { code: 'HNL', name: 'Honduran Lempira', symbol: 'L', rate: 24.7 },
  NIO: { code: 'NIO', name: 'Nicaraguan Córdoba', symbol: 'C$', rate: 36.8 },
  CRC: { code: 'CRC', name: 'Costa Rican Colón', symbol: '₡', rate: 520 },
  PAB: { code: 'PAB', name: 'Panamanian Balboa', symbol: 'B/.', rate: 1.00 },
  DOP: { code: 'DOP', name: 'Dominican Peso', symbol: 'RD$', rate: 56.8 },
  HTG: { code: 'HTG', name: 'Haitian Gourde', symbol: 'G', rate: 132 },
  CUP: { code: 'CUP', name: 'Cuban Peso', symbol: '$', rate: 24.0 },
  AWG: { code: 'AWG', name: 'Aruban Florin', symbol: 'ƒ', rate: 1.80 },
  ANG: { code: 'ANG', name: 'Netherlands Antillean Guilder', symbol: 'ƒ', rate: 1.80 },
  XCD: { code: 'XCD', name: 'East Caribbean Dollar', symbol: '$', rate: 2.70 },
  KYD: { code: 'KYD', name: 'Cayman Islands Dollar', symbol: '$', rate: 0.83 },
  BSD: { code: 'BSD', name: 'Bahamian Dollar', symbol: '$', rate: 1.00 },
  BMD: { code: 'BMD', name: 'Bermudian Dollar', symbol: '$', rate: 1.00 }
};

export function convertCurrency(amount: number, fromCurrency: string, toCurrency: string): number {
  const fromRate = CURRENCY_RATES[fromCurrency]?.rate || 1;
  const toRate = CURRENCY_RATES[toCurrency]?.rate || 1;
  
  // Convert to USD first, then to target currency
  const usdAmount = amount / fromRate;
  return usdAmount * toRate;
}

export function formatCurrency(amount: number, currency: string): string {
  const currencyInfo = CURRENCY_RATES[currency];
  if (!currencyInfo) return `${amount.toFixed(2)}`;
  
  const symbol = currencyInfo.symbol;
  const formattedAmount = amount.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: currency === 'JPY' || currency === 'KRW' ? 0 : 2
  });
  
  return `${symbol}${formattedAmount}`;
}

export function getCurrencyInfo(currency: string): CurrencyRate | undefined {
  return CURRENCY_RATES[currency];
}

export function getAllCurrencies(): CurrencyRate[] {
  return Object.values(CURRENCY_RATES);
}
