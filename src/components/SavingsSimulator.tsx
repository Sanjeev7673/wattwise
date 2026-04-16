import { useState, useMemo } from 'react';
import { Device, EnergyStats } from '../types';
import { DEFAULT_UNIT_RATE } from '../constants';
import { motion } from 'motion/react';
import { Calculator, TrendingDown, ArrowRight, Zap } from 'lucide-react';

interface SavingsSimulatorProps {
  devices: Device[];
  stats: EnergyStats;
}

export default function SavingsSimulator({ devices, stats }: SavingsSimulatorProps) {
  const [adjustments, setAdjustments] = useState<Record<string, number>>({});

  const simulatedStats = useMemo(() => {
    const simulatedDevices = devices.map(d => ({
      ...d,
      hoursPerDay: adjustments[d.id] !== undefined ? adjustments[d.id] : d.hoursPerDay
    }));

    const totalKWhPerDay = simulatedDevices.reduce((acc, d) => acc + (d.powerWatts * d.hoursPerDay) / 1000, 0);
    const totalKWhPerMonth = totalKWhPerDay * 30;
    const totalCostPerMonth = totalKWhPerMonth * DEFAULT_UNIT_RATE;

    return {
      totalKWhPerMonth,
      totalCostPerMonth,
      savings: stats.totalCostPerMonth - totalCostPerMonth
    };
  }, [devices, adjustments, stats.totalCostPerMonth]);

  const handleSliderChange = (id: string, value: number) => {
    setAdjustments(prev => ({ ...prev, [id]: value }));
  };

  return (
    <div className="space-y-6">
      <header>
        <h3 className="text-xl font-bold text-text-primary flex items-center gap-2">
          <Calculator className="text-primary" size={24} />
          Savings Simulator
        </h3>
        <p className="text-sm text-text-secondary">Adjust your daily usage to see potential monthly savings.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-card space-y-6 max-h-[500px] overflow-y-auto pr-2">
          {devices.map((device) => (
            <div key={device.id} className="space-y-3 p-4 bg-surface-hover rounded-xl border border-border/50">
              <div className="flex justify-between items-center">
                <span className="font-medium text-text-primary">{device.name}</span>
                <span className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                  {adjustments[device.id] !== undefined ? adjustments[device.id] : device.hoursPerDay}h/day
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="24"
                step="0.5"
                value={adjustments[device.id] !== undefined ? adjustments[device.id] : device.hoursPerDay}
                onChange={(e) => handleSliderChange(device.id, parseFloat(e.target.value))}
                className="w-full h-1.5 bg-background rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="flex justify-between text-[10px] text-text-secondary uppercase tracking-wider">
                <span>0h</span>
                <span>12h</span>
                <span>24h</span>
              </div>
            </div>
          ))}
          {devices.length === 0 && (
            <p className="text-center text-text-secondary py-8 italic">Add devices to start simulating.</p>
          )}
        </div>

        <div className="space-y-4">
          <div className="glass-card bg-primary/5 border-primary/20 relative overflow-hidden">
            <div className="absolute -right-4 -top-4 text-primary/10 rotate-12">
              <TrendingDown size={120} />
            </div>
            <h4 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Simulated Impact</h4>
            <div className="space-y-4 relative z-10">
              <div className="flex justify-between items-center">
                <span className="text-text-secondary text-sm">New Monthly Bill</span>
                <span className="text-2xl font-bold text-text-primary">₹{simulatedStats.totalCostPerMonth.toFixed(0)}</span>
              </div>
              <div className="flex justify-between items-center text-emerald-400">
                <span className="text-sm font-medium">Potential Savings</span>
                <span className="text-2xl font-bold">₹{Math.max(0, simulatedStats.savings).toFixed(0)}</span>
              </div>
            </div>
          </div>

          <div className="glass-card border-white/5">
            <h4 className="text-sm font-bold text-text-primary mb-4">Comparison</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Current Usage</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono">{stats.totalKWhPerMonth.toFixed(1)}</span>
                  <span className="text-xs text-text-secondary">kWh</span>
                </div>
              </div>
              <div className="flex justify-center py-1">
                <ArrowRight className="text-text-secondary rotate-90 lg:rotate-0" size={16} />
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">Simulated Usage</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-primary">{simulatedStats.totalKWhPerMonth.toFixed(1)}</span>
                  <span className="text-xs text-text-secondary">kWh</span>
                </div>
              </div>
            </div>
          </div>

          {simulatedStats.savings > 0 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-3 text-emerald-400"
            >
              <Zap size={20} />
              <p className="text-xs font-medium">
                Great! These changes would reduce your carbon footprint by approximately {(simulatedStats.savings * 0.8).toFixed(1)}kg of CO2 per month.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
