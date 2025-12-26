import { useEffect } from "react";
import { motion } from "framer-motion";
import { FileText, Download, Brain, ArrowLeft, PieChart, BarChart3, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BudgetNavigation } from "@/components/budget/BudgetNavigation";
import { SpendingChart } from "@/components/budget/SpendingChart";
import { MonthlyTrendChart } from "@/components/budget/MonthlyTrendChart";
import { CategoryTrendChart } from "@/components/budget/CategoryTrendChart";
import { useBudgetData } from "@/hooks/useBudgetData";
import { useBudgetGoals } from "@/hooks/useBudgetGoals";
import { exportToCSV, exportCategorySummary, exportFullReport, exportToJSON } from "@/utils/exportUtils";
import { toast } from "sonner";

const BudgetReports = () => {
  const {
    expenses,
    getCategoryTotals,
    getMonthlyData,
    getCategoryTrendData,
    getTotalSpent,
    loadSampleData,
  } = useBudgetData();

  const { goals } = useBudgetGoals();

  const categoryData = getCategoryTotals();
  const monthlyData = getMonthlyData();
  const categoryTrendData = getCategoryTrendData();
  const totalSpent = getTotalSpent();

  // Load expenses from localStorage on mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem('expenses');
    if (savedExpenses) {
      // Expenses will be loaded by useBudgetData hook
    }
  }, []);

  const handleExportTransactions = () => {
    if (expenses.length === 0) {
      toast.error("No data to export");
      return;
    }
    exportToCSV(expenses, "all-transactions");
    toast.success("Transactions exported");
  };

  const handleExportCategories = () => {
    if (categoryData.length === 0) {
      toast.error("No data to export");
      return;
    }
    exportCategorySummary(categoryData, "category-summary");
    toast.success("Category summary exported");
  };

  const handleExportFullReport = () => {
    if (expenses.length === 0) {
      toast.error("No data to export");
      return;
    }
    exportFullReport(expenses, categoryData, goals, monthlyData);
    toast.success("Full report exported");
  };

  const handleExportJSON = () => {
    if (expenses.length === 0) {
      toast.error("No data to export");
      return;
    }
    exportToJSON({
      summary: {
        totalTransactions: expenses.length,
        totalSpent,
        averageTransaction: expenses.length > 0 ? totalSpent / expenses.length : 0,
      },
      categories: categoryData,
      monthlyData,
      categoryTrends: categoryTrendData,
      goals,
      transactions: expenses,
    }, "budget-data");
    toast.success("JSON data exported");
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
                <h1 className="text-xl font-display font-bold gradient-text">Reports</h1>
                <p className="text-xs text-muted-foreground">Export & analyze data</p>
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
        {/* Export Options */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-primary/10">
              <Download className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Export Reports</h2>
              <p className="text-sm text-muted-foreground">Download your budget data</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button
              variant="outline"
              className="h-auto py-4 flex flex-col items-center gap-2"
              onClick={handleExportFullReport}
            >
              <FileText className="w-6 h-6" />
              <div className="text-center">
                <p className="font-medium">Full Report</p>
                <p className="text-xs text-muted-foreground">Complete summary (.txt)</p>
              </div>
            </Button>

            <Button
              variant="outline"
              className="h-auto py-4 flex flex-col items-center gap-2"
              onClick={handleExportTransactions}
            >
              <BarChart3 className="w-6 h-6" />
              <div className="text-center">
                <p className="font-medium">Transactions</p>
                <p className="text-xs text-muted-foreground">All expenses (.csv)</p>
              </div>
            </Button>

            <Button
              variant="outline"
              className="h-auto py-4 flex flex-col items-center gap-2"
              onClick={handleExportCategories}
            >
              <PieChart className="w-6 h-6" />
              <div className="text-center">
                <p className="font-medium">Categories</p>
                <p className="text-xs text-muted-foreground">By category (.csv)</p>
              </div>
            </Button>

            <Button
              variant="outline"
              className="h-auto py-4 flex flex-col items-center gap-2"
              onClick={handleExportJSON}
            >
              <TrendingUp className="w-6 h-6" />
              <div className="text-center">
                <p className="font-medium">Raw Data</p>
                <p className="text-xs text-muted-foreground">All data (.json)</p>
              </div>
            </Button>
          </div>
        </motion.section>

        {/* Summary Stats */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-finclarity-accent/10">
              <FileText className="w-5 h-5 text-finclarity-accent" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Report Summary</h2>
              <p className="text-sm text-muted-foreground">Key metrics at a glance</p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
              <p className="text-sm text-muted-foreground">Total Transactions</p>
              <p className="text-2xl font-bold text-foreground">{expenses.length}</p>
            </div>
            <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
              <p className="text-sm text-muted-foreground">Total Spent</p>
              <p className="text-2xl font-bold text-foreground">${totalSpent.toFixed(2)}</p>
            </div>
            <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
              <p className="text-sm text-muted-foreground">Categories</p>
              <p className="text-2xl font-bold text-foreground">{categoryData.length}</p>
            </div>
            <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
              <p className="text-sm text-muted-foreground">Budget Goals</p>
              <p className="text-2xl font-bold text-foreground">{goals.length}</p>
            </div>
          </div>
        </motion.section>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.section
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 rounded-lg bg-finclarity-purple/10">
                <PieChart className="w-5 h-5 text-finclarity-purple" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Spending by Category</h2>
                <p className="text-sm text-muted-foreground">Distribution breakdown</p>
              </div>
            </div>
            <SpendingChart data={categoryData} />
          </motion.section>

          <motion.section
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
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

        {/* Category Trends */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-finclarity-accent/10">
              <BarChart3 className="w-5 h-5 text-finclarity-accent" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">Category Trends</h2>
              <p className="text-sm text-muted-foreground">Period-over-period comparison</p>
            </div>
          </div>
          <CategoryTrendChart data={categoryTrendData} />
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Smart Budget AI • Reports & Analytics</p>
        </div>
      </footer>
    </div>
  );
};

export default BudgetReports;
