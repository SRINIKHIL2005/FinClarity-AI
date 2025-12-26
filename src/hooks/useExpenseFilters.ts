import { useState, useCallback, useMemo } from "react";
import { Expense } from "./useBudgetData";

export interface ExpenseFilters {
  categories: string[];
  dateFrom: string;
  dateTo: string;
  amountMin: number | null;
  amountMax: number | null;
  searchTerm: string;
}

const initialFilters: ExpenseFilters = {
  categories: [],
  dateFrom: "",
  dateTo: "",
  amountMin: null,
  amountMax: null,
  searchTerm: "",
};

export const useExpenseFilters = (expenses: Expense[]) => {
  const [filters, setFilters] = useState<ExpenseFilters>(initialFilters);

  const updateFilter = useCallback(<K extends keyof ExpenseFilters>(
    key: K,
    value: ExpenseFilters[K]
  ) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

  const filteredExpenses = useMemo(() => {
    return expenses.filter(expense => {
      // Category filter
      if (filters.categories.length > 0 && !filters.categories.includes(expense.category)) {
        return false;
      }

      // Date range filter
      if (filters.dateFrom && expense.date < filters.dateFrom) {
        return false;
      }
      if (filters.dateTo && expense.date > filters.dateTo) {
        return false;
      }

      // Amount range filter
      if (filters.amountMin !== null && expense.amount < filters.amountMin) {
        return false;
      }
      if (filters.amountMax !== null && expense.amount > filters.amountMax) {
        return false;
      }

      // Search filter
      if (filters.searchTerm) {
        const term = filters.searchTerm.toLowerCase();
        const matchesDescription = expense.description.toLowerCase().includes(term);
        const matchesCategory = expense.category.toLowerCase().includes(term);
        if (!matchesDescription && !matchesCategory) {
          return false;
        }
      }

      return true;
    });
  }, [expenses, filters]);

  const hasActiveFilters = useMemo(() => {
    return (
      filters.categories.length > 0 ||
      filters.dateFrom !== "" ||
      filters.dateTo !== "" ||
      filters.amountMin !== null ||
      filters.amountMax !== null ||
      filters.searchTerm !== ""
    );
  }, [filters]);

  return {
    filters,
    updateFilter,
    resetFilters,
    filteredExpenses,
    hasActiveFilters,
  };
};
