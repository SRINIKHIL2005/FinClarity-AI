import { useState } from "react";
import { motion } from "framer-motion";
import { Brain, ArrowLeft, Sparkles, BookOpen, GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BudgetNavigation } from "@/components/budget/BudgetNavigation";
import { AIFinancialAdvisor } from "@/components/AIFinancialAdvisor";
import { useBudgetData } from "@/hooks/useBudgetData";
import { useBudgetGoals } from "@/hooks/useBudgetGoals";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const FinancialLiteracy = () => {
  const { expenses } = useBudgetData();
  const { goals } = useBudgetGoals();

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
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-display font-bold gradient-text">Financial Literacy</h1>
                <p className="text-xs text-muted-foreground">Learn finance in simple language</p>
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
      <main className="relative z-10 container mx-auto px-4 py-8 space-y-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Your Personal <span className="gradient-text">Financial Advisor</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Ask anything about finance and get simple, personalized explanations. 
            No jargon, no confusion – just clear answers.
          </p>
        </motion.div>

        
        {/* AI Financial Advisor */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-5xl mx-auto"
        >
          <AIFinancialAdvisor expenses={expenses} goals={goals} />
        </motion.div>

        {/* Topics Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-5xl mx-auto"
        >
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Popular Topics</CardTitle>
              <CardDescription>Quick access to commonly asked questions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl glass-card hover:border-primary/30 transition-all cursor-pointer">
                  <h4 className="font-semibold mb-2">📊 EMI & Loans</h4>
                  <p className="text-sm text-muted-foreground">
                    Understand EMI calculations, interest rates, loan types, and repayment strategies
                  </p>
                </div>
                
                <div className="p-4 rounded-xl glass-card hover:border-primary/30 transition-all cursor-pointer">
                  <h4 className="font-semibold mb-2">🎯 Credit Score</h4>
                  <p className="text-sm text-muted-foreground">
                    Learn what affects your credit score and how to improve it
                  </p>
                </div>
                
                <div className="p-4 rounded-xl glass-card hover:border-primary/30 transition-all cursor-pointer">
                  <h4 className="font-semibold mb-2">🛡️ Insurance</h4>
                  <p className="text-sm text-muted-foreground">
                    Health, life, and vehicle insurance explained in simple terms
                  </p>
                </div>
                
                <div className="p-4 rounded-xl glass-card hover:border-primary/30 transition-all cursor-pointer">
                  <h4 className="font-semibold mb-2">📈 Investments</h4>
                  <p className="text-sm text-muted-foreground">
                    Mutual funds, SIP, stocks, and long-term wealth building
                  </p>
                </div>
                
                <div className="p-4 rounded-xl glass-card hover:border-primary/30 transition-all cursor-pointer">
                  <h4 className="font-semibold mb-2">💰 Budgeting</h4>
                  <p className="text-sm text-muted-foreground">
                    50/30/20 rule, savings strategies, and expense management
                  </p>
                </div>
                
                <div className="p-4 rounded-xl glass-card hover:border-primary/30 transition-all cursor-pointer">
                  <h4 className="font-semibold mb-2">💳 Banking</h4>
                  <p className="text-sm text-muted-foreground">
                    Savings accounts, fixed deposits, and banking services
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>FinClarity AI • Powered by Azure OpenAI • Making Finance Simple for Everyone</p>
        </div>
      </footer>
    </div>
  );
};

export default FinancialLiteracy;
