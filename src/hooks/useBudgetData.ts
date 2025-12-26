import { useState, useCallback, useEffect } from "react";

export interface Expense {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  aiConfidence?: number;
}

export interface CategoryTotal {
  name: string;
  value: number;
  color: string;
  percentage: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  "Food & Dining": "hsl(var(--finclarity-primary))",
  "Transportation": "hsl(var(--finclarity-secondary))",
  "Shopping": "hsl(var(--finclarity-accent))",
  "Entertainment": "hsl(var(--finclarity-purple))",
  "Bills & Utilities": "hsl(var(--finclarity-warning))",
  "Healthcare": "hsl(var(--finclarity-pink))",
  "Travel": "hsl(var(--finclarity-success))",
  "Other": "hsl(var(--muted-foreground))",
};

const AI_CATEGORIZE = (description: string): { category: string; confidence: number } => {
  const desc = description.toLowerCase();
  
  if (desc.includes("restaurant") || desc.includes("food") || desc.includes("coffee") || desc.includes("uber eats") || desc.includes("doordash") || desc.includes("grocery")) {
    return { category: "Food & Dining", confidence: 0.92 };
  }
  if (desc.includes("uber") || desc.includes("lyft") || desc.includes("gas") || desc.includes("parking") || desc.includes("transit")) {
    return { category: "Transportation", confidence: 0.88 };
  }
  if (desc.includes("amazon") || desc.includes("target") || desc.includes("walmart") || desc.includes("shop")) {
    return { category: "Shopping", confidence: 0.85 };
  }
  if (desc.includes("netflix") || desc.includes("spotify") || desc.includes("movie") || desc.includes("game")) {
    return { category: "Entertainment", confidence: 0.90 };
  }
  if (desc.includes("electric") || desc.includes("water") || desc.includes("internet") || desc.includes("phone") || desc.includes("rent")) {
    return { category: "Bills & Utilities", confidence: 0.95 };
  }
  if (desc.includes("doctor") || desc.includes("pharmacy") || desc.includes("medical") || desc.includes("hospital")) {
    return { category: "Healthcare", confidence: 0.91 };
  }
  if (desc.includes("hotel") || desc.includes("flight") || desc.includes("airbnb") || desc.includes("booking")) {
    return { category: "Travel", confidence: 0.89 };
  }
  
  return { category: "Other", confidence: 0.60 };
};

export const useBudgetData = () => {
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    // Load expenses from localStorage on initial render
    const saved = localStorage.getItem('expenses');
    return saved ? JSON.parse(saved) : [];
  });
  const [isProcessing, setIsProcessing] = useState(false);

  // Save expenses to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  const parseCSV = useCallback((content: string): Expense[] => {
    const lines = content.trim().split("\n");
    const headers = lines[0].toLowerCase().split(",").map(h => h.trim());
    
    const dateIdx = headers.findIndex(h => h.includes("date"));
    const descIdx = headers.findIndex(h => h.includes("description") || h.includes("memo") || h.includes("name"));
    const amountIdx = headers.findIndex(h => h.includes("amount") || h.includes("debit") || h.includes("value"));

    return lines.slice(1).map((line, idx) => {
      const values = line.split(",").map(v => v.trim().replace(/"/g, ""));
      const description = values[descIdx >= 0 ? descIdx : 1] || "Unknown";
      const { category, confidence } = AI_CATEGORIZE(description);
      
      return {
        id: `exp-${idx}-${Date.now()}`,
        date: values[dateIdx >= 0 ? dateIdx : 0] || new Date().toISOString().split("T")[0],
        description,
        amount: Math.abs(parseFloat(values[amountIdx >= 0 ? amountIdx : 2]?.replace(/[^0-9.-]/g, "") || "0")),
        category,
        aiConfidence: confidence,
      };
    }).filter(e => e.amount > 0);
  }, []);

  const processCSV = useCallback(async (file: File) => {
    setIsProcessing(true);
    
    return new Promise<void>((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setTimeout(() => {
          const content = e.target?.result as string;
          const parsedExpenses = parseCSV(content);
          setExpenses(parsedExpenses);
          setIsProcessing(false);
          resolve();
        }, 1500); // Simulate AI processing
      };
      reader.readAsText(file);
    });
  }, [parseCSV]);

  const updateCategory = useCallback((id: string, category: string) => {
    setExpenses(prev => prev.map(exp => 
      exp.id === id ? { ...exp, category, aiConfidence: 1 } : exp
    ));
  }, []);

  const getCategoryTotals = useCallback((): CategoryTotal[] => {
    const totals: Record<string, number> = {};
    
    expenses.forEach(exp => {
      totals[exp.category] = (totals[exp.category] || 0) + exp.amount;
    });

    const total = Object.values(totals).reduce((a, b) => a + b, 0);

    return Object.entries(totals)
      .map(([name, value]) => ({
        name,
        value,
        color: CATEGORY_COLORS[name] || CATEGORY_COLORS["Other"],
        percentage: total > 0 ? (value / total) * 100 : 0,
      }))
      .sort((a, b) => b.value - a.value);
  }, [expenses]);

  const getMonthlyData = useCallback(() => {
    const monthly: Record<string, number> = {};
    
    expenses.forEach(exp => {
      const month = exp.date.substring(0, 7);
      monthly[month] = (monthly[month] || 0) + exp.amount;
    });

    return Object.entries(monthly)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, total]) => ({ month, total }));
  }, [expenses]);

  const getMonthOverMonthData = useCallback(() => {
    const monthly: Record<string, number> = {};
    
    expenses.forEach(exp => {
      const month = exp.date.substring(0, 7);
      monthly[month] = (monthly[month] || 0) + exp.amount;
    });

    const sortedMonths = Object.entries(monthly)
      .sort(([a], [b]) => a.localeCompare(b));

    return sortedMonths.map(([month, total], index) => {
      const previous = index > 0 ? sortedMonths[index - 1][1] : 0;
      const change = total - previous;
      const percentChange = previous > 0 ? ((total - previous) / previous) * 100 : 0;
      
      return {
        month,
        current: total,
        previous,
        change,
        percentChange,
      };
    });
  }, [expenses]);

  const getCategoryTrendData = useCallback(() => {
    const months = [...new Set(expenses.map(exp => exp.date.substring(0, 7)))].sort();
    
    if (months.length < 2) {
      // If only one month, compare against zero
      const totals: Record<string, number> = {};
      expenses.forEach(exp => {
        totals[exp.category] = (totals[exp.category] || 0) + exp.amount;
      });

      return Object.entries(totals).map(([category, current]) => ({
        category,
        current,
        previous: 0,
        change: current,
        percentChange: 0,
        color: CATEGORY_COLORS[category] || CATEGORY_COLORS["Other"],
      }));
    }

    // Split into two periods
    const midIndex = Math.floor(months.length / 2);
    const currentMonths = new Set(months.slice(midIndex));
    const previousMonths = new Set(months.slice(0, midIndex));

    const currentTotals: Record<string, number> = {};
    const previousTotals: Record<string, number> = {};

    expenses.forEach(exp => {
      const month = exp.date.substring(0, 7);
      if (currentMonths.has(month)) {
        currentTotals[exp.category] = (currentTotals[exp.category] || 0) + exp.amount;
      } else if (previousMonths.has(month)) {
        previousTotals[exp.category] = (previousTotals[exp.category] || 0) + exp.amount;
      }
    });

    const allCategories = new Set([...Object.keys(currentTotals), ...Object.keys(previousTotals)]);

    return Array.from(allCategories).map(category => {
      const current = currentTotals[category] || 0;
      const previous = previousTotals[category] || 0;
      const change = current - previous;
      const percentChange = previous > 0 ? ((current - previous) / previous) * 100 : (current > 0 ? 100 : 0);

      return {
        category,
        current,
        previous,
        change,
        percentChange: isFinite(percentChange) ? percentChange : 0,
        color: CATEGORY_COLORS[category] || CATEGORY_COLORS["Other"],
      };
    });
  }, [expenses]);

  const getTotalSpent = useCallback(() => {
    return expenses.reduce((sum, exp) => sum + exp.amount, 0);
  }, [expenses]);

  const loadSampleData = useCallback(() => {
    // No fake data - users need to upload their own CSV files
    setExpenses([]);
  }, []);

  return {
    expenses,
    isProcessing,
    processCSV,
    updateCategory,
    getCategoryTotals,
    getMonthlyData,
    getMonthOverMonthData,
    getCategoryTrendData,
    getTotalSpent,
    loadSampleData,
    categories: Object.keys(CATEGORY_COLORS),
  };
};
