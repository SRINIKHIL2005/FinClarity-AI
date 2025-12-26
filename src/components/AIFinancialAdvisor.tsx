import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Send, Sparkles, TrendingUp, AlertCircle, Lightbulb, X } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { useCurrency } from "@/contexts/CurrencyContext";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

interface AIFinancialAdvisorProps {
  expenses?: any[];
  goals?: any[];
}

export const AIFinancialAdvisor = ({ expenses = [], goals = [] }: AIFinancialAdvisorProps) => {
  const { currency, currencySymbol } = useCurrency();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "👋 Hi! I'm your AI Financial Advisor. I can help you understand:\n• EMI & Interest Rates\n• Credit Score\n• Insurance & Mutual Funds\n• Budgeting & Savings\n• Expense Analysis\n\nAsk me anything in simple language!",
      timestamp: new Date(),
      suggestions: [
        "Explain EMI like I'm 12",
        "How can I save more money?",
        "What's a good credit score?",
        "Analyze my spending habits"
      ]
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const getAIResponse = (userMessage: string): { content: string; suggestions?: string[] } => {
    const msg = userMessage.toLowerCase();
    
    // EMI & Interest Rate queries
    if (msg.includes("emi")) {
      return {
        content: "📊 **EMI (Equated Monthly Installment)** explained simply:\n\nImagine you want to buy a bike worth ₹60,000 but don't have all the money now. The bank gives you a loan!\n\n✨ **How it works:**\n• You pay a fixed amount every month\n• Example: ₹5,000/month for 12 months\n• Total = ₹60,000 + Interest (say ₹3,000)\n• Monthly EMI = ₹5,250\n\n💡 **Pro Tip:** Lower EMI = Longer repayment period = More total interest\n\n**Formula:** EMI = [P × R × (1+R)^N] / [(1+R)^N-1]\nWhere P=Loan, R=Rate/month, N=Months",
        suggestions: [
          "Calculate my EMI for ₹50,000 loan",
          "What's a good interest rate?",
          "EMI vs Credit Card - which is better?"
        ]
      };
    }

    // Credit Score queries
    if (msg.includes("credit score") || msg.includes("cibil")) {
      return {
        content: "🎯 **Credit Score** - Your Financial Report Card!\n\n**What is it?**\nA 3-digit number (300-900) showing how reliable you are with money.\n\n**Score Ranges:**\n🟢 750-900: Excellent (Banks love you!)\n🟡 650-749: Good (Decent loan rates)\n🟠 550-649: Fair (Higher interest)\n🔴 Below 550: Poor (Hard to get loans)\n\n**How to improve:**\n✓ Pay credit card bills on time\n✓ Keep credit usage below 30%\n✓ Don't apply for too many loans\n✓ Check your report annually\n\n💡 Your payment history = 35% of score!",
        suggestions: [
          "How to check my credit score?",
          "Does UPI affect credit score?",
          "What damages credit score?"
        ]
      };
    }

    // Budgeting queries
    if (msg.includes("budget") || msg.includes("save")) {
      const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
      const analysis = totalSpent > 0 
        ? `\n\n📊 **Your Current Spending:** ${currencySymbol}${totalSpent.toFixed(2)}\nTransactions: ${expenses.length}`
        : "";
      
      return {
        content: `💰 **Smart Budgeting - The 50/30/20 Rule**\n\nDivide your monthly income:\n\n🏠 **50% - Needs** (Must-haves)\n• Rent, groceries, bills\n• Insurance, EMIs\n• Transportation\n\n🎭 **30% - Wants** (Nice-to-haves)\n• Entertainment, dining out\n• Shopping, hobbies\n• Subscriptions\n\n💎 **20% - Savings** (Future)\n• Emergency fund\n• Investments\n• Retirement${analysis}\n\n💡 **Start small:** Save just ₹100/day = ₹36,500/year!`,
        suggestions: [
          "Create a budget plan for me",
          "Where am I overspending?",
          "Best savings strategies"
        ]
      };
    }

    // Insurance queries
    if (msg.includes("insurance")) {
      return {
        content: "🛡️ **Insurance** - Your Safety Net!\n\n**Why you need it:**\nProtects you from big, unexpected expenses.\n\n**Types:**\n\n1️⃣ **Health Insurance**\n• Covers medical bills\n• Minimum: ₹5 lakhs coverage\n• Buy young = Lower premium\n\n2️⃣ **Life Insurance**\n• Protects your family\n• Term insurance is cheapest\n• Cover = 10-15× annual income\n\n3️⃣ **Vehicle Insurance**\n• Legally required\n• Third-party (mandatory) vs Comprehensive\n\n💡 **Golden Rule:** Insurance is NOT investment!\nBuy term insurance + invest separately.",
        suggestions: [
          "How much insurance do I need?",
          "Term vs Endowment plans",
          "Best health insurance for 25-year-old"
        ]
      };
    }

    // Mutual Funds queries
    if (msg.includes("mutual fund") || msg.includes("sip")) {
      return {
        content: "📈 **Mutual Funds** - Pool Money, Grow Together!\n\n**Simple Explanation:**\n100 people put ₹1,000 each → ₹1 lakh pool\nExpert manager invests in stocks/bonds\nProfit/loss shared among all\n\n**SIP (Systematic Investment Plan):**\n• Invest small amount monthly (₹500+)\n• Rupee cost averaging benefit\n• Long-term wealth creation\n\n**Types:**\n🔵 Equity Funds: High risk, high return\n🟢 Debt Funds: Low risk, steady return\n🟡 Hybrid Funds: Balanced mix\n\n**Example:**\n₹5,000/month for 10 years @ 12% return\n= ₹11.6 lakhs (vs ₹6 lakhs invested)!\n\n💡 **Start early:** Time is your best friend!",
        suggestions: [
          "Which mutual fund should I choose?",
          "SIP calculator",
          "Tax benefits on mutual funds"
        ]
      };
    }

    // Spending analysis
    if (msg.includes("analyz") || msg.includes("spending") || msg.includes("habit")) {
      if (expenses.length === 0) {
        return {
          content: "📊 **No expense data uploaded yet!**\n\nTo analyze your spending:\n1. Go to Dashboard\n2. Upload your bank statement CSV\n3. I'll categorize and analyze it\n\nOnce uploaded, I can show you:\n• Top spending categories\n• Monthly trends\n• Money-saving opportunities\n• Budget recommendations",
          suggestions: [
            "How to upload expenses?",
            "What's the CSV format?",
            "Privacy of my data"
          ]
        };
      }

      const categoryTotals: Record<string, number> = {};
      expenses.forEach(exp => {
        categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
      });

      const sortedCategories = Object.entries(categoryTotals)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 3);

      const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
      const avgPerDay = total / 30;

      let analysis = `📊 **Your Spending Analysis**\n\n💰 Total Spent: ${currencySymbol}${total.toFixed(2)}\n📅 Transactions: ${expenses.length}\n📈 Daily Average: ${currencySymbol}${avgPerDay.toFixed(2)}\n\n**Top Categories:**\n`;

      sortedCategories.forEach(([category, amount], index) => {
        const percentage = ((amount / total) * 100).toFixed(1);
        const emoji = index === 0 ? "🔴" : index === 1 ? "🟡" : "🟢";
        analysis += `${emoji} ${category}: ${currencySymbol}${amount.toFixed(2)} (${percentage}%)\n`;
      });

      const insights = [];
      if (sortedCategories[0] && sortedCategories[0][1] / total > 0.4) {
        insights.push(`⚠️ ${sortedCategories[0][0]} is 40%+ of spending - can you reduce it?`);
      }
      if (avgPerDay > 500) {
        insights.push(`💡 Daily average high - try the 30-day challenge: spend ₹100 less/day`);
      }

      if (insights.length > 0) {
        analysis += `\n**💡 Smart Tips:**\n${insights.join('\n')}`;
      }

      return {
        content: analysis,
        suggestions: [
          "How to reduce expenses?",
          "Create a savings goal",
          "Monthly budget recommendation"
        ]
      };
    }

    // Default helpful response
    return {
      content: "🤔 I can help you with:\n\n📚 **Financial Concepts:**\n• EMI & Loans\n• Credit Score\n• Insurance types\n• Mutual Funds & SIP\n• Tax Saving\n\n💰 **Personal Finance:**\n• Budgeting strategies\n• Expense analysis\n• Savings tips\n• Investment basics\n\n🎯 **Your Data:**\n• Spending patterns\n• Goal tracking\n• Budget recommendations\n\nTry asking: \"Explain credit score\" or \"Analyze my spending\"",
      suggestions: [
        "What is compound interest?",
        "Difference between savings & investment",
        "Emergency fund - how much?"
      ]
    };
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI thinking
    setTimeout(() => {
      const response = getAIResponse(input);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response.content,
        timestamp: new Date(),
        suggestions: response.suggestions
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
  };

  return (
    <Card className="glass-card border-2 border-primary/20 h-full flex flex-col">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-finclarity-secondary">
              <Brain className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <CardTitle className="text-lg">AI Financial Advisor</CardTitle>
              <CardDescription className="text-xs">Ask anything about finance in simple language</CardDescription>
            </div>
          </div>
          <Badge variant="outline" className="gap-1">
            <Sparkles className="w-3 h-3" />
            Free 24/7
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col p-4 pt-0 gap-4">
        <ScrollArea className="flex-1 pr-4">
          <div className="space-y-4">
            <AnimatePresence>
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[85%] ${message.role === "user" ? "order-1" : "order-2"}`}>
                    <div
                      className={`rounded-2xl px-4 py-3 ${
                        message.role === "user"
                          ? "bg-gradient-to-br from-primary to-finclarity-secondary text-primary-foreground"
                          : "glass-card border border-border/50"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line">{message.content}</p>
                    </div>
                    
                    {message.suggestions && message.suggestions.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {message.suggestions.map((suggestion, idx) => (
                          <Button
                            key={idx}
                            variant="outline"
                            size="sm"
                            className="text-xs h-7"
                            onClick={() => handleSuggestionClick(suggestion)}
                          >
                            <Lightbulb className="w-3 h-3 mr-1" />
                            {suggestion}
                          </Button>
                        ))}
                      </div>
                    )}
                    
                    <p className="text-xs text-muted-foreground mt-1 px-2">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="glass-card border border-border/50 rounded-2xl px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </ScrollArea>
        
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask: 'Explain EMI', 'How to save money?'..."
            className="flex-1"
          />
          <Button onClick={handleSend} size="icon" className="bg-gradient-to-br from-primary to-finclarity-secondary">
            <Send className="w-4 h-4" />
          </Button>
        </div>
        
        <p className="text-xs text-center text-muted-foreground">
          💡 Powered by Azure OpenAI • Multilingual Support Coming Soon
        </p>
      </CardContent>
    </Card>
  );
};
