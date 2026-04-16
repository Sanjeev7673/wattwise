import { motion } from 'motion/react';
import { Zap, Coffee, Bed, Tv, Laptop, Lightbulb, Wind, ArrowLeft } from 'lucide-react';

interface TipsProps {
  onBack?: () => void;
}

export default function Tips({ onBack }: TipsProps) {
  const categories = [
    {
      title: "Kitchen Appliances",
      icon: Coffee,
      color: "text-orange-400",
      bg: "bg-orange-400/10",
      tips: [
        "Defrost your freezer regularly to improve efficiency.",
        "Keep your refrigerator at 3-5°C and freezer at -18°C.",
        "Use the right size pan for the burner to avoid heat loss.",
        "Wait until the dishwasher is full before running it."
      ]
    },
    {
      title: "Cooling & Heating",
      icon: Wind,
      color: "text-blue-400",
      bg: "bg-blue-400/10",
      tips: [
        "Set your AC to 24-26°C for the best balance of comfort and savings.",
        "Clean or replace AC filters every month.",
        "Use ceiling fans to circulate air, allowing you to raise the AC temp.",
        "Keep curtains closed during the day to block solar heat."
      ]
    },
    {
      title: "Lighting",
      icon: Lightbulb,
      color: "text-yellow-400",
      bg: "bg-yellow-400/10",
      tips: [
        "Switch all bulbs to LEDs—they use 75% less energy.",
        "Turn off lights when leaving a room, even for a few minutes.",
        "Use task lighting (like desk lamps) instead of overhead lights.",
        "Keep your light fixtures clean to maximize brightness."
      ]
    },
    {
      title: "Entertainment & Tech",
      icon: Tv,
      color: "text-purple-400",
      bg: "bg-purple-400/10",
      tips: [
        "Unplug electronics when not in use to avoid 'phantom' loads.",
        "Use power strips to easily turn off multiple devices at once.",
        "Enable 'Power Saving' mode on your TV and gaming consoles.",
        "Laptops use significantly less energy than desktop computers."
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <header className="flex items-center gap-4">
        {onBack && (
          <button 
            onClick={onBack}
            className="p-2 hover:bg-white/5 rounded-full transition-colors text-text-secondary hover:text-text-primary"
          >
            <ArrowLeft size={24} />
          </button>
        )}
        <div>
          <h2 className="text-3xl font-bold text-text-primary">Energy Saving Tips</h2>
          <p className="text-text-secondary">Simple habits that lead to big savings.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card space-y-6"
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${cat.bg} ${cat.color}`}>
                <cat.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-text-primary">{cat.title}</h3>
            </div>
            
            <ul className="space-y-4">
              {cat.tips.map((tip, j) => (
                <li key={j} className="flex gap-3 text-sm text-text-secondary leading-relaxed">
                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  {tip}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="glass-card bg-primary/5 border-primary/20 p-8 text-center space-y-4">
        <Zap className="text-primary mx-auto" size={32} />
        <h3 className="text-xl font-bold text-text-primary">Did You Know?</h3>
        <p className="text-text-secondary max-w-2xl mx-auto italic">
          "Phantom loads—energy consumed by devices while they are switched off but still plugged in—can 
          account for as much as 10% of your monthly electricity bill."
        </p>
      </div>
    </div>
  );
}
