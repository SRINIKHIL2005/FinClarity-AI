import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { LayoutDashboard, Target, FileText, Receipt, User, GraduationCap } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { path: "/budget", label: "Dashboard", icon: LayoutDashboard },
  { path: "/budget/goals", label: "Goals", icon: Target },
  { path: "/budget/transactions", label: "Transactions", icon: Receipt },
  { path: "/budget/reports", label: "Reports", icon: FileText },
  { path: "/financial-literacy", label: "AI Advisor", icon: GraduationCap },
  { path: "/profile", label: "Profile", icon: User },
];

export const BudgetNavigation = () => {
  const location = useLocation();

  return (
    <nav className="flex items-center gap-1 p-1 rounded-xl bg-muted/30 border border-border/50 overflow-x-auto scrollbar-hide">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;

        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "relative flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap flex-shrink-0",
              isActive
                ? "text-primary-foreground"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="activeNav"
                className="absolute inset-0 bg-primary rounded-lg"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <Icon className="w-4 h-4 relative z-10" />
            <span className="relative z-10 hidden sm:inline">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
