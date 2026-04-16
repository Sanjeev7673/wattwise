import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { EnergyStats } from '../types';
import { motion } from 'motion/react';
import { Sparkles, ArrowLeft } from 'lucide-react';

interface AnalyticsProps {
  stats: EnergyStats;
  onBack?: () => void;
}

const COLORS = ['#a855f7', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#6366f1', '#ec4899'];

export default function Analytics({ stats, onBack }: AnalyticsProps) {
  const chartData = stats.deviceBreakdown.map(d => ({
    name: d.deviceName,
    value: parseFloat(d.costPerMonth.toFixed(2)),
    kWh: parseFloat(d.kWhPerDay.toFixed(2))
  }));

  const topDevice = stats.deviceBreakdown[0];

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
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
            <h2 className="text-3xl font-bold text-text-primary">Consumption Analytics</h2>
            <p className="text-text-secondary">Visual breakdown of your energy footprint.</p>
          </div>
        </div>
        <div className="glass-card py-2 px-4 border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-bold flex items-center gap-2">
          <Sparkles size={14} />
          {topDevice ? `Optimizing ${topDevice.deviceName} could save ₹${(topDevice.costPerMonth * 0.2).toFixed(0)}/mo` : 'Add devices to see insights'}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card h-[400px] flex flex-col"
        >
          <h3 className="text-lg font-bold mb-6">Monthly Cost by Device (₹)</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d2d3d" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#94a3b8" 
                  fontSize={12} 
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="#94a3b8" 
                  fontSize={12} 
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `₹${value}`}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#16161e', 
                    border: '1px solid #2d2d3d',
                    borderRadius: '8px',
                    color: '#f8fafc'
                  }}
                  itemStyle={{ color: '#a855f7' }}
                />
                <Bar dataKey="value" fill="#a855f7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-card h-[400px] flex flex-col"
        >
          <h3 className="text-lg font-bold mb-6">Usage Distribution</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="kWh"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#16161e', 
                    border: '1px solid #2d2d3d',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {chartData.slice(0, 4).map((d, i) => (
              <div key={d.name} className="flex items-center gap-2 text-xs text-text-secondary">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="truncate">{d.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
