import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  CheckCircle2,
  DollarSign,
  PiggyBank,
  CreditCard,
  Target
} from "lucide-react";

const FinancialHealthChecker = () => {
  const [step, setStep] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [formData, setFormData] = useState({
    monthlyIncome: "",
    monthlyExpenses: "",
    savings: "",
    debt: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const calculateHealthScore = () => {
    const income = parseFloat(formData.monthlyIncome) || 0;
    const expenses = parseFloat(formData.monthlyExpenses) || 0;
    const savings = parseFloat(formData.savings) || 0;
    const debt = parseFloat(formData.debt) || 0;

    let score = 0;
    const insights: any[] = [];

    // Savings Rate (40 points max)
    const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;
    if (savingsRate >= 20) {
      score += 40;
      insights.push({
        icon: CheckCircle2,
        type: "success",
        title: "Excellent Savings Rate",
        description: `You're saving ${savingsRate.toFixed(1)}% of your income. Keep it up!`
      });
    } else if (savingsRate >= 10) {
      score += 25;
      insights.push({
        icon: TrendingUp,
        type: "warning",
        title: "Good Savings Rate",
        description: `You're saving ${savingsRate.toFixed(1)}%. Try to reach 20% for optimal growth.`
      });
    } else {
      score += 10;
      insights.push({
        icon: AlertCircle,
        type: "danger",
        title: "Low Savings Rate",
        description: `Only saving ${savingsRate.toFixed(1)}%. Consider reducing expenses.`
      });
    }

    // Emergency Fund (30 points max)
    const monthsOfExpenses = expenses > 0 ? savings / expenses : 0;
    if (monthsOfExpenses >= 6) {
      score += 30;
      insights.push({
        icon: PiggyBank,
        type: "success",
        title: "Strong Emergency Fund",
        description: `You have ${monthsOfExpenses.toFixed(1)} months of expenses saved.`
      });
    } else if (monthsOfExpenses >= 3) {
      score += 20;
      insights.push({
        icon: PiggyBank,
        type: "warning",
        title: "Adequate Emergency Fund",
        description: `${monthsOfExpenses.toFixed(1)} months saved. Aim for 6 months.`
      });
    } else {
      score += 10;
      insights.push({
        icon: AlertCircle,
        type: "danger",
        title: "Build Emergency Fund",
        description: `Only ${monthsOfExpenses.toFixed(1)} months saved. Target 3-6 months.`
      });
    }

    // Debt-to-Income Ratio (30 points max)
    const debtToIncome = income > 0 ? (debt / income) * 100 : 0;
    if (debtToIncome <= 20) {
      score += 30;
      insights.push({
        icon: CheckCircle2,
        type: "success",
        title: "Healthy Debt Level",
        description: `Debt is only ${debtToIncome.toFixed(1)}% of monthly income.`
      });
    } else if (debtToIncome <= 40) {
      score += 20;
      insights.push({
        icon: TrendingDown,
        type: "warning",
        title: "Manageable Debt",
        description: `Debt at ${debtToIncome.toFixed(1)}% of income. Consider paying down.`
      });
    } else {
      score += 10;
      insights.push({
        icon: CreditCard,
        type: "danger",
        title: "High Debt Level",
        description: `Debt is ${debtToIncome.toFixed(1)}% of income. Focus on reduction.`
      });
    }

    return { score, insights };
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const handleReset = () => {
    setFormData({
      monthlyIncome: "",
      monthlyExpenses: "",
      savings: "",
      debt: ""
    });
    setShowResults(false);
    setStep(0);
  };

  const { score, insights } = showResults ? calculateHealthScore() : { score: 0, insights: [] };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-finclarity-success";
    if (score >= 60) return "text-finclarity-warning";
    return "text-finclarity-danger";
  };

  const getScoreGradient = (score: number) => {
    if (score >= 80) return "from-finclarity-success to-finclarity-accent";
    if (score >= 60) return "from-finclarity-warning to-finclarity-secondary";
    return "from-finclarity-danger to-finclarity-pink";
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <AnimatePresence mode="wait">
        {!showResults ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="text-center mb-6">
              <h3 className="font-display text-2xl font-bold mb-2">
                Check Your Financial Health
              </h3>
              <p className="text-sm text-muted-foreground">
                Get a free instant assessment of your financial wellness
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="income" className="flex items-center gap-2 text-sm">
                  <DollarSign className="w-3.5 h-3.5 text-finclarity-primary" />
                  Monthly Income
                </Label>
                <Input
                  id="income"
                  type="number"
                  placeholder="5000"
                  value={formData.monthlyIncome}
                  onChange={(e) => handleInputChange("monthlyIncome", e.target.value)}
                  className="h-10"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="expenses" className="flex items-center gap-2 text-sm">
                  <CreditCard className="w-3.5 h-3.5 text-finclarity-secondary" />
                  Monthly Expenses
                </Label>
                <Input
                  id="expenses"
                  type="number"
                  placeholder="3500"
                  value={formData.monthlyExpenses}
                  onChange={(e) => handleInputChange("monthlyExpenses", e.target.value)}
                  className="h-10"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="savings" className="flex items-center gap-2 text-sm">
                  <PiggyBank className="w-3.5 h-3.5 text-finclarity-accent" />
                  Total Savings
                </Label>
                <Input
                  id="savings"
                  type="number"
                  placeholder="15000"
                  value={formData.savings}
                  onChange={(e) => handleInputChange("savings", e.target.value)}
                  className="h-10"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="debt" className="flex items-center gap-2 text-sm">
                  <Target className="w-3.5 h-3.5 text-finclarity-purple" />
                  Monthly Debt Payments
                </Label>
                <Input
                  id="debt"
                  type="number"
                  placeholder="500"
                  value={formData.debt}
                  onChange={(e) => handleInputChange("debt", e.target.value)}
                  className="h-10"
                />
              </div>

              <Button
                onClick={handleSubmit}
                disabled={!formData.monthlyIncome || !formData.monthlyExpenses}
                className="w-full h-10 bg-gradient-to-r from-finclarity-primary to-finclarity-secondary hover:opacity-90 text-white font-medium btn-glow text-sm"
              >
                Check My Financial Health
              </Button>

              <p className="text-[10px] text-center text-muted-foreground">
                Your data is not stored. Free instant assessment.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="text-center mb-8">
              <h3 className="font-display text-2xl font-bold mb-6">
                Your Financial Health Score
              </h3>
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="relative inline-flex items-center justify-center mb-6"
              >
                {/* Circular Gauge Background */}
                <svg className="w-48 h-48 transform -rotate-90">
                  {/* Background circle */}
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="none"
                    className="text-muted/20"
                  />
                  {/* Progress circle */}
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 88}`}
                    strokeDashoffset={`${2 * Math.PI * 88 * (1 - score / 100)}`}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" className={score >= 80 ? "text-finclarity-success" : score >= 60 ? "text-finclarity-warning" : "text-finclarity-danger"} stopColor="currentColor" />
                      <stop offset="100%" className={score >= 80 ? "text-finclarity-accent" : score >= 60 ? "text-finclarity-secondary" : "text-finclarity-pink"} stopColor="currentColor" />
                    </linearGradient>
                  </defs>
                </svg>
                
                {/* Score in center */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className={`text-5xl font-display font-bold ${getScoreColor(score)}`}>
                    {score}
                  </div>
                  <div className="text-sm text-muted-foreground font-medium">out of 100</div>
                </div>
              </motion.div>

              <p className="text-lg text-muted-foreground">
                {score >= 80 ? "Excellent! You're in great financial shape." :
                 score >= 60 ? "Good! There's room for improvement." :
                 "Needs work. Let's get you on the right track."}
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {insights.map((insight, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <Card className={`p-4 border-l-4 ${
                    insight.type === "success" ? "border-l-finclarity-success" :
                    insight.type === "warning" ? "border-l-finclarity-warning" :
                    "border-l-finclarity-danger"
                  }`}>
                    <div className="flex items-start gap-3">
                      <insight.icon className={`w-5 h-5 mt-0.5 ${
                        insight.type === "success" ? "text-finclarity-success" :
                        insight.type === "warning" ? "text-finclarity-warning" :
                        "text-finclarity-danger"
                      }`} />
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">{insight.title}</h4>
                        <p className="text-sm text-muted-foreground">{insight.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={handleReset}
                variant="outline"
                className="flex-1 h-12"
              >
                Check Again
              </Button>
              <Link to="/signup" className="flex-1">
                <Button
                  className="w-full h-12 bg-gradient-to-r from-finclarity-primary to-finclarity-secondary hover:opacity-90 text-white font-medium btn-glow"
                >
                  Get Personalized Plan
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FinancialHealthChecker;
