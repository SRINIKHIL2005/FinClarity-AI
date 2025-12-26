import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, Bell, CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BudgetAlert } from "@/hooks/useBudgetGoals";

interface AlertsPanelProps {
  alerts: BudgetAlert[];
  onDismiss?: (alertId: string) => void;
}

export const AlertsPanel = ({ alerts, onDismiss }: AlertsPanelProps) => {
  if (alerts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <div className="p-3 rounded-full bg-finclarity-success/20 mb-3">
          <CheckCircle className="w-8 h-8 text-finclarity-success" />
        </div>
        <p className="font-medium text-foreground">All Clear!</p>
        <p className="text-sm text-muted-foreground">No budget alerts at this time</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <AnimatePresence>
        {alerts.map((alert, index) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ delay: index * 0.1 }}
            className={`p-4 rounded-xl flex items-start gap-3 ${
              alert.type === "exceeded"
                ? "bg-destructive/10 border border-destructive/30"
                : "bg-finclarity-warning/10 border border-finclarity-warning/30"
            }`}
          >
            <div className={`p-2 rounded-lg ${
              alert.type === "exceeded" ? "bg-destructive/20" : "bg-finclarity-warning/20"
            }`}>
              {alert.type === "exceeded" ? (
                <AlertTriangle className="w-5 h-5 text-destructive" />
              ) : (
                <Bell className="w-5 h-5 text-finclarity-warning" />
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className={`font-medium ${
                  alert.type === "exceeded" ? "text-destructive" : "text-finclarity-warning"
                }`}>
                  {alert.type === "exceeded" ? "Budget Exceeded!" : "Budget Warning"}
                </h4>
                {onDismiss && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => onDismiss(alert.id)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
              </div>
              <p className="text-sm text-foreground mt-1">
                <span className="font-medium">{alert.category}</span>: ${alert.spent.toFixed(2)} / ${alert.limit.toFixed(2)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {alert.percentage.toFixed(0)}% of budget used
              </p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
