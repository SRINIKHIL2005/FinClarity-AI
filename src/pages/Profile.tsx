import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Shield, 
  Bell, 
  Palette, 
  LogOut,
  Camera,
  Edit,
  Save,
  X,
  Brain,
  ArrowLeft,
  Lock,
  CreditCard,
  Settings,
  CheckCircle2,
  AlertCircle,
  TrendingUp
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BudgetNavigation } from "@/components/budget/BudgetNavigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { useCurrency } from "@/contexts/CurrencyContext";

const Profile = () => {
  const navigate = useNavigate();
  const { currency, currencySymbol } = useCurrency();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    joinDate: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
    avatarUrl: "",
  });

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    budgetWarnings: true,
    goalReminders: true,
    weeklyReports: false,
    monthlyInsights: true,
  });

  const [preferences, setPreferences] = useState({
    currency: currency,
    language: "English",
    dateFormat: "DD/MM/YYYY",
    startOfWeek: "Monday",
  });

  const [stats, setStats] = useState({
    totalTransactions: 0,
    totalSpent: 0,
    goalsCompleted: 0,
    savingsRate: 0,
  });

  useEffect(() => {
    // Update preferences when currency changes
    setPreferences(prev => ({ ...prev, currency: currency }));
  }, [currency]);

  useEffect(() => {
    // Load user profile from localStorage
    const savedProfile = localStorage.getItem('userProfile');
    if (savedProfile) {
      try {
        setProfileData(JSON.parse(savedProfile));
      } catch (error) {
        console.error('Failed to load profile:', error);
      }
    }
    
    // Load user stats from localStorage
    const expenses = JSON.parse(localStorage.getItem("expenses") || "[]");
    const goals = JSON.parse(localStorage.getItem("budget-goals") || "[]");
    
    const totalSpent = expenses.reduce((sum: number, exp: any) => sum + parseFloat(exp.amount || 0), 0);
    const completedGoals = goals.filter((g: any) => g.progress >= 100).length;

    setStats({
      totalTransactions: expenses.length,
      totalSpent,
      goalsCompleted: completedGoals,
      savingsRate: expenses.length > 0 && goals.length > 0 ? Math.round((completedGoals / goals.length) * 100) : 0,
    });
  }, []);

  const handleSave = () => {
    setIsEditing(false);
    localStorage.setItem('userProfile', JSON.stringify(profileData));
    toast.success("Profile updated successfully!");
  };

  const handleLogout = () => {
    toast.success("Logged out successfully");
    setTimeout(() => navigate("/signin"), 1000);
  };

  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase();
  };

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
                <User className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-display font-bold gradient-text">My Profile</h1>
                <p className="text-xs text-muted-foreground">Manage your account</p>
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
      <main className="relative z-10 container mx-auto px-4 py-6 pb-20">
        <div className="max-w-6xl mx-auto space-y-6">
          {/* Profile Header Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="glass-card border-2">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row items-center gap-6">
                  {/* Avatar */}
                  <div className="relative group">
                    <Avatar className="w-24 h-24 sm:w-32 sm:h-32 border-4 border-primary/20">
                      <AvatarImage src={profileData.avatarUrl} />
                      <AvatarFallback className="text-2xl font-bold bg-gradient-to-br from-finclarity-primary to-finclarity-secondary text-white">
                        {getInitials(profileData.name)}
                      </AvatarFallback>
                    </Avatar>
                    <button className="absolute bottom-0 right-0 p-2 rounded-full bg-primary text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Info */}
                  <div className="flex-1 text-center sm:text-left">
                    <h2 className="text-2xl sm:text-3xl font-display font-bold mb-2">{profileData.name}</h2>
                    <p className="text-muted-foreground mb-4">{profileData.email}</p>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>Joined {profileData.joinDate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-finclarity-success" />
                        <span className="text-finclarity-success">Verified</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    {isEditing ? (
                      <>
                        <Button onClick={handleSave} size="sm" className="bg-gradient-to-r from-finclarity-success to-finclarity-accent">
                          <Save className="w-4 h-4 mr-2" />
                          Save
                        </Button>
                        <Button onClick={() => setIsEditing(false)} size="sm" variant="outline">
                          <X className="w-4 h-4" />
                        </Button>
                      </>
                    ) : (
                      <Button onClick={() => setIsEditing(true)} size="sm" variant="outline">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Profile
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-finclarity-primary/10">
                    <CreditCard className="w-5 h-5 text-finclarity-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.totalTransactions}</p>
                    <p className="text-xs text-muted-foreground">Transactions</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-finclarity-warning/10">
                    <Brain className="w-5 h-5 text-finclarity-warning" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{currencySymbol}{stats.totalSpent.toFixed(0)}</p>
                    <p className="text-xs text-muted-foreground">Total Spent</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-finclarity-success/10">
                    <CheckCircle2 className="w-5 h-5 text-finclarity-success" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.goalsCompleted}</p>
                    <p className="text-xs text-muted-foreground">Goals Achieved</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-finclarity-accent/10">
                    <TrendingUp className="w-5 h-5 text-finclarity-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{stats.savingsRate}%</p>
                    <p className="text-xs text-muted-foreground">Savings Rate</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Tabs Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Tabs defaultValue="personal" className="w-full">
              <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 glass-card p-1">
                <TabsTrigger value="personal">Personal</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="preferences">Preferences</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
              </TabsList>

              {/* Personal Info */}
              <TabsContent value="personal">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Update your personal details</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="name"
                            value={profileData.name}
                            onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                            disabled={!isEditing}
                            className="pl-10"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="email"
                            type="email"
                            value={profileData.email}
                            onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                            disabled={!isEditing}
                            className="pl-10"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="phone"
                            value={profileData.phone}
                            onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                            disabled={!isEditing}
                            className="pl-10"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="location">Location</Label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <Input
                            id="location"
                            value={profileData.location}
                            onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                            disabled={!isEditing}
                            className="pl-10"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Notifications */}
              <TabsContent value="notifications">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Notification Settings</CardTitle>
                    <CardDescription>Manage how you receive updates</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Email Alerts</Label>
                        <p className="text-sm text-muted-foreground">Receive important updates via email</p>
                      </div>
                      <Switch
                        checked={notifications.emailAlerts}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, emailAlerts: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Budget Warnings</Label>
                        <p className="text-sm text-muted-foreground">Get notified when approaching limits</p>
                      </div>
                      <Switch
                        checked={notifications.budgetWarnings}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, budgetWarnings: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Goal Reminders</Label>
                        <p className="text-sm text-muted-foreground">Reminders for your financial goals</p>
                      </div>
                      <Switch
                        checked={notifications.goalReminders}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, goalReminders: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Weekly Reports</Label>
                        <p className="text-sm text-muted-foreground">Summary of your weekly spending</p>
                      </div>
                      <Switch
                        checked={notifications.weeklyReports}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, weeklyReports: checked })}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Monthly Insights</Label>
                        <p className="text-sm text-muted-foreground">AI-powered monthly financial insights</p>
                      </div>
                      <Switch
                        checked={notifications.monthlyInsights}
                        onCheckedChange={(checked) => setNotifications({ ...notifications, monthlyInsights: checked })}
                      />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Preferences */}
              <TabsContent value="preferences">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>App Preferences</CardTitle>
                    <CardDescription>Customize your experience</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="currency">Currency</Label>
                        <Input id="currency" value={preferences.currency} disabled />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="language">Language</Label>
                        <Input id="language" value={preferences.language} disabled />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="dateFormat">Date Format</Label>
                        <Input id="dateFormat" value={preferences.dateFormat} disabled />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="startOfWeek">Start of Week</Label>
                        <Input id="startOfWeek" value={preferences.startOfWeek} disabled />
                      </div>
                    </div>

                    <div className="pt-4">
                      <div className="flex items-center justify-between p-4 glass-card rounded-lg">
                        <div className="flex items-center gap-3">
                          <Palette className="w-5 h-5 text-finclarity-primary" />
                          <div>
                            <Label>Theme</Label>
                            <p className="text-sm text-muted-foreground">Switch between light and dark mode</p>
                          </div>
                        </div>
                        <ThemeToggle />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Security */}
              <TabsContent value="security">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Security Settings</CardTitle>
                    <CardDescription>Manage your account security</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 glass-card rounded-lg border border-finclarity-success/20">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-finclarity-success mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-finclarity-success mb-1">Account Verified</h4>
                          <p className="text-sm text-muted-foreground">Your identity has been verified with KYC</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start">
                        <Lock className="w-4 h-4 mr-2" />
                        Change Password
                      </Button>

                      <Button variant="outline" className="w-full justify-start">
                        <Shield className="w-4 h-4 mr-2" />
                        Two-Factor Authentication
                      </Button>

                      <Button variant="outline" className="w-full justify-start">
                        <Settings className="w-4 h-4 mr-2" />
                        Privacy Settings
                      </Button>
                    </div>

                    <div className="pt-4 mt-4 border-t">
                      <Button 
                        variant="destructive" 
                        className="w-full"
                        onClick={handleLogout}
                      >
                        <LogOut className="w-4 h-4 mr-2" />
                        Log Out
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
