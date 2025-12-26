import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  delay?: number;
  gradient?: string;
}

export const StatCard = ({ title, value, subtitle, icon: Icon, trend, delay = 0, gradient }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="relative overflow-hidden rounded-2xl glass-card p-6 hover-lift"
    >
      {/* Background gradient accent */}
      <div 
        className={`absolute top-0 right-0 w-32 h-32 opacity-20 blur-3xl ${gradient || "bg-gradient-to-br from-primary to-finclarity-secondary"}`}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 rounded-xl bg-primary/10">
            <Icon className="w-5 h-5 text-primary" />
          </div>
          {trend && (
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${
              trend.isPositive 
                ? "bg-finclarity-success/10 text-finclarity-success" 
                : "bg-destructive/10 text-destructive"
            }`}>
              {trend.isPositive ? "+" : ""}{trend.value}%
            </span>
          )}
        </div>

        <h3 className="text-sm text-muted-foreground mb-1">{title}</h3>
        <p className="text-2xl font-display font-bold text-foreground">{value}</p>
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
        )}
      </div>
    </motion.div>
  );
};
