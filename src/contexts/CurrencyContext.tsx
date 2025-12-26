import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { toast } from 'sonner';

interface CurrencyContextType {
  currency: string;
  currencySymbol: string;
  setCurrency: (currency: string, symbol: string) => void;
  isDetecting: boolean;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<string>('INR');
  const [currencySymbol, setCurrencySymbol] = useState<string>('₹');
  const [isDetecting, setIsDetecting] = useState(true);

  useEffect(() => {
    // Check if currency is already saved in localStorage
    const savedCurrency = localStorage.getItem('userCurrency');
    const savedSymbol = localStorage.getItem('userCurrencySymbol');
    
    if (savedCurrency && savedSymbol) {
      setCurrencyState(savedCurrency);
      setCurrencySymbol(savedSymbol);
      setIsDetecting(false);
      return;
    }

    // Detect currency based on location
    const detectCurrency = async () => {
      try {
        // Request geolocation permission (browser native prompt)
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              // User allowed location access
              // Use IP-based detection to get country and currency
              try {
                const response = await fetch('https://ipapi.co/json/');
                const data = await response.json();
                const country = data.country_code;
                
                const currencyMap: Record<string, { code: string; symbol: string }> = {
                  'IN': { code: 'INR', symbol: '₹' },
                  'US': { code: 'USD', symbol: '$' },
                  'GB': { code: 'GBP', symbol: '£' },
                  'EU': { code: 'EUR', symbol: '€' },
                  'DE': { code: 'EUR', symbol: '€' },
                  'FR': { code: 'EUR', symbol: '€' },
                  'IT': { code: 'EUR', symbol: '€' },
                  'ES': { code: 'EUR', symbol: '€' },
                  'JP': { code: 'JPY', symbol: '¥' },
                  'AU': { code: 'AUD', symbol: 'A$' },
                  'CA': { code: 'CAD', symbol: 'C$' },
                  'CH': { code: 'CHF', symbol: 'Fr' },
                  'CN': { code: 'CNY', symbol: '¥' },
                  'AE': { code: 'AED', symbol: 'د.إ' },
                  'SG': { code: 'SGD', symbol: 'S$' },
                };
                
                const detectedCurrency = currencyMap[country] || { code: 'INR', symbol: '₹' };
                setCurrencyState(detectedCurrency.code);
                setCurrencySymbol(detectedCurrency.symbol);
                
                // Save to localStorage
                localStorage.setItem('userCurrency', detectedCurrency.code);
                localStorage.setItem('userCurrencySymbol', detectedCurrency.symbol);
                
                toast.success(`✓ Currency set to ${detectedCurrency.code} based on your location`);
              } catch (error) {
                console.error('Failed to detect currency:', error);
                // Default to INR if API fails
                setCurrencyState('INR');
                setCurrencySymbol('₹');
                localStorage.setItem('userCurrency', 'INR');
                localStorage.setItem('userCurrencySymbol', '₹');
                toast.info('Using default currency: INR');
              } finally {
                setIsDetecting(false);
              }
            },
            async (error) => {
              // User denied location permission or error occurred
              console.log('Location permission denied or unavailable:', error.message);
              
              // Still try to detect currency using IP (doesn't require permission)
              try {
                const response = await fetch('https://ipapi.co/json/');
                const data = await response.json();
                const country = data.country_code;
                
                const currencyMap: Record<string, { code: string; symbol: string }> = {
                  'IN': { code: 'INR', symbol: '₹' },
                  'US': { code: 'USD', symbol: '$' },
                  'GB': { code: 'GBP', symbol: '£' },
                  'EU': { code: 'EUR', symbol: '€' },
                  'DE': { code: 'EUR', symbol: '€' },
                  'FR': { code: 'EUR', symbol: '€' },
                  'IT': { code: 'EUR', symbol: '€' },
                  'ES': { code: 'EUR', symbol: '€' },
                  'JP': { code: 'JPY', symbol: '¥' },
                  'AU': { code: 'AUD', symbol: 'A$' },
                  'CA': { code: 'CAD', symbol: 'C$' },
                  'CH': { code: 'CHF', symbol: 'Fr' },
                  'CN': { code: 'CNY', symbol: '¥' },
                  'AE': { code: 'AED', symbol: 'د.إ' },
                  'SG': { code: 'SGD', symbol: 'S$' },
                };
                
                const detectedCurrency = currencyMap[country] || { code: 'INR', symbol: '₹' };
                setCurrencyState(detectedCurrency.code);
                setCurrencySymbol(detectedCurrency.symbol);
                localStorage.setItem('userCurrency', detectedCurrency.code);
                localStorage.setItem('userCurrencySymbol', detectedCurrency.symbol);
                toast.success(`Currency set to ${detectedCurrency.code} based on your IP location`);
              } catch (ipError) {
                console.error('Failed to detect via IP:', ipError);
                setCurrencyState('INR');
                setCurrencySymbol('₹');
                localStorage.setItem('userCurrency', 'INR');
                localStorage.setItem('userCurrencySymbol', '₹');
                toast.info('Using default currency: INR');
              } finally {
                setIsDetecting(false);
              }
            },
            {
              enableHighAccuracy: false,
              timeout: 5000,
              maximumAge: 0
            }
          );
        } else {
          // Geolocation not supported, use IP-based detection
          const response = await fetch('https://ipapi.co/json/');
          const data = await response.json();
          const country = data.country_code;
          
          const currencyMap: Record<string, { code: string; symbol: string }> = {
            'IN': { code: 'INR', symbol: '₹' },
            'US': { code: 'USD', symbol: '$' },
            'GB': { code: 'GBP', symbol: '£' },
            'EU': { code: 'EUR', symbol: '€' },
            'DE': { code: 'EUR', symbol: '€' },
            'FR': { code: 'EUR', symbol: '€' },
            'IT': { code: 'EUR', symbol: '€' },
            'ES': { code: 'EUR', symbol: '€' },
            'JP': { code: 'JPY', symbol: '¥' },
            'AU': { code: 'AUD', symbol: 'A$' },
            'CA': { code: 'CAD', symbol: 'C$' },
            'CH': { code: 'CHF', symbol: 'Fr' },
            'CN': { code: 'CNY', symbol: '¥' },
            'AE': { code: 'AED', symbol: 'د.إ' },
            'SG': { code: 'SGD', symbol: 'S$' },
          };
          
          const detectedCurrency = currencyMap[country] || { code: 'INR', symbol: '₹' };
          setCurrencyState(detectedCurrency.code);
          setCurrencySymbol(detectedCurrency.symbol);
          localStorage.setItem('userCurrency', detectedCurrency.code);
          localStorage.setItem('userCurrencySymbol', detectedCurrency.symbol);
          toast.success(`Currency set to ${detectedCurrency.code}`);
          setIsDetecting(false);
        }
      } catch (error) {
        console.error('Failed to detect location/currency:', error);
        setCurrencyState('INR');
        setCurrencySymbol('₹');
        localStorage.setItem('userCurrency', 'INR');
        localStorage.setItem('userCurrencySymbol', '₹');
        setIsDetecting(false);
        toast.info('Using default currency: INR');
      }
    };
    
    detectCurrency();
  }, []);

  const setCurrency = (newCurrency: string, newSymbol: string) => {
    setCurrencyState(newCurrency);
    setCurrencySymbol(newSymbol);
    localStorage.setItem('userCurrency', newCurrency);
    localStorage.setItem('userCurrencySymbol', newSymbol);
  };

  return (
    <CurrencyContext.Provider value={{ currency, currencySymbol, setCurrency, isDetecting }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
};
