import { Zap, IndianRupee, TrendingUp, AlertTriangle, Clock, BarChart3, Sparkles, Trophy, CheckCircle2, X } from 'lucide-react';
import { EnergyStats, Device } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import SavingsSimulator from './SavingsSimulator';

interface DashboardProps {
  stats: EnergyStats;
  devices: Device[];
  aiSummary?: string | null;
  isAnalyzing?: boolean;
  showSuccess?: boolean;
  onDismissSuccess?: () => void;
}

export default function Dashboard({ stats, devices, aiSummary, isAnalyzing, showSuccess, onDismissSuccess }: DashboardProps) {
  // Dynamic Energy Score: 100 - (usage factor)
  // Base usage of 150kWh is "good" (100 score). Every 5kWh above 150 reduces score by 1.
  const energyScore = Math.max(0, Math.min(100, Math.round(100 - (Math.max(0, stats.totalKWhPerMonth - 150) / 5))));
  
  const scoreColor = energyScore > 80 ? 'text-emerald-400' : energyScore > 50 ? 'text-yellow-400' : 'text-red-400';
  const scoreBg = energyScore > 80 ? 'bg-emerald-400/10' : energyScore > 50 ? 'bg-yellow-400/10' : 'bg-red-400/10';

  const cards = [
    {
      title: "Total Monthly Usage",
      value: `${stats.totalKWhPerMonth.toFixed(1)} kWh`,
      sub: "Estimated consumption",
      icon: Zap,
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      title: "Estimated Bill",
      value: `₹${stats.totalCostPerMonth.toLocaleString()}`,
      sub: "Based on ₹6/unit",
      icon: IndianRupee,
      color: "text-accent",
      bg: "bg-accent/10"
    },
    {
      title: "Energy Score",
      value: `${energyScore}/100`,
      sub: energyScore > 80 ? "Excellent efficiency!" : energyScore > 50 ? "Room for improvement" : "High consumption alert",
      icon: Trophy,
      color: scoreColor,
      bg: scoreBg
    }
  ];

  const isHighUsage = stats.totalKWhPerMonth > 300;
  const topDevice = stats.deviceBreakdown[0];

  // Humanized Greeting
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good Morning! ☀️" : hour < 18 ? "Good Afternoon! ☕" : "Good Evening! 🌙";
  
  const humanMessage = aiSummary 
    ? "Your home is ready! Here's your energy overview 👇"
    : isHighUsage 
      ? "Hey! Your home is working a bit extra today 😅. Maybe check the AC?"
      : stats.totalKWhPerMonth > 0 
        ? "Good job! You're keeping your energy usage in check ⚡."
        : "Ready to start tracking your energy footprint? 🌿";

  const achievements = [
    { id: 'setup', label: 'Setup Complete', icon: CheckCircle2, unlocked: devices.length > 0 },
    { id: 'analysis', label: 'AI Analysis Done', icon: Sparkles, unlocked: !!aiSummary },
    { id: 'efficient', label: 'Eco Warrior', icon: Zap, unlocked: energyScore > 85 },
  ];

  return (
    <div className="space-y-8 relative">
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-8 right-8 z-[100] bg-emerald-500 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-white/20"
          >
            <div className="bg-white/20 p-2 rounded-full">
              <Trophy size={24} />
            </div>
            <div>
              <h4 className="font-bold">Your home is ready! 🎉</h4>
              <p className="text-sm opacity-90">Explore your insights and AI tips below.</p>
            </div>
            <button onClick={onDismissSuccess} className="hover:bg-white/10 p-1 rounded-lg transition-colors">
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-text-primary">{greeting}</h2>
          <p className="text-text-secondary mt-1">{humanMessage}</p>
        </div>
      </header>

      {aiSummary && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card bg-gradient-to-r from-primary/20 via-primary/5 to-accent/10 border-primary/30 relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Sparkles size={80} />
          </div>
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-3 text-primary">
              <div className="p-2 bg-primary/20 rounded-lg">
                <Sparkles size={20} />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-widest">Smart AI Analysis</h3>
            </div>
            <div className="text-text-primary leading-relaxed whitespace-pre-line">
              {aiSummary}
            </div>
            <div className="pt-2 flex items-center gap-2 text-emerald-400 text-sm font-bold">
              <IndianRupee size={16} />
              Potential Savings Detected!
            </div>
          </div>
        </motion.div>
      )}

      {isAnalyzing && !aiSummary && (
        <div className="glass-card flex items-center justify-center py-12 gap-4 text-primary">
          <Sparkles className="animate-pulse" />
          <span className="font-bold animate-pulse">WattWise AI is analyzing your home...</span>
        </div>
      )}

      {isHighUsage && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center gap-4 text-red-400"
        >
          <AlertTriangle className="flex-shrink-0" />
          <p className="text-sm font-medium">
            High Usage Alert: Your monthly consumption is projected to exceed 300 kWh. Consider optimizing your {topDevice?.deviceName}.
          </p>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-xl ${card.bg} ${card.color}`}>
                <card.icon size={24} />
              </div>
              <span className="text-xs font-mono text-text-secondary">LIVE</span>
            </div>
            <h3 className="text-text-secondary text-sm font-medium mb-1">{card.title}</h3>
            <div className="text-2xl font-bold text-text-primary mb-1">{card.value}</div>
            <p className="text-xs text-text-secondary">{card.sub}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card">
          <SavingsSimulator devices={devices} stats={stats} />
        </div>

        <div className="space-y-6">
          <div className="glass-card">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <BarChart3 className="text-primary" size={20} />
              Quick Insights
            </h3>
            <div className="space-y-4">
              {stats.deviceBreakdown.slice(0, 3).map((device) => (
                <div key={device.deviceId} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-primary font-medium">{device.deviceName}</span>
                    <span className="text-text-secondary">{device.percentage.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 bg-background rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${device.percentage}%` }}
                      className="h-full bg-primary"
                    />
                  </div>
                </div>
              ))}
              {stats.deviceBreakdown.length === 0 && (
                <p className="text-text-secondary text-sm italic">No devices added yet.</p>
              )}
            </div>
          </div>

          <div className="glass-card">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <Trophy className="text-accent" size={20} />
              Achievements
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {achievements.map((achievement) => (
                <div 
                  key={achievement.id}
                  className={`flex flex-col items-center gap-2 p-2 rounded-xl border transition-all ${
                    achievement.unlocked 
                      ? 'bg-accent/10 border-accent/30 text-accent' 
                      : 'bg-white/5 border-white/10 text-text-secondary opacity-40'
                  }`}
                  title={achievement.label}
                >
                  <achievement.icon size={20} />
                  <span className="text-[10px] font-bold text-center leading-tight uppercase tracking-tighter">
                    {achievement.label.split(' ')[0]}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card bg-gradient-to-br from-primary/20 to-transparent border-primary/20">
            <div className="flex items-center gap-2 text-primary mb-3">
              <Sparkles size={18} />
              <h4 className="text-sm font-bold uppercase tracking-widest">AI Tip</h4>
            </div>
            <p className="text-xs text-text-secondary leading-relaxed italic">
              "Your {topDevice?.deviceName || 'devices'} are consuming the most energy. Reducing usage by just 30 mins daily could save you ₹{(stats.totalCostPerMonth * 0.05).toFixed(0)} this month!"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
