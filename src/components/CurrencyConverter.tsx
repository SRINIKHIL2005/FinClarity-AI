import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeftRight, TrendingUp, RefreshCw } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ExchangeRates {
  [key: string]: number;
}

const currencies = [
  { code: "INR", name: "Indian Rupee", symbol: "₹", flag: "🇮🇳" },
  { code: "USD", name: "US Dollar", symbol: "$", flag: "🇺🇸" },
  { code: "EUR", name: "Euro", symbol: "€", flag: "🇪🇺" },
  { code: "GBP", name: "British Pound", symbol: "£", flag: "🇬🇧" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", flag: "🇯🇵" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$", flag: "🇦🇺" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$", flag: "🇨🇦" },
  { code: "CHF", name: "Swiss Franc", symbol: "Fr", flag: "🇨🇭" },
];

export const CurrencyConverter = () => {
  const [amount, setAmount] = useState<string>("1000");
  const [fromCurrency, setFromCurrency] = useState<string>("USD");
  const [toCurrency, setToCurrency] = useState<string>("INR");
  const [exchangeRates, setExchangeRates] = useState<ExchangeRates>({});
  const [convertedAmount, setConvertedAmount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<string>("");

  useEffect(() => {
    fetchExchangeRates();
  }, []);

  useEffect(() => {
    if (exchangeRates[fromCurrency] && exchangeRates[toCurrency]) {
      const rate = exchangeRates[toCurrency] / exchangeRates[fromCurrency];
      setConvertedAmount(parseFloat(amount || "0") * rate);
    }
  }, [amount, fromCurrency, toCurrency, exchangeRates]);

  const fetchExchangeRates = async () => {
    setLoading(true);
    try {
      // Using exchangerate-api.com (free tier)
      const response = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
      const data = await response.json();
      setExchangeRates(data.rates);
      setLastUpdated(new Date(data.date).toLocaleDateString());
    } catch (error) {
      console.error("Failed to fetch exchange rates:", error);
      // Fallback rates
      setExchangeRates({
        USD: 1,
        INR: 83.12,
        EUR: 0.92,
        GBP: 0.79,
        JPY: 149.50,
        AUD: 1.52,
        CAD: 1.36,
        CHF: 0.88,
      });
      setLastUpdated(new Date().toLocaleDateString());
    }
    setLoading(false);
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const getRate = () => {
    if (exchangeRates[fromCurrency] && exchangeRates[toCurrency]) {
      return (exchangeRates[toCurrency] / exchangeRates[fromCurrency]).toFixed(4);
    }
    return "0";
  };

  const getCurrencySymbol = (code: string) => {
    return currencies.find((c) => c.code === code)?.symbol || code;
  };

  return (
    <Card className="glass-card border-2 border-white/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <TrendingUp className="w-6 h-6 text-finclarity-primary" />
              Currency Converter
            </CardTitle>
            <CardDescription className="mt-2">
              Real-time exchange rates • Last updated: {lastUpdated}
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={fetchExchangeRates}
            disabled={loading}
            className="glass-card"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* From Currency */}
        <div className="space-y-2">
          <Label htmlFor="amount" className="text-sm font-medium">
            Amount
          </Label>
          <div className="flex gap-3">
            <Input
              id="amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter amount"
              className="flex-1 h-12 text-lg"
            />
            <Select value={fromCurrency} onValueChange={setFromCurrency}>
              <SelectTrigger className="w-[140px] h-12 glass-card">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currencies.map((currency) => (
                  <SelectItem key={currency.code} value={currency.code}>
                    <span className="flex items-center gap-2">
                      <span>{currency.flag}</span>
                      <span>{currency.code}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <motion.button
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            onClick={swapCurrencies}
            className="p-3 rounded-full glass-card border border-finclarity-primary/30 hover:border-finclarity-primary transition-colors"
          >
            <ArrowLeftRight className="w-5 h-5 text-finclarity-primary" />
          </motion.button>
        </div>

        {/* To Currency */}
        <div className="space-y-2">
          <Label htmlFor="converted" className="text-sm font-medium">
            Converted Amount
          </Label>
          <div className="flex gap-3">
            <div className="flex-1 h-12 px-4 rounded-lg glass-card border border-border/50 flex items-center text-lg font-semibold bg-gradient-to-r from-finclarity-primary/5 to-finclarity-secondary/5">
              {convertedAmount.toFixed(2)}
            </div>
            <Select value={toCurrency} onValueChange={setToCurrency}>
              <SelectTrigger className="w-[140px] h-12 glass-card">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {currencies.map((currency) => (
                  <SelectItem key={currency.code} value={currency.code}>
                    <span className="flex items-center gap-2">
                      <span>{currency.flag}</span>
                      <span>{currency.code}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Exchange Rate Info */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-gradient-to-br from-finclarity-primary/10 to-finclarity-secondary/10 border border-finclarity-primary/20"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Exchange Rate</span>
            <span className="text-lg font-bold">
              1 {getCurrencySymbol(fromCurrency)} = {getRate()} {getCurrencySymbol(toCurrency)}
            </span>
          </div>
        </motion.div>

        {/* Popular Rates */}
        <div className="pt-4 border-t">
          <h4 className="text-sm font-semibold mb-3">Popular Conversions</h4>
          <div className="grid grid-cols-2 gap-2">
            {["USD-INR", "EUR-INR", "GBP-INR", "INR-USD"].map((pair) => {
              const [from, to] = pair.split("-");
              const rate =
                exchangeRates[from] && exchangeRates[to]
                  ? (exchangeRates[to] / exchangeRates[from]).toFixed(2)
                  : "0";
              return (
                <button
                  key={pair}
                  onClick={() => {
                    setFromCurrency(from);
                    setToCurrency(to);
                  }}
                  className="p-3 rounded-lg glass-card hover:border-finclarity-primary/50 transition-colors text-left"
                >
                  <div className="text-xs text-muted-foreground mb-1">
                    {from} → {to}
                  </div>
                  <div className="text-sm font-semibold">{rate}</div>
                </button>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
