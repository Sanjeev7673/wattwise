import { motion } from 'motion/react';
import { HOME_PRESETS } from '../constants';
import { Sparkles, Zap, ArrowRight } from 'lucide-react';

interface PresetSelectorProps {
  onSelect: (presetId: string) => void;
  onQuickSetup: () => void;
  onScanRoom: () => void;
  loading?: boolean;
}

export default function PresetSelector({ onSelect, onQuickSetup, onScanRoom, loading }: PresetSelectorProps) {
  return (
    <div className="max-w-4xl mx-auto space-y-12 py-12">
      <div className="text-center space-y-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-widest"
        >
          <Sparkles size={16} />
          Smart Onboarding
        </motion.div>
        <h1 className="text-4xl md:text-5xl font-bold text-text-primary tracking-tight">
          Let’s set up your home in seconds ⚡
        </h1>
        <p className="text-text-secondary text-lg max-w-2xl mx-auto">
          Choose a preset, scan your room with AI, or use our quick setup to get started instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onScanRoom}
          disabled={loading}
          className="glass-card group text-left hover:border-primary/50 transition-all duration-300 relative overflow-hidden bg-gradient-to-br from-primary/10 to-transparent"
        >
          <div className="absolute -right-4 -top-4 text-6xl opacity-10 group-hover:opacity-20 transition-opacity">
            📸
          </div>
          <div className="text-4xl mb-6">📸</div>
          <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
            Scan Room with AI
          </h3>
          <p className="text-sm text-text-secondary mb-6 leading-relaxed">
            Take a photo of your room and let AI identify all your devices automatically.
          </p>
          <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest">
            Try AI Scan <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onQuickSetup}
          disabled={loading}
          className="glass-card group text-left hover:border-accent/50 transition-all duration-300 relative overflow-hidden bg-gradient-to-br from-accent/10 to-transparent"
        >
          <div className="absolute -right-4 -top-4 text-6xl opacity-10 group-hover:opacity-20 transition-opacity">
            ⚡
          </div>
          <div className="text-4xl mb-6">⚡</div>
          <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-accent transition-colors">
            Quick Setup (2BHK)
          </h3>
          <p className="text-sm text-text-secondary mb-6 leading-relaxed">
            Instantly load a standard 2BHK setup with common appliances.
          </p>
          <div className="flex items-center gap-2 text-xs font-bold text-accent uppercase tracking-widest">
            Instant Start <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </motion.button>
      </div>

      <div className="flex flex-col items-center gap-6 pt-8">
        <div className="flex items-center gap-4 w-full max-w-md">
          <div className="h-px bg-border flex-1" />
          <span className="text-xs font-bold text-text-secondary uppercase tracking-widest">OR CHOOSE PRESET</span>
          <div className="h-px bg-border flex-1" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {HOME_PRESETS.map((preset, i) => (
            <motion.button
              key={preset.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => onSelect(preset.id)}
              disabled={loading}
              className="glass-card group text-left hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute -right-4 -top-4 text-6xl opacity-10 group-hover:opacity-20 transition-opacity grayscale group-hover:grayscale-0">
                {preset.icon}
              </div>
              <div className="text-4xl mb-6">{preset.icon}</div>
              <h3 className="text-xl font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
                {preset.name}
              </h3>
              <p className="text-sm text-text-secondary mb-6 leading-relaxed">
                {preset.description}
              </p>
              <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest">
                Select <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
