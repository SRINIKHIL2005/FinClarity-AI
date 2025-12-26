import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Target, Plus, Bell, Brain, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BudgetNavigation } from "@/components/budget/BudgetNavigation";
import { BudgetGoalCard } from "@/components/budget/BudgetGoalCard";
import { BudgetGoalForm } from "@/components/budget/BudgetGoalForm";
import { AlertsPanel } from "@/components/budget/AlertsPanel";
import { useBudgetGoals, BudgetGoal } from "@/hooks/useBudgetGoals";
import { useBudgetData } from "@/hooks/useBudgetData";

const BudgetGoals = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState<BudgetGoal | null>(null);
  
  const { goals, alerts, addGoal, updateGoal, deleteGoal, checkAlerts } = useBudgetGoals();
  const { getCategoryTotals, categories, loadSampleData, expenses } = useBudgetData();

  const categoryTotals = getCategoryTotals();

  // Check alerts when data changes
  useEffect(() => {
    if (categoryTotals.length > 0) {
      checkAlerts(categoryTotals);
    }
  }, [categoryTotals, checkAlerts]);

  // Load sample data on mount if no expenses
  useEffect(() => {
    if (expenses.length === 0) {
      loadSampleData();
    }
  }, []);

  const handleSubmit = (goal: Omit<BudgetGoal, "id">) => {
    if (editingGoal) {
      updateGoal(editingGoal.id, goal);
    } else {
      addGoal(goal);
    }
    setShowForm(false);
    setEditingGoal(null);
  };

  const handleEdit = (goal: BudgetGoal) => {
    setEditingGoal(goal);
    setShowForm(true);
  };

  const getSpentForCategory = (category: string) => {
    return categoryTotals.find(c => c.name === category)?.value || 0;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background effects */}
      <div className="fixed inset-0 mesh-gradient opacity-50 pointer-events-none" />
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[10%] w-72 h-72 bg-primary/20 rounded-full blur-[100px] float" />
        <div className="absolute bottom-20 right-[10%] w-96 h-96 bg-finclarity-secondary/20 rounded-full blur-[120px] float-delayed" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 glass-strong">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/">
              <Button variant="ghost" size="icon" className="hover:bg-primary/10">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-finclarity-secondary">
                <Brain className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-display font-bold gradient-text">Budget Goals</h1>
                <p className="text-xs text-muted-foreground">Set limits & track progress</p>
              </div>
            </div>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Navigation */}
      <div className="container mx-auto px-4 py-4">
        <BudgetNavigation />
      </div>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-4 space-y-6">
        {/* Alerts Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-finclarity-warning/10">
              <Bell className="w-5 h-5 text-finclarity-warning" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Budget Alerts</h2>
              <p className="text-sm text-muted-foreground">Active notifications</p>
            </div>
          </div>
          <AlertsPanel alerts={alerts} />
        </motion.section>

        {/* Goals Management */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Target className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Budget Goals</h2>
                <p className="text-sm text-muted-foreground">
                  {goals.length} goal{goals.length !== 1 ? "s" : ""} set
                </p>
              </div>
            </div>
            {!showForm && (
              <Button onClick={() => setShowForm(true)} size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Goal
              </Button>
            )}
          </div>

          {showForm && (
            <div className="mb-6">
              <BudgetGoalForm
                categories={categories}
                existingGoals={goals}
                editingGoal={editingGoal}
                onSubmit={handleSubmit}
                onCancel={() => {
                  setShowForm(false);
                  setEditingGoal(null);
                }}
              />
            </div>
          )}

          {goals.length === 0 ? (
            <div className="text-center py-8">
              <Target className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
              <p className="text-foreground font-medium">No budget goals yet</p>
              <p className="text-sm text-muted-foreground">
                Set spending limits for different categories
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {goals.map(goal => (
                <BudgetGoalCard
                  key={goal.id}
                  goal={goal}
                  spent={getSpentForCategory(goal.category)}
                  onEdit={() => handleEdit(goal)}
                  onDelete={() => deleteGoal(goal.id)}
                />
              ))}
            </div>
          )}
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Smart Budget AI • Budget Goals Management</p>
        </div>
      </footer>
    </div>
  );
};

export default BudgetGoals;
