import { useState, useCallback, useEffect } from "react";
import { toast } from "sonner";

export interface BudgetGoal {
  id: string;
  category: string;
  limit: number;
  alertThreshold: number; // percentage (0-100)
}

export interface BudgetAlert {
  id: string;
  category: string;
  spent: number;
  limit: number;
  percentage: number;
  type: "warning" | "exceeded";
  timestamp: Date;
}

const STORAGE_KEY = "budget-goals";

export const useBudgetGoals = () => {
  const [goals, setGoals] = useState<BudgetGoal[]>([]);
  const [alerts, setAlerts] = useState<BudgetAlert[]>([]);

  // Load goals from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setGoals(JSON.parse(saved));
      } catch {
        console.error("Failed to parse saved goals");
      }
    }
  }, []);

  // Save goals to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(goals));
  }, [goals]);

  const addGoal = useCallback((goal: Omit<BudgetGoal, "id">) => {
    const newGoal: BudgetGoal = {
      ...goal,
      id: `goal-${Date.now()}`,
    };
    setGoals(prev => [...prev.filter(g => g.category !== goal.category), newGoal]);
    toast.success(`Budget goal set for ${goal.category}`);
  }, []);

  const updateGoal = useCallback((id: string, updates: Partial<BudgetGoal>) => {
    setGoals(prev => prev.map(g => (g.id === id ? { ...g, ...updates } : g)));
    toast.success("Budget goal updated");
  }, []);

  const deleteGoal = useCallback((id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
    toast.success("Budget goal removed");
  }, []);

  const checkAlerts = useCallback((categoryTotals: { name: string; value: number }[]) => {
    const newAlerts: BudgetAlert[] = [];

    goals.forEach(goal => {
      const categoryTotal = categoryTotals.find(c => c.name === goal.category);
      const spent = categoryTotal?.value || 0;
      const percentage = (spent / goal.limit) * 100;

      if (percentage >= 100) {
        newAlerts.push({
          id: `alert-${goal.category}-exceeded`,
          category: goal.category,
          spent,
          limit: goal.limit,
          percentage,
          type: "exceeded",
          timestamp: new Date(),
        });
      } else if (percentage >= goal.alertThreshold) {
        newAlerts.push({
          id: `alert-${goal.category}-warning`,
          category: goal.category,
          spent,
          limit: goal.limit,
          percentage,
          type: "warning",
          timestamp: new Date(),
        });
      }
    });

    setAlerts(newAlerts);
    return newAlerts;
  }, [goals]);

  const getGoalForCategory = useCallback((category: string) => {
    return goals.find(g => g.category === category);
  }, [goals]);

  const getProgressForCategory = useCallback((category: string, spent: number) => {
    const goal = goals.find(g => g.category === category);
    if (!goal) return null;
    return {
      spent,
      limit: goal.limit,
      percentage: Math.min((spent / goal.limit) * 100, 100),
      remaining: Math.max(goal.limit - spent, 0),
      isOverBudget: spent > goal.limit,
    };
  }, [goals]);

  return {
    goals,
    alerts,
    addGoal,
    updateGoal,
    deleteGoal,
    checkAlerts,
    getGoalForCategory,
    getProgressForCategory,
  };
};
