import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CurrencyProvider } from "./contexts/CurrencyContext";
import Landing from "./pages/Landing";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import BudgetDashboard from "./pages/BudgetDashboard";
import BudgetGoals from "./pages/BudgetGoals";
import BudgetTransactions from "./pages/BudgetTransactions";
import BudgetReports from "./pages/BudgetReports";
import Profile from "./pages/Profile";
import FinancialLiteracy from "./pages/FinancialLiteracy";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CurrencyProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/budget" element={<BudgetDashboard />} />
            <Route path="/budget/goals" element={<BudgetGoals />} />
            <Route path="/budget/transactions" element={<BudgetTransactions />} />
            <Route path="/budget/reports" element={<BudgetReports />} />
            <Route path="/financial-literacy" element={<FinancialLiteracy />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </CurrencyProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
