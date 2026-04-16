import { useAuth } from '../contexts/AuthContext';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';
import { User, Mail, Calendar, Zap, TrendingDown, Award, LogOut, ShieldCheck, ArrowLeft } from 'lucide-react';
import { EnergyStats, Device } from '../types';
import { motion } from 'motion/react';

interface ProfileProps {
  stats: EnergyStats;
  devices: Device[];
  onBack?: () => void;
}

export default function Profile({ stats, devices, onBack }: ProfileProps) {
  const { profile } = useAuth();

  const handleLogout = () => {
    signOut(auth);
  };

  if (!profile) return null;

  // Dynamic Score Calculation (Consistent with Dashboard)
  const energyScore = Math.max(0, Math.min(100, Math.round(100 - (Math.max(0, stats.totalKWhPerMonth - 150) / 5))));
  const improvement = energyScore > 75 ? '↑' : '↓';

  const stats_items = [
    { label: 'Total Usage', value: `${stats.totalKWhPerMonth.toFixed(1)} kWh`, icon: Zap, color: 'text-primary' },
    { label: 'Monthly Savings', value: `₹${profile.totalSavings || 0}`, icon: TrendingDown, color: 'text-green-400' },
    { label: 'Device Count', value: devices.length, icon: ShieldCheck, color: 'text-accent' },
    { label: 'Energy Score', value: `${energyScore}/100`, icon: Award, color: energyScore > 75 ? 'text-green-400' : 'text-yellow-400' },
  ];

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-start">
        <div className="flex items-center gap-4">
          {onBack && (
            <button 
              onClick={onBack}
              className="p-2 hover:bg-white/5 rounded-full transition-colors text-text-secondary hover:text-text-primary"
            >
              <ArrowLeft size={24} />
            </button>
          )}
          <div>
            <h2 className="text-3xl font-bold text-text-primary">User Profile</h2>
            <p className="text-text-secondary">Manage your account and view your achievements.</p>
          </div>
        </div>
        <button 
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-all"
        >
          <LogOut size={18} /> Sign Out
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-card text-center py-10">
            <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-primary/30">
              <User size={48} className="text-primary" />
            </div>
            <h3 className="text-xl font-bold text-text-primary">{profile.displayName}</h3>
            <p className="text-text-secondary text-sm mb-6">{profile.email}</p>
            
            <div className="space-y-3 text-left px-4">
              <div className="flex items-center gap-3 text-sm text-text-secondary">
                <Mail size={16} /> {profile.email}
              </div>
              <div className="flex items-center gap-3 text-sm text-text-secondary">
                <Calendar size={16} /> Joined {new Date(profile.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>

          <div className="glass-card">
            <h4 className="font-bold mb-4 flex items-center gap-2">
              <Award className="text-yellow-400" size={20} /> Your Milestones
            </h4>
            <div className="space-y-4">
              <div className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${energyScore > 80 ? 'bg-green-400/10 border-green-400/20 text-green-400' : 'bg-surface-hover border-border opacity-50'}`}>
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                  <Zap size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold">Eco Warrior 🌿</p>
                  <p className="text-xs opacity-70">{energyScore > 80 ? 'You are a legend!' : 'Keep saving to unlock'}</p>
                </div>
              </div>
              <div className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${devices.length >= 5 ? 'bg-primary/10 border-primary/20 text-primary' : 'bg-surface-hover border-border opacity-50'}`}>
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center">
                  <Award size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold">Power Master ⚡</p>
                  <p className="text-xs opacity-70">{devices.length >= 5 ? '5+ devices tracked!' : 'Track 5 devices to unlock'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            {stats_items.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="glass-card"
              >
                <div className={`p-2 rounded-lg bg-surface-hover w-fit mb-3 ${item.color}`}>
                  <item.icon size={20} />
                </div>
                <p className="text-xs text-text-secondary uppercase tracking-wider font-bold mb-1">{item.label}</p>
                <p className="text-2xl font-bold text-text-primary">{item.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="glass-card">
            <h4 className="font-bold mb-6">Energy Efficiency Score</h4>
            <div className="relative h-4 bg-background rounded-full overflow-hidden mb-4">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${energyScore}%` }}
                className="h-full bg-gradient-to-r from-red-500 via-yellow-500 to-green-500"
              />
            </div>
            <div className="flex justify-between text-xs text-text-secondary font-bold">
              <span>POOR</span>
              <span>AVERAGE</span>
              <span>EXCELLENT</span>
            </div>
            <p className="mt-6 text-sm text-text-secondary leading-relaxed italic">
              "Hey {profile.displayName}! Your score of {energyScore} is {energyScore > 80 ? 'fantastic' : 'a great start'}. {energyScore > 80 ? 'You are saving the planet 🌍' : 'Let\'s try to reach 85 next month! ⚡'}"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
