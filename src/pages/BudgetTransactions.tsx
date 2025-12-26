import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Receipt, Brain, ArrowLeft, Filter, Download } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BudgetNavigation } from "@/components/budget/BudgetNavigation";
import { ExpenseTable } from "@/components/budget/ExpenseTable";
import { ExpenseFilters } from "@/components/budget/ExpenseFilters";
import { CSVUploader } from "@/components/budget/CSVUploader";
import { useBudgetData } from "@/hooks/useBudgetData";
import { useExpenseFilters } from "@/hooks/useExpenseFilters";
import { exportToCSV } from "@/utils/exportUtils";
import { toast } from "sonner";

const BudgetTransactions = () => {
  const [showFilters, setShowFilters] = useState(false);
  
  const {
    expenses,
    isProcessing,
    processCSV,
    updateCategory,
    loadSampleData,
    categories,
  } = useBudgetData();

  const {
    filters,
    updateFilter,
    resetFilters,
    filteredExpenses,
    hasActiveFilters,
  } = useExpenseFilters(expenses);

  // Load expenses from localStorage on mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem('expenses');
    if (savedExpenses) {
      // Expenses will be loaded by useBudgetData hook
    }
  }, []);

  const handleExport = () => {
    if (filteredExpenses.length === 0) {
      toast.error("No transactions to export");
      return;
    }
    exportToCSV(filteredExpenses, "transactions");
    toast.success("Transactions exported successfully");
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
                <h1 className="text-xl font-display font-bold gradient-text">Transactions</h1>
                <p className="text-xs text-muted-foreground">View & filter expenses</p>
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
        {/* Upload Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6"
        >
          <CSVUploader 
            onUpload={processCSV} 
            isProcessing={isProcessing}
            onLoadSample={loadSampleData}
          />
        </motion.section>

        {/* Filters Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-finclarity-accent/10">
                <Filter className="w-5 h-5 text-finclarity-accent" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Filter Transactions</h2>
                <p className="text-sm text-muted-foreground">
                  {hasActiveFilters 
                    ? `Showing ${filteredExpenses.length} of ${expenses.length} transactions`
                    : `${expenses.length} total transactions`
                  }
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant={showFilters ? "secondary" : "outline"}
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="w-4 h-4 mr-2" />
                {showFilters ? "Hide" : "Show"} Filters
              </Button>
              <Button variant="outline" size="sm" onClick={handleExport}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {showFilters && (
            <ExpenseFilters
              filters={filters}
              categories={categories}
              onUpdateFilter={updateFilter}
              onReset={resetFilters}
              hasActiveFilters={hasActiveFilters}
            />
          )}
        </motion.section>

        {/* Transactions Table */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-finclarity-accent/10">
                <Receipt className="w-5 h-5 text-finclarity-accent" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">All Transactions</h2>
                <p className="text-sm text-muted-foreground">Click category to edit</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Brain className="w-4 h-4" />
              <span>AI Confidence shown</span>
            </div>
          </div>
          <ExpenseTable 
            expenses={filteredExpenses}
            categories={categories}
            onUpdateCategory={updateCategory}
          />
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>Smart Budget AI • Transaction Management</p>
        </div>
      </footer>
    </div>
  );
};

export default BudgetTransactions;
