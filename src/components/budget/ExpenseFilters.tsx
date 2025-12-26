import { motion } from "framer-motion";
import { Search, Calendar, DollarSign, X, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExpenseFilters as FilterType } from "@/hooks/useExpenseFilters";

interface ExpenseFiltersProps {
  filters: FilterType;
  categories: string[];
  onUpdateFilter: <K extends keyof FilterType>(key: K, value: FilterType[K]) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

export const ExpenseFilters = ({
  filters,
  categories,
  onUpdateFilter,
  onReset,
  hasActiveFilters,
}: ExpenseFiltersProps) => {
  const toggleCategory = (category: string) => {
    const current = filters.categories;
    if (current.includes(category)) {
      onUpdateFilter("categories", current.filter(c => c !== category));
    } else {
      onUpdateFilter("categories", [...current, category]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      className="space-y-4 p-4 rounded-xl bg-muted/30 border border-border/50"
    >
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search transactions..."
          value={filters.searchTerm}
          onChange={(e) => onUpdateFilter("searchTerm", e.target.value)}
          className="pl-10 bg-background/50"
        />
      </div>

      {/* Category Filter */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground flex items-center gap-2">
          <Filter className="w-4 h-4" />
          Categories
        </label>
        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <Badge
              key={category}
              variant={filters.categories.includes(category) ? "default" : "outline"}
              className="cursor-pointer transition-all hover:scale-105"
              onClick={() => toggleCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>

      {/* Date Range */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            From Date
          </label>
          <Input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => onUpdateFilter("dateFrom", e.target.value)}
            className="bg-background/50"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            To Date
          </label>
          <Input
            type="date"
            value={filters.dateTo}
            onChange={(e) => onUpdateFilter("dateTo", e.target.value)}
            className="bg-background/50"
          />
        </div>
      </div>

      {/* Amount Range */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Min Amount
          </label>
          <Input
            type="number"
            placeholder="0.00"
            value={filters.amountMin ?? ""}
            onChange={(e) => onUpdateFilter("amountMin", e.target.value ? parseFloat(e.target.value) : null)}
            className="bg-background/50"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Max Amount
          </label>
          <Input
            type="number"
            placeholder="No limit"
            value={filters.amountMax ?? ""}
            onChange={(e) => onUpdateFilter("amountMax", e.target.value ? parseFloat(e.target.value) : null)}
            className="bg-background/50"
          />
        </div>
      </div>

      {/* Reset Button */}
      {hasActiveFilters && (
        <Button
          variant="outline"
          size="sm"
          onClick={onReset}
          className="w-full"
        >
          <X className="w-4 h-4 mr-2" />
          Clear All Filters
        </Button>
      )}
    </motion.div>
  );
};
