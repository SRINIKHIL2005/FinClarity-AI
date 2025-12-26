import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Target, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { BudgetGoal } from "@/hooks/useBudgetGoals";

interface BudgetGoalFormProps {
  categories: string[];
  existingGoals: BudgetGoal[];
  editingGoal?: BudgetGoal | null;
  onSubmit: (goal: Omit<BudgetGoal, "id">) => void;
  onCancel: () => void;
}

export const BudgetGoalForm = ({
  categories,
  existingGoals,
  editingGoal,
  onSubmit,
  onCancel,
}: BudgetGoalFormProps) => {
  const [category, setCategory] = useState(editingGoal?.category || "");
  const [limit, setLimit] = useState(editingGoal?.limit.toString() || "");
  const [alertThreshold, setAlertThreshold] = useState(editingGoal?.alertThreshold || 80);

  useEffect(() => {
    if (editingGoal) {
      setCategory(editingGoal.category);
      setLimit(editingGoal.limit.toString());
      setAlertThreshold(editingGoal.alertThreshold);
    }
  }, [editingGoal]);

  const availableCategories = categories.filter(
    cat => !existingGoals.some(g => g.category === cat) || cat === editingGoal?.category
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || !limit) return;

    onSubmit({
      category,
      limit: parseFloat(limit),
      alertThreshold,
    });

    setCategory("");
    setLimit("");
    setAlertThreshold(80);
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="p-4 rounded-xl bg-muted/30 border border-border/50 space-y-4"
    >
      <div className="flex items-center gap-2 mb-4">
        <Target className="w-5 h-5 text-primary" />
        <h3 className="font-medium text-foreground">
          {editingGoal ? "Edit Budget Goal" : "New Budget Goal"}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="bg-background/50">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              {availableCategories.map(cat => (
                <SelectItem key={cat} value={cat}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="limit">Monthly Budget Limit ($)</Label>
          <Input
            id="limit"
            type="number"
            placeholder="500.00"
            value={limit}
            onChange={(e) => setLimit(e.target.value)}
            className="bg-background/50"
            min="0"
            step="0.01"
          />
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <Label>Alert Threshold</Label>
          <span className="text-sm text-muted-foreground">{alertThreshold}%</span>
        </div>
        <Slider
          value={[alertThreshold]}
          onValueChange={(value) => setAlertThreshold(value[0])}
          min={50}
          max={100}
          step={5}
          className="w-full"
        />
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />
          You'll be alerted when spending reaches {alertThreshold}% of your limit
        </p>
      </div>

      <div className="flex gap-2 pt-2">
        <Button type="submit" className="flex-1" disabled={!category || !limit}>
          {editingGoal ? "Update Goal" : "Add Goal"}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </motion.form>
  );
};
