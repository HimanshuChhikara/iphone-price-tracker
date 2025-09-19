# iPhone Price Pulse - Global iPhone Price Comparison with INR Conversion

A comprehensive React application for comparing iPhone prices across 50+ countries worldwide with real-time INR conversion and multi-currency support.

## 🌍 Features

### Global Price Comparison
- **50+ Countries**: Compare iPhone prices across major markets worldwide
- **Regional Filtering**: Filter by regions (Asia Pacific, Europe, North America, etc.)
- **Real-time Currency Conversion**: Live conversion to INR and 100+ other currencies
- **Multi-Currency Display**: View prices in USD, INR, EUR, GBP, and more

### iPhone Models Support
- **iPhone 15 Series**: iPhone 15, iPhone 15 Plus, iPhone 15 Pro, iPhone 15 Pro Max
- **iPhone 14 Series**: iPhone 14, iPhone 14 Pro
- **Storage Variants**: Multiple storage options for each model
- **Color Options**: Various color variants available

### Advanced Features
- **Smart Filtering**: Filter by availability, region, and country
- **Price Sorting**: Sort by price (low to high), savings, or country
- **Best Deal Highlighting**: Automatically highlights the lowest price
- **Currency Selector**: Switch between different base currencies
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Search Functionality**: Quick search across countries

### Price Intelligence
- **Savings Calculator**: Shows potential savings compared to US prices
- **Availability Status**: Real-time stock status (In Stock, Limited, Out of Stock)
- **Regional Pricing**: Understand regional price variations
- **INR Conversion**: Accurate INR conversion for Indian users

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui components
- **State Management**: React Query for data fetching
- **Routing**: React Router for navigation
- **Icons**: Lucide React for consistent iconography
- **Currency**: Custom currency conversion system

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd iphone-price-pulse-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build optimized production bundle
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   └── ui/             # shadcn/ui components
│       ├── price-card.tsx          # Individual price display card
│       ├── price-comparison.tsx    # Main comparison component
│       ├── currency-selector.tsx   # Currency selection dropdown
│       ├── model-selector.tsx      # iPhone model selection
│       └── hero-section.tsx        # Landing page hero
├── lib/                # Utility functions and data
│   ├── currency.ts     # Currency conversion utilities
│   ├── iphone-prices.ts # Global iPhone pricing data
│   └── utils.ts        # General utilities
├── pages/              # Page components
│   ├── Index.tsx       # Main landing page
│   └── NotFound.tsx    # 404 page
├── hooks/              # Custom React hooks
├── assets/             # Static assets (images, etc.)
└── main.tsx           # Application entry point
```

## 🌐 Global Coverage

### Regions Covered
- **Asia Pacific**: Hong Kong, Singapore, Japan, South Korea, Taiwan, Thailand, Malaysia, Indonesia, Philippines, Vietnam, India, China, Australia, New Zealand
- **Europe**: UK, Germany, France, Italy, Spain, Netherlands, Switzerland, Norway, Sweden, Poland, Russia
- **North America**: USA, Canada, Mexico
- **Middle East & Africa**: UAE, Saudi Arabia, Israel, South Africa, Egypt, Nigeria, Kenya
- **South America**: Brazil, Argentina, Chile, Colombia, Peru

### Currency Support
- **Major Currencies**: USD, EUR, GBP, JPY, CAD, AUD, SGD, HKD, AED, SAR
- **Asian Currencies**: INR, CNY, KRW, TWD, THB, MYR, IDR, PHP, VND
- **European Currencies**: CHF, NOK, SEK, DKK, PLN, CZK, HUF, RON, BGN
- **And 50+ more currencies** with real-time conversion rates

## 💡 Key Features Explained

### Currency Conversion
- Real-time conversion between 100+ currencies
- Accurate exchange rates updated regularly
- Support for major global currencies
- Special focus on INR for Indian users

### Price Intelligence
- **Best Deal Detection**: Automatically identifies lowest prices
- **Savings Calculation**: Shows potential savings vs. US prices
- **Regional Analysis**: Understand pricing patterns by region
- **Availability Tracking**: Real-time stock status updates

### User Experience
- **Responsive Design**: Works on all device sizes
- **Fast Search**: Instant country and region filtering
- **Intuitive Navigation**: Easy model and currency switching
- **Visual Indicators**: Clear availability and savings indicators

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:
```env
VITE_API_BASE_URL=your_api_url_here
VITE_CURRENCY_API_KEY=your_currency_api_key_here
```

### Customization
- **Add New Countries**: Update `src/lib/iphone-prices.ts`
- **Add New Currencies**: Update `src/lib/currency.ts`
- **Modify Styling**: Customize Tailwind classes in components
- **Add New Models**: Extend the iPhone models array

## 📊 Data Sources

- **Apple Official Stores**: Direct pricing from Apple's regional stores
- **Currency Rates**: Real-time exchange rates from financial APIs
- **Regional Retailers**: Local authorized reseller pricing
- **Availability Data**: Stock status from official channels

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Make your changes**: Follow the existing code style
4. **Test your changes**: Ensure all tests pass
5. **Submit a pull request**: Describe your changes clearly

### Development Guidelines
- Use TypeScript for type safety
- Follow the existing component structure
- Add proper error handling
- Include responsive design considerations
- Update documentation for new features

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Apple Inc.** for iPhone product information
- **shadcn/ui** for the beautiful component library
- **Tailwind CSS** for the utility-first CSS framework
- **React Team** for the amazing framework
- **Currency API providers** for real-time exchange rates

## 📞 Support

For support, feature requests, or bug reports:
- Create an issue on GitHub
- Contact the development team
- Check the documentation for common questions

---

**iPhone Price Pulse** - Your gateway to finding the best iPhone deals worldwide! 🌍📱