import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ChevronDown, Check } from "lucide-react";
import { Expense } from "@/hooks/useBudgetData";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface ExpenseTableProps {
  expenses: Expense[];
  categories: string[];
  onUpdateCategory: (id: string, category: string) => void;
}

export const ExpenseTable = ({ expenses, categories, onUpdateCategory }: ExpenseTableProps) => {
  const [sortField, setSortField] = useState<keyof Expense>("date");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const sortedExpenses = [...expenses].sort((a, b) => {
    const aVal = a[sortField];
    const bVal = b[sortField];
    const comparison = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
    return sortOrder === "asc" ? comparison : -comparison;
  });

  const handleSort = (field: keyof Expense) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("desc");
    }
  };

  if (expenses.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p>No expenses yet. Upload a CSV or load sample data.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border/50">
      {/* Header */}
      <div className="grid grid-cols-12 gap-4 p-4 bg-muted/30 border-b border-border/50 text-sm font-medium text-muted-foreground">
        <button 
          onClick={() => handleSort("date")}
          className="col-span-2 text-left hover:text-foreground transition-colors flex items-center gap-1"
        >
          Date {sortField === "date" && <ChevronDown className={`w-3 h-3 transition-transform ${sortOrder === "asc" ? "rotate-180" : ""}`} />}
        </button>
        <button 
          onClick={() => handleSort("description")}
          className="col-span-4 text-left hover:text-foreground transition-colors flex items-center gap-1"
        >
          Description {sortField === "description" && <ChevronDown className={`w-3 h-3 transition-transform ${sortOrder === "asc" ? "rotate-180" : ""}`} />}
        </button>
        <div className="col-span-3 text-left">Category</div>
        <button 
          onClick={() => handleSort("amount")}
          className="col-span-2 text-right hover:text-foreground transition-colors flex items-center justify-end gap-1"
        >
          Amount {sortField === "amount" && <ChevronDown className={`w-3 h-3 transition-transform ${sortOrder === "asc" ? "rotate-180" : ""}`} />}
        </button>
        <div className="col-span-1 text-center">AI</div>
      </div>

      {/* Rows */}
      <div className="max-h-96 overflow-y-auto">
        <AnimatePresence>
          {sortedExpenses.map((expense, index) => (
            <motion.div
              key={expense.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
              className="grid grid-cols-12 gap-4 p-4 border-b border-border/30 hover:bg-muted/20 transition-colors"
            >
              <div className="col-span-2 text-sm text-muted-foreground">
                {expense.date}
              </div>
              <div className="col-span-4 text-sm font-medium text-foreground truncate">
                {expense.description}
              </div>
              <div className="col-span-3">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className="h-7 px-2 text-xs font-medium bg-muted/50 hover:bg-muted"
                    >
                      {expense.category}
                      <ChevronDown className="w-3 h-3 ml-1" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-48">
                    {categories.map((cat) => (
                      <DropdownMenuItem
                        key={cat}
                        onClick={() => onUpdateCategory(expense.id, cat)}
                        className="flex items-center justify-between"
                      >
                        {cat}
                        {expense.category === cat && <Check className="w-4 h-4" />}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
              <div className="col-span-2 text-sm font-display font-semibold text-right text-foreground">
                ${expense.amount.toFixed(2)}
              </div>
              <div className="col-span-1 flex justify-center">
                <div 
                  className="relative w-8 h-8 rounded-full flex items-center justify-center"
                  title={`AI Confidence: ${((expense.aiConfidence || 0) * 100).toFixed(0)}%`}
                >
                  <svg className="w-8 h-8 -rotate-90">
                    <circle
                      cx="16"
                      cy="16"
                      r="12"
                      fill="none"
                      stroke="hsl(var(--muted))"
                      strokeWidth="3"
                    />
                    <circle
                      cx="16"
                      cy="16"
                      r="12"
                      fill="none"
                      stroke="hsl(var(--finclarity-success))"
                      strokeWidth="3"
                      strokeDasharray={`${(expense.aiConfidence || 0) * 75.4} 75.4`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <Sparkles className="w-3 h-3 absolute text-finclarity-success" />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};
