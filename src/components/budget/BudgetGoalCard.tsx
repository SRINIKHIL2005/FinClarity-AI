import { motion } from "framer-motion";
import { Target, AlertTriangle, CheckCircle, Trash2, Edit2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { BudgetGoal } from "@/hooks/useBudgetGoals";

interface BudgetGoalCardProps {
  goal: BudgetGoal;
  spent: number;
  onEdit: () => void;
  onDelete: () => void;
}

export const BudgetGoalCard = ({ goal, spent, onEdit, onDelete }: BudgetGoalCardProps) => {
  const percentage = Math.min((spent / goal.limit) * 100, 100);
  const isOverBudget = spent > goal.limit;
  const isWarning = percentage >= goal.alertThreshold && !isOverBudget;
  const remaining = Math.max(goal.limit - spent, 0);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`p-4 rounded-xl border transition-all ${
        isOverBudget
          ? "bg-destructive/10 border-destructive/50"
          : isWarning
          ? "bg-finclarity-warning/10 border-finclarity-warning/50"
          : "bg-muted/30 border-border/50"
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {isOverBudget ? (
            <AlertTriangle className="w-5 h-5 text-destructive" />
          ) : isWarning ? (
            <AlertTriangle className="w-5 h-5 text-finclarity-warning" />
          ) : (
            <Target className="w-5 h-5 text-primary" />
          )}
          <span className="font-medium text-foreground">{goal.category}</span>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onEdit}>
            <Edit2 className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={onDelete}>
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">
            ${spent.toFixed(2)} of ${goal.limit.toFixed(2)}
          </span>
          <span className={`font-medium ${
            isOverBudget ? "text-destructive" : isWarning ? "text-finclarity-warning" : "text-foreground"
          }`}>
            {percentage.toFixed(0)}%
          </span>
        </div>
        <Progress
          value={percentage}
          className={`h-2 ${
            isOverBudget
              ? "[&>div]:bg-destructive"
              : isWarning
              ? "[&>div]:bg-finclarity-warning"
              : "[&>div]:bg-primary"
          }`}
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Alert at {goal.alertThreshold}%</span>
          {isOverBudget ? (
            <span className="text-destructive font-medium">Over by ${(spent - goal.limit).toFixed(2)}</span>
          ) : (
            <span>${remaining.toFixed(2)} remaining</span>
          )}
        </div>
      </div>

      {(isOverBudget || isWarning) && (
        <div className={`mt-3 p-2 rounded-lg flex items-center gap-2 text-xs ${
          isOverBudget ? "bg-destructive/20 text-destructive" : "bg-finclarity-warning/20 text-finclarity-warning"
        }`}>
          {isOverBudget ? (
            <>
              <AlertTriangle className="w-4 h-4" />
              <span>Budget exceeded! Consider reviewing your spending.</span>
            </>
          ) : (
            <>
              <AlertTriangle className="w-4 h-4" />
              <span>Approaching budget limit. Be cautious with spending.</span>
            </>
          )}
        </div>
      )}

      {!isOverBudget && !isWarning && (
        <div className="mt-3 p-2 rounded-lg bg-finclarity-success/20 flex items-center gap-2 text-xs text-finclarity-success">
          <CheckCircle className="w-4 h-4" />
          <span>On track! Keep up the good spending habits.</span>
        </div>
      )}
    </motion.div>
  );
};
