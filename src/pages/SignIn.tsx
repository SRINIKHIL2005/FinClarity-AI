import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, Mail, Lock, ArrowLeft, TrendingUp, DollarSign, PiggyBank, Wallet } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [welcomeText, setWelcomeText] = useState("");
  const [captchaCode, setCaptchaCode] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");
  const [coins, setCoins] = useState(3);
  const [revealedDigits, setRevealedDigits] = useState<boolean[]>([false, false, false]);
  const navigate = useNavigate();
  const { toast } = useToast();

  const fullWelcomeText = "Welcome Back! Ready to take control of your finances?";

  // Generate captcha code on mount
  useEffect(() => {
    const code = Math.floor(100 + Math.random() * 900).toString();
    setCaptchaCode(code);
  }, []);

  // Typing animation for welcome message
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullWelcomeText.length) {
        setWelcomeText(fullWelcomeText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 40);

    return () => clearInterval(interval);
  }, []);

  const revealDigit = (index: number) => {
    if (coins > 0 && !revealedDigits[index]) {
      setCoins(coins - 1);
      const newRevealed = [...revealedDigits];
      newRevealed[index] = true;
      setRevealedDigits(newRevealed);
      
      toast({
        title: "Digit Revealed!",
        description: `You have ${coins - 1} coins left`,
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Verify captcha
    if (userCaptcha !== captchaCode) {
      toast({
        title: "Verification Failed",
        description: "Please enter the correct code from the coin game.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    // Simulate authentication
    setTimeout(() => {
      toast({
        title: "Welcome back!",
        description: "You have successfully signed in.",
      });
      setIsLoading(false);
      navigate("/budget");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-finclarity-primary/5 via-background to-finclarity-secondary/5 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Enhanced Background Animation */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-br from-finclarity-primary/30 to-finclarity-secondary/20 rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-tl from-finclarity-accent/30 to-finclarity-purple/20 rounded-full blur-3xl" 
        />

        {/* Floating Money Icons */}
        <motion.div
          animate={{ y: [0, -25, 0], x: [0, 15, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[20%] left-[10%] w-14 h-14 rounded-2xl glass-card flex items-center justify-center"
        >
          <DollarSign className="w-7 h-7 text-finclarity-success" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, -10, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute top-[15%] right-[15%] w-12 h-12 rounded-xl glass-card flex items-center justify-center"
        >
          <TrendingUp className="w-6 h-6 text-finclarity-primary" />
        </motion.div>
        <motion.div
          animate={{ y: [0, -18, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-[25%] left-[15%] w-16 h-16 rounded-2xl glass-card flex items-center justify-center"
        >
          <PiggyBank className="w-8 h-8 text-finclarity-accent" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 22, 0], x: [0, 12, 0], rotate: [0, -6, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          className="absolute bottom-[30%] right-[12%] w-14 h-14 rounded-xl glass-card flex items-center justify-center"
        >
          <Wallet className="w-7 h-7 text-finclarity-secondary" />
        </motion.div>
      </div>

      {/* Back to Home */}
      <Link 
        to="/" 
        className="absolute top-8 left-8 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors z-10 glass-card px-4 py-2 rounded-full"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>

      <div className="w-full max-w-6xl mx-auto relative z-10 grid lg:grid-cols-2 gap-8 items-start px-4 pt-8">
        {/* Left Side - Welcome Message Animation */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="hidden lg:flex flex-col gap-6"
        >
          {/* Animated Welcome Card */}
          <div className="glass-card rounded-3xl p-8 backdrop-blur-xl border-2 border-white/20">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 200 }}
              className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-finclarity-primary to-finclarity-secondary flex items-center justify-center"
            >
              <Sparkles className="w-10 h-10 text-white" />
            </motion.div>
            
            <h2 className="font-display text-4xl font-bold text-center mb-4 bg-gradient-to-r from-finclarity-primary via-finclarity-secondary to-finclarity-accent bg-clip-text text-transparent min-h-[120px]">
              {welcomeText}
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-0.5 h-8 bg-finclarity-primary ml-2"
              />
            </h2>
          </div>

          {/* Coin Flip Captcha Game */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="glass-card rounded-3xl p-6 backdrop-blur-xl border-2 border-white/20"
          >
            <h3 className="font-display text-xl font-bold text-center mb-4 bg-gradient-to-r from-finclarity-accent to-finclarity-success bg-clip-text text-transparent">
              🎮 Coin Flip Verification
            </h3>
            <p className="text-sm text-muted-foreground text-center mb-4">
              Flip coins to reveal the 3-digit code. You have {coins} coins left!
            </p>

            {/* Code Display */}
            <div className="flex justify-center gap-3 mb-6">
              {captchaCode.split('').map((digit, index) => (
                <motion.button
                  key={index}
                  onClick={() => revealDigit(index)}
                  disabled={revealedDigits[index] || coins === 0}
                  whileHover={{ scale: revealedDigits[index] ? 1 : 1.1 }}
                  whileTap={{ scale: revealedDigits[index] ? 1 : 0.9 }}
                  className={`w-16 h-20 rounded-xl font-display text-3xl font-bold flex items-center justify-center transition-all ${
                    revealedDigits[index]
                      ? 'bg-gradient-to-br from-finclarity-success to-finclarity-accent text-white shadow-lg'
                      : 'glass-card border-2 border-finclarity-primary/30 cursor-pointer hover:border-finclarity-primary'
                  }`}
                >
                  {revealedDigits[index] ? (
                    <motion.span
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      {digit}
                    </motion.span>
                  ) : (
                    <Sparkles className="w-6 h-6 text-finclarity-primary/50" />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Coins Display */}
            <div className="flex justify-center gap-2 mb-4">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    rotate: i < coins ? [0, 360] : 0,
                    scale: i < coins ? 1 : 0.7,
                    opacity: i < coins ? 1 : 0.3
                  }}
                  transition={{ 
                    rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                    scale: { duration: 0.3 },
                    opacity: { duration: 0.3 }
                  }}
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    i < coins
                      ? 'bg-gradient-to-br from-finclarity-warning to-finclarity-accent shadow-lg'
                      : 'bg-gray-600'
                  }`}
                >
                  <span className="text-white font-bold text-lg">💰</span>
                </motion.div>
              ))}
            </div>

            <p className="text-xs text-center text-muted-foreground">
              {revealedDigits.every(d => d) 
                ? "✨ All digits revealed! Enter the code below." 
                : "Click on the boxes to reveal digits"}
            </p>
          </motion.div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="w-full max-w-md mx-auto lg:mx-0"
        >
        <div className="glass-card rounded-3xl p-8 md:p-10 backdrop-blur-xl border-2 border-white/20 shadow-2xl">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <img src="/favicon.ico" alt="FinClarity Logo" className="w-12 h-12 object-contain rounded-full" />
            <div className="flex flex-col">
              <span className="font-display font-bold text-2xl bg-gradient-to-r from-finclarity-primary via-finclarity-secondary to-finclarity-accent bg-clip-text text-transparent">FinClarity</span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wide">Your Dreams Are The Future</span>
            </div>
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl font-bold mb-2 bg-gradient-to-r from-finclarity-primary to-finclarity-secondary bg-clip-text text-transparent">
              Welcome Back
            </h1>
            <p className="text-muted-foreground">Access your financial dashboard</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address
              </Label>
              <div className="relative group">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-finclarity-primary transition-colors" />
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-12 border-2 focus:border-finclarity-primary transition-colors"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-medium">
                  Password
                </Label>
                <Link to="#" className="text-sm text-finclarity-primary hover:underline hover:text-finclarity-secondary transition-colors">
                  Forgot password?
                </Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-finclarity-primary transition-colors" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 h-12 border-2 focus:border-finclarity-primary transition-colors"
                  required
                />
              </div>
            </div>

            {/* Captcha Code Input */}
            <div className="space-y-2">
              <Label htmlFor="captcha" className="text-sm font-medium flex items-center gap-2">
                Verification Code
                <span className="text-finclarity-accent text-xs">(from coin game)</span>
              </Label>
              <div className="relative group">
                <Sparkles className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-finclarity-accent transition-colors" />
                <Input
                  id="captcha"
                  type="text"
                  maxLength={3}
                  placeholder="Enter 3-digit code"
                  value={userCaptcha}
                  onChange={(e) => setUserCaptcha(e.target.value.replace(/\D/g, ''))}
                  className="pl-10 h-12 border-2 focus:border-finclarity-accent transition-colors text-center text-lg font-bold tracking-widest"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-gradient-to-r from-finclarity-primary to-finclarity-secondary hover:opacity-90 text-white font-medium btn-glow shadow-lg hover:shadow-xl transition-all"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  />
                  Signing in...
                </span>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-3 text-muted-foreground">Or continue with</span>
            </div>
          </div>

          {/* Social Sign In */}
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-12 hover:bg-finclarity-primary/10 hover:border-finclarity-primary transition-all">
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Google
            </Button>
            <Button variant="outline" className="h-12 hover:bg-finclarity-secondary/10 hover:border-finclarity-secondary transition-all">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
              </svg>
              GitHub
            </Button>
          </div>

          {/* Sign Up Link */}
          <p className="text-center text-sm text-muted-foreground mt-8">
            Don't have an account?{" "}
            <Link to="/signup" className="text-finclarity-primary hover:text-finclarity-secondary hover:underline font-medium transition-colors">
              Sign up for free
            </Link>
          </p>
        </div>
      </motion.div>
      </div>
    </div>
  );
};

export default SignIn;
