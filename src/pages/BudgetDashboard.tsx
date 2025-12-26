import { useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Wallet, 
  TrendingUp, 
  PieChart, 
  Receipt, 
  Brain,
  ArrowLeft,
  Zap,
  BarChart3,
  GitCompare,
  AlertTriangle
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CSVUploader } from "@/components/budget/CSVUploader";
import { SpendingChart } from "@/components/budget/SpendingChart";
import { MonthlyTrendChart } from "@/components/budget/MonthlyTrendChart";
import { MonthOverMonthChart } from "@/components/budget/MonthOverMonthChart";
import { CategoryTrendChart } from "@/components/budget/CategoryTrendChart";
import { ExpenseTable } from "@/components/budget/ExpenseTable";
import { StatCard } from "@/components/budget/StatCard";
import { BudgetNavigation } from "@/components/budget/BudgetNavigation";
import { AlertsPanel } from "@/components/budget/AlertsPanel";
import { useBudgetData } from "@/hooks/useBudgetData";
import { useBudgetGoals } from "@/hooks/useBudgetGoals";
import { useCurrency } from "@/contexts/CurrencyContext";

const BudgetDashboard = () => {
  const { currencySymbol } = useCurrency();
  const {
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
    categories,
  } = useBudgetData();

  const { alerts, checkAlerts, goals } = useBudgetGoals();

  // Check for saved theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const totalSpent = getTotalSpent();
  const categoryData = getCategoryTotals();
  const monthlyData = getMonthlyData();
  const monthOverMonthData = getMonthOverMonthData();
  const categoryTrendData = getCategoryTrendData();
  const topCategory = categoryData[0];
  const avgTransaction = expenses.length > 0 ? totalSpent / expenses.length : 0;

  // Check alerts when category data changes
  useEffect(() => {
    if (categoryData.length > 0) {
      checkAlerts(categoryData);
    }
  }, [categoryData, checkAlerts]);

  return (
    <div className="min-h-screen bg-background">
      {/* Animated mesh background */}
      <div className="fixed inset-0 mesh-gradient opacity-50 pointer-events-none" />
      
      {/* Floating orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-[10%] w-72 h-72 bg-primary/20 rounded-full blur-[100px] float" />
        <div className="absolute bottom-20 right-[10%] w-96 h-96 bg-finclarity-secondary/20 rounded-full blur-[120px] float-delayed" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-finclarity-accent/10 rounded-full blur-[80px] float" />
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
                <h1 className="text-xl font-display font-bold gradient-text">Smart Budget AI</h1>
                <p className="text-xs text-muted-foreground">Intelligent expense tracking</p>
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

        {/* Budget Alerts Banner */}
        {alerts.length > 0 && (
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 flex items-center gap-3"
            >
              <AlertTriangle className="w-5 h-5 text-destructive" />
              <div className="flex-1">
                <p className="text-sm font-medium text-destructive">
                  {alerts.length} budget alert{alerts.length !== 1 ? "s" : ""} active
                </p>
                <p className="text-xs text-muted-foreground">
                  Check your goals page for details
                </p>
              </div>
              <Link to="/budget/goals">
                <Button variant="outline" size="sm">View Goals</Button>
              </Link>
            </motion.div>
          </div>
        )}

        {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-8 space-y-8">
        {/* Hero Stats */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <StatCard
            title="Total Spent"
            value={`${currencySymbol}${totalSpent.toFixed(2)}`}
            subtitle={`${expenses.length} transactions`}
            icon={Wallet}
            delay={0}
            gradient="bg-gradient-to-br from-primary to-finclarity-secondary"
          />
          <StatCard
            title="Top Category"
            value={topCategory?.name || "N/A"}
            subtitle={topCategory ? `${currencySymbol}${topCategory.value.toFixed(2)} (${topCategory.percentage.toFixed(0)}%)` : "Upload data"}
            icon={PieChart}
            delay={0.1}
            gradient="bg-gradient-to-br from-finclarity-purple to-finclarity-pink"
          />
          <StatCard
            title="Avg Transaction"
            value={`${currencySymbol}${avgTransaction.toFixed(2)}`}
            subtitle="Per expense"
            icon={Receipt}
            delay={0.2}
            gradient="bg-gradient-to-br from-finclarity-accent to-finclarity-success"
          />
          <StatCard
            title="AI Accuracy"
            value="92%"
            subtitle="Category detection"
            icon={Zap}
            trend={{ value: 5, isPositive: true }}
            delay={0.3}
            gradient="bg-gradient-to-br from-finclarity-warning to-finclarity-pink"
          />
        </motion.div>

        {/* Upload Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-primary/10">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Import Expenses</h2>
              <p className="text-sm text-muted-foreground">Upload your bank CSV for AI-powered categorization</p>
            </div>
          </div>
          <CSVUploader 
            onUpload={processCSV} 
            isProcessing={isProcessing}
            onLoadSample={loadSampleData}
          />
        </motion.section>

        {/* Charts Grid - Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Spending Breakdown */}
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-finclarity-purple/10">
                <PieChart className="w-5 h-5 text-finclarity-purple" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Spending Breakdown</h2>
                <p className="text-sm text-muted-foreground">By category</p>
              </div>
            </div>
            <SpendingChart data={categoryData} />
          </motion.section>

          {/* Monthly Trends */}
          <motion.section
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-finclarity-secondary/10">
                <TrendingUp className="w-5 h-5 text-finclarity-secondary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Monthly Trends</h2>
                <p className="text-sm text-muted-foreground">Spending over time</p>
              </div>
            </div>
            <MonthlyTrendChart data={monthlyData} />
          </motion.section>
        </div>

        {/* Charts Grid - Row 2: Comparison Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Month-over-Month Comparison */}
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-finclarity-warning/10">
                <BarChart3 className="w-5 h-5 text-finclarity-warning" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Month-over-Month</h2>
                <p className="text-sm text-muted-foreground">Compare spending changes</p>
              </div>
            </div>
            <MonthOverMonthChart data={monthOverMonthData} />
          </motion.section>

          {/* Category Trends */}
          <motion.section
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-finclarity-accent/10">
                <GitCompare className="w-5 h-5 text-finclarity-accent" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Category Trends</h2>
                <p className="text-sm text-muted-foreground">Period-over-period by category</p>
              </div>
            </div>
            <CategoryTrendChart data={categoryTrendData} />
          </motion.section>
        </div>

        {/* Expense Table */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-finclarity-accent/10">
                <Receipt className="w-5 h-5 text-finclarity-accent" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">All Transactions</h2>
                <p className="text-sm text-muted-foreground">AI-categorized expenses • Click category to edit</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Brain className="w-4 h-4" />
              <span>AI Confidence shown on right</span>
            </div>
          </div>
          <ExpenseTable 
            expenses={expenses}
            categories={categories}
            onUpdateCategory={updateCategory}
          />
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>FinClarity AI • Intelligent Budget Management • Making Finance Accessible for Everyone</p>
        </div>
      </footer>
    </div>
  );
};

export default BudgetDashboard;
