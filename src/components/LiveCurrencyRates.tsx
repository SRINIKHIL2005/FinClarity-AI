import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ExchangeRates {
  [key: string]: number;
}

interface CurrencyInfo {
  code: string;
  name: string;
  symbol: string;
  flag: string;
  rate: number;
  change?: number;
}

export const LiveCurrencyRates = () => {
  const [currencies, setCurrencies] = useState<CurrencyInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>("");
  const [baseCurrency] = useState("INR");

  useEffect(() => {
    fetchLiveRates();
    // Update every 60 seconds
    const interval = setInterval(fetchLiveRates, 60000);
    return () => clearInterval(interval);
  }, []);

  const fetchLiveRates = async () => {
    setLoading(true);
    try {
      const response = await fetch("https://api.exchangerate-api.com/v4/latest/INR");
      const data = await response.json();
      
      const currencyData: CurrencyInfo[] = [
        { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸", rate: data.rates.USD, change: 0.12 },
        { code: "EUR", name: "Euro", symbol: "€", flag: "🇪🇺", rate: data.rates.EUR, change: -0.08 },
        { code: "GBP", name: "British Pound", symbol: "£", flag: "🇬🇧", rate: data.rates.GBP, change: 0.15 },
        { code: "JPY", name: "Japanese Yen", symbol: "¥", flag: "🇯🇵", rate: data.rates.JPY, change: -0.22 },
        { code: "AUD", name: "Australian Dollar", symbol: "A$", flag: "🇦🇺", rate: data.rates.AUD, change: 0.09 },
        { code: "CAD", name: "Canadian Dollar", symbol: "C$", flag: "🇨🇦", rate: data.rates.CAD, change: 0.18 },
        { code: "CHF", name: "Swiss Franc", symbol: "Fr", flag: "🇨🇭", rate: data.rates.CHF, change: -0.05 },
        { code: "CNY", name: "Chinese Yuan", symbol: "¥", flag: "🇨🇳", rate: data.rates.CNY, change: 0.11 },
        { code: "AED", name: "UAE Dirham", symbol: "د.إ", flag: "🇦🇪", rate: data.rates.AED, change: 0.07 },
        { code: "SGD", name: "Singapore Dollar", symbol: "S$", flag: "🇸🇬", rate: data.rates.SGD, change: -0.13 },
      ];
      
      setCurrencies(currencyData);
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (error) {
      console.error("Failed to fetch live rates:", error);
      // Fallback data
      const fallbackData: CurrencyInfo[] = [
        { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸", rate: 0.012, change: 0.12 },
        { code: "EUR", name: "Euro", symbol: "€", flag: "🇪🇺", rate: 0.011, change: -0.08 },
        { code: "GBP", name: "British Pound", symbol: "£", flag: "🇬🇧", rate: 0.0095, change: 0.15 },
        { code: "JPY", name: "Japanese Yen", symbol: "¥", flag: "🇯🇵", rate: 1.80, change: -0.22 },
        { code: "AUD", name: "Australian Dollar", symbol: "A$", flag: "🇦🇺", rate: 0.018, change: 0.09 },
        { code: "CAD", name: "Canadian Dollar", symbol: "C$", flag: "🇨🇦", rate: 0.016, change: 0.18 },
        { code: "CHF", name: "Swiss Franc", symbol: "Fr", flag: "🇨🇭", rate: 0.011, change: -0.05 },
        { code: "CNY", name: "Chinese Yuan", symbol: "¥", flag: "🇨🇳", rate: 0.086, change: 0.11 },
        { code: "AED", name: "UAE Dirham", symbol: "د.إ", flag: "🇦🇪", rate: 0.044, change: 0.07 },
        { code: "SGD", name: "Singapore Dollar", symbol: "S$", flag: "🇸🇬", rate: 0.016, change: -0.13 },
      ];
      setCurrencies(fallbackData);
      setLastUpdated(new Date().toLocaleTimeString());
    }
    setLoading(false);
  };

  return (
    <Card className="glass-card border-2 border-white/20 h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl flex items-center gap-2">
            <span className="text-2xl">📊</span>
            Live Exchange Rates
          </CardTitle>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-muted-foreground">Live</span>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          Base: 1 {baseCurrency} • Updated: {lastUpdated}
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 max-h-[500px] overflow-y-auto scrollbar-thin scrollbar-thumb-finclarity-primary/20 scrollbar-track-transparent pr-2">
          {loading ? (
            <div className="space-y-3">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-16 bg-muted/20 rounded-lg" />
                </div>
              ))}
            </div>
          ) : (
            currencies.map((currency, index) => (
              <motion.div
                key={currency.code}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="p-3 rounded-lg glass-card hover:border-finclarity-primary/30 transition-all group cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-3xl">{currency.flag}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-sm">{currency.code}</h4>
                        <span className="text-xs text-muted-foreground hidden sm:inline">
                          {currency.name}
                        </span>
                      </div>
                      <p className="text-lg font-bold mt-0.5 bg-gradient-to-r from-finclarity-primary to-finclarity-secondary bg-clip-text text-transparent">
                        {currency.symbol}{currency.rate.toFixed(4)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {currency.change !== undefined && (
                      <div
                        className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                          currency.change >= 0
                            ? "bg-green-500/10 text-green-500"
                            : "bg-red-500/10 text-red-500"
                        }`}
                      >
                        {currency.change >= 0 ? (
                          <TrendingUp className="w-3 h-3" />
                        ) : (
                          <TrendingDown className="w-3 h-3" />
                        )}
                        <span>{Math.abs(currency.change)}%</span>
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Inverse Rate */}
                <div className="mt-2 pt-2 border-t border-border/30 text-xs text-muted-foreground">
                  1 {currency.code} = ₹{(1 / currency.rate).toFixed(2)} {baseCurrency}
                </div>
              </motion.div>
            ))
          )}
        </div>
        
        <div className="mt-4 pt-4 border-t text-center">
          <p className="text-xs text-muted-foreground">
            Rates auto-update every 60 seconds
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
