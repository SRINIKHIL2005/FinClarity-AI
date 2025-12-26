import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import FinancialHealthChecker from "@/components/FinancialHealthChecker";
import { ThemeToggle } from "@/components/ThemeToggle";
import { CurrencyConverter } from "@/components/CurrencyConverter";
import { LiveCurrencyRates } from "@/components/LiveCurrencyRates";
import { 
  Brain, 
  Shield, 
  TrendingUp, 
  FileCheck, 
  Sparkles, 
  ArrowRight,
  ChevronDown,
  Bot,
  PieChart,
  Lock,
  Globe,
  Zap,
  CheckCircle2,
  Play,
  Menu,
  X
} from "lucide-react";

const Landing = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chatVisible, setChatVisible] = useState(false);
  const [userMessage, setUserMessage] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [aiDetails, setAiDetails] = useState<string[]>([]);
  const [aiClosing, setAiClosing] = useState("");
  const [showTypingIndicator, setShowTypingIndicator] = useState(false);

  const userMessageFull = "Why am I spending so much on dining out this month?";
  const aiResponseFull = "Great question! I noticed your dining expenses are 40% higher than last month. Here's why:";
  const aiDetailsFull = [
    "• 5 new restaurant visits vs 2 last month",
    "• Average order value up $12",
    "• More weekend dining activity"
  ];
  const aiClosingFull = "Want me to suggest a realistic dining budget?";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Typing animation effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !chatVisible) {
          setChatVisible(true);
          startTypingAnimation();
        }
      },
      { threshold: 0.5 }
    );

    const chatElement = document.getElementById("ai-chat-demo");
    if (chatElement) {
      observer.observe(chatElement);
    }

    return () => {
      if (chatElement) {
        observer.unobserve(chatElement);
      }
    };
  }, [chatVisible]);

  const startTypingAnimation = () => {
    let userIndex = 0;
    
    // Type user message
    const userTyping = setInterval(() => {
      if (userIndex < userMessageFull.length) {
        setUserMessage(userMessageFull.slice(0, userIndex + 1));
        userIndex++;
      } else {
        clearInterval(userTyping);
        
        // Show typing indicator
        setTimeout(() => {
          setShowTypingIndicator(true);
          
          // Start AI response after delay
          setTimeout(() => {
            setShowTypingIndicator(false);
            let aiIndex = 0;
            
            const aiTyping = setInterval(() => {
              if (aiIndex < aiResponseFull.length) {
                setAiResponse(aiResponseFull.slice(0, aiIndex + 1));
                aiIndex++;
              } else {
                clearInterval(aiTyping);
                
                // Type details one by one
                setTimeout(() => {
                  const typeDetail = (index: number) => {
                    if (index >= aiDetailsFull.length) {
                      // All details typed, now type closing
                      setTimeout(() => {
                        let closingIndex = 0;
                        const closingTyping = setInterval(() => {
                          if (closingIndex < aiClosingFull.length) {
                            setAiClosing(aiClosingFull.slice(0, closingIndex + 1));
                            closingIndex++;
                          } else {
                            clearInterval(closingTyping);
                          }
                        }, 30);
                      }, 300);
                      return;
                    }
                    
                    let charIndex = 0;
                    const currentDetail = aiDetailsFull[index];
                    
                    const charTyping = setInterval(() => {
                      if (charIndex <= currentDetail.length) {
                        setAiDetails(prev => {
                          const newDetails = [...prev];
                          newDetails[index] = currentDetail.slice(0, charIndex);
                          return newDetails;
                        });
                        charIndex++;
                      } else {
                        clearInterval(charTyping);
                        // Move to next detail after a short pause
                        setTimeout(() => typeDetail(index + 1), 200);
                      }
                    }, 30);
                  };
                  
                  typeDetail(0);
                }, 300);
              }
            }, 30);
          }, 1500);
        }, 500);
      }
    }, 50);
  };

  const features = [
    {
      icon: Brain,
      title: "AI Financial Mentor",
      description: "Personal Copilot-style assistant that explains finances in simple terms and adapts to your learning style.",
      gradient: "from-finclarity-primary to-finclarity-purple"
    },
    {
      icon: TrendingUp,
      title: "Smart Budgeting",
      description: "Upload CSVs for auto-categorization and get behavioral insights on your spending patterns.",
      gradient: "from-finclarity-secondary to-finclarity-accent"
    },
    {
      icon: Shield,
      title: "KYC Verification",
      description: "Secure document upload with OCR, fraud detection, and instant risk scoring powered by Azure AI.",
      gradient: "from-finclarity-accent to-finclarity-success"
    },
    {
      icon: FileCheck,
      title: "Explainable AI",
      description: "Always know why you're seeing specific recommendations with transparent AI decision-making.",
      gradient: "from-finclarity-purple to-finclarity-pink"
    }
  ];

  const stats = [
    { value: "0", label: "Active Users" },
    { value: "--%", label: "Uptime" },
    { value: "--", label: "Transactions Secured" },
    { value: "--/5", label: "User Rating" }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "glass py-3" : "py-6"
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <motion.div 
            className="flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
          >
            <img src="/favicon.ico" alt="FinClarity Logo" className="w-12 h-12 object-contain rounded-full" />
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl bg-gradient-to-r from-finclarity-primary via-finclarity-secondary to-finclarity-accent bg-clip-text text-transparent">FinClarity</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wide">Your Dreams Are The Future</span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a>
            <a href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">How It Works</a>
            <Link to="/budget" className="text-muted-foreground hover:text-foreground transition-colors">Try Demo</Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <Link to="/signin">
              <Button variant="ghost" className="font-medium">Sign In</Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-gradient-to-r from-finclarity-primary to-finclarity-secondary hover:opacity-90 text-white font-medium btn-glow">
                Get Started Free
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden glass mt-2 mx-4 rounded-2xl overflow-hidden"
            >
              <div className="p-6 space-y-4">
                <a href="#features" className="block text-foreground py-2">Features</a>
                <a href="#how-it-works" className="block text-foreground py-2">How It Works</a>
                <Link to="/budget" className="block text-foreground py-2">Try Demo</Link>
                <div className="pt-4 space-y-3">
                  <Link to="/signin" className="block">
                    <Button variant="outline" className="w-full">Sign In</Button>
                  </Link>
                  <Link to="/signup" className="block">
                    <Button className="w-full bg-gradient-to-r from-finclarity-primary to-finclarity-secondary text-white">
                      Get Started Free
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-finclarity-primary/5 via-finclarity-secondary/5 to-finclarity-accent/5" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-finclarity-primary/30 to-finclarity-purple/20 rounded-full blur-3xl float" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tl from-finclarity-secondary/30 to-finclarity-accent/20 rounded-full blur-3xl float-delayed" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-finclarity-accent/15 via-finclarity-success/10 to-finclarity-pink/15 rounded-full blur-3xl" />
        </div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] left-[10%] w-16 h-16 rounded-2xl glass-card flex items-center justify-center"
          >
            <PieChart className="w-8 h-8 text-finclarity-primary" />
          </motion.div>
          <motion.div
            animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute top-[30%] right-[15%] w-14 h-14 rounded-xl glass-card flex items-center justify-center"
          >
            <Lock className="w-7 h-7 text-finclarity-accent" />
          </motion.div>
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, -3, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-[30%] left-[15%] w-12 h-12 rounded-lg glass-card flex items-center justify-center"
          >
            <Zap className="w-6 h-6 text-finclarity-secondary" />
          </motion.div>
          <motion.div
            animate={{ y: [0, 18, 0], rotate: [0, 4, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute bottom-[25%] right-[10%] w-16 h-16 rounded-2xl glass-card flex items-center justify-center"
          >
            <Globe className="w-8 h-8 text-finclarity-purple" />
          </motion.div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* Top Section - Headline */}
            <div className="text-center mb-16 pt-8">
              {/* Main Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-4"
              >
                Your AI-Powered{" "}
                <span className="gradient-text">Financial Clarity</span>
              </motion.h1>
            </div>

            {/* Two Column Layout */}
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Left Side - Financial Health Checker */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="order-2 lg:order-1 pt-12"
              >
                
                <FinancialHealthChecker />
              </motion.div>

              {/* Right Side - Starts Here Content */}
              <div className="order-1 lg:order-2 space-y-8 relative">
                {/* Azure Badge - Top Right */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="absolute -top-4 right-0 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-finclarity-success opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-finclarity-success"></span>
                  </span>
                  <span className="text-xs md:text-sm font-medium whitespace-nowrap">Azure AI</span>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                  className="font-display text-5xl md:text-6xl font-bold leading-tight pt-4"
                >
                  <span className="gradient-text">Starts Here</span>
                </motion.h2>

                {/* Subheadline */}
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-xl md:text-2xl lg:text-3xl text-muted-foreground leading-relaxed font-light"
                >
                  Meet your personal financial mentor. Smart budgeting, expense insights, 
                  and secure KYC verification—all with explainable AI you can trust.
                </motion.p>

                {/* Key Features List */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="space-y-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-finclarity-primary to-finclarity-secondary flex items-center justify-center flex-shrink-0">
                      <Brain className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl mb-1.5">AI Financial Mentor</h3>
                      <p className="text-muted-foreground text-base">Get personalized insights and explanations in simple terms</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-finclarity-accent to-finclarity-success flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl mb-1.5">Smart Budgeting</h3>
                      <p className="text-muted-foreground text-base">Auto-categorize expenses and get behavioral insights</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-finclarity-purple to-finclarity-pink flex items-center justify-center flex-shrink-0">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-xl mb-1.5">Secure Verification</h3>
                      <p className="text-muted-foreground text-base">Bank-level security with instant risk assessment</p>
                    </div>
                  </div>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <Link to="/signup">
                    <Button 
                      size="lg" 
                      className="bg-gradient-to-r from-finclarity-primary to-finclarity-secondary hover:opacity-90 text-white text-lg px-8 py-6 btn-glow group w-full sm:w-auto"
                    >
                      Get Started Free
                      <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                  <Link to="/budget">
                    <Button 
                      size="lg" 
                      variant="outline"
                      className="text-lg px-8 py-6 glass hover:bg-white/10 w-full sm:w-auto"
                    >
                      <Play className="mr-2 w-5 h-5" />
                      Try Demo
                    </Button>
                  </Link>
                </motion.div>

                {/* Trust Badges */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground"
                >
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-finclarity-success" />
                    <span>Bank-Level Security</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-finclarity-success" />
                    <span>GDPR Compliant</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-finclarity-success" />
                    <span>256-bit Encryption</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/30 to-transparent" />
        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-4xl md:text-5xl font-bold gradient-text mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Everything You Need for{" "}
              <span className="gradient-text">Financial Wellness</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Powered by cutting-edge AI, designed for clarity and trust.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="glass-card rounded-3xl p-8 h-full hover-lift cursor-pointer">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-display text-2xl font-semibold mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-30" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              How <span className="gradient-text-accent">FinClarity</span> Works
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Get started in minutes, gain clarity for life.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                step: "01",
                title: "Connect & Upload",
                description: "Securely link your accounts or upload statements. Our AI auto-categorizes everything.",
                icon: Zap
              },
              {
                step: "02", 
                title: "Get AI Insights",
                description: "Your personal AI mentor analyzes patterns and delivers actionable recommendations.",
                icon: Bot
              },
              {
                step: "03",
                title: "Achieve Goals",
                description: "Track progress, understand your finances, and reach your financial milestones faster.",
                icon: TrendingUp
              }
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative"
              >
                <div className="glass-card rounded-3xl p-8 text-center hover-lift">
                  <div className="text-6xl font-display font-bold text-muted-foreground/20 mb-4">
                    {item.step}
                  </div>
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-finclarity-primary to-finclarity-secondary flex items-center justify-center mx-auto mb-6">
                    <item.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-muted-foreground/30" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
                Your Personal{" "}
                <span className="gradient-text">AI Financial Mentor</span>
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Ask anything about your finances in plain language. Get clear, 
                jargon-free explanations with every recommendation explained.
              </p>
              <ul className="space-y-4">
                {[
                  "Natural language conversations about your money",
                  "Personalized insights based on your spending patterns",
                  "Always explains 'why' behind every recommendation",
                  "Available 24/7, learns your preferences over time"
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="w-6 h-6 text-finclarity-success flex-shrink-0" />
                    <span className="text-lg">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
              id="ai-chat-demo"
            >
              <div className="glass-card rounded-3xl p-6 shadow-elevated-lg">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-finclarity-primary to-finclarity-secondary flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold">FinClarity AI</div>
                    <div className="text-sm text-finclarity-success flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-finclarity-success animate-pulse" />
                      Online
                    </div>
                  </div>
                </div>

                <div className="space-y-4 min-h-[280px]">
                  {userMessage && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-end"
                    >
                      <div className="bg-finclarity-primary/10 rounded-2xl rounded-br-sm px-4 py-3 max-w-[80%]">
                        <p>{userMessage}</p>
                      </div>
                    </motion.div>
                  )}
                  
                  {showTypingIndicator && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start"
                    >
                      <div className="glass rounded-2xl rounded-bl-sm px-4 py-3">
                        <div className="flex gap-1">
                          <span className="w-2 h-2 rounded-full bg-finclarity-primary animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-2 h-2 rounded-full bg-finclarity-primary animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-2 h-2 rounded-full bg-finclarity-primary animate-bounce" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    </motion.div>
                  )}
                  
                  {aiResponse && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start"
                    >
                      <div className="glass rounded-2xl rounded-bl-sm px-4 py-3 max-w-[80%]">
                        <p className="mb-2">{aiResponse}</p>
                        {aiDetails.length > 0 && (
                          <ul className="text-sm space-y-1 text-muted-foreground">
                            {aiDetails.map((detail, index) => (
                              <motion.li
                                key={index}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                              >
                                {detail}
                              </motion.li>
                            ))}
                          </ul>
                        )}
                        {aiClosing && (
                          <motion.p 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="mt-2 text-sm text-finclarity-primary font-medium"
                          >
                            {aiClosing}
                          </motion.p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <div className="flex-1 glass rounded-full px-4 py-3 text-muted-foreground text-sm">
                    Ask me anything about your finances...
                  </div>
                  <Button size="icon" className="rounded-full bg-gradient-to-r from-finclarity-primary to-finclarity-secondary">
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-finclarity-primary/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-finclarity-accent/20 rounded-full blur-2xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Currency Converter Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-30" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Global Currency <span className="gradient-text">Exchange</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real-time exchange rates for 150+ currencies worldwide
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* Currency Converter */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <CurrencyConverter />
            </motion.div>

            {/* Live Currency Rates */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <LiveCurrencyRates />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 mesh-gradient opacity-50" />
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-[3rem] p-12 md:p-16 text-center max-w-4xl mx-auto"
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Ready to Gain{" "}
              <span className="gradient-text">Financial Clarity?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Join thousands who've transformed their financial lives with AI-powered insights.
              Start free
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-finclarity-primary to-finclarity-secondary hover:opacity-90 text-white text-lg px-10 py-7 btn-glow group"
              >
                Start Here
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Link to="/budget">
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="text-lg px-10 py-7 glass hover:bg-white/10"
                >
                  Schedule a Demo
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-finclarity-primary to-finclarity-secondary flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <span className="font-display font-bold text-xl">FinClarity AI</span>
              </div>
              <p className="text-muted-foreground">
                AI-powered financial clarity for everyone. Understand your money, achieve your goals.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Integrations</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">GDPR</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              © 2024 FinClarity AI. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Twitter</a>
              <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
