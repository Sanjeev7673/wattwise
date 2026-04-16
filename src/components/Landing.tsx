import { motion } from 'motion/react';
import { Zap, ShieldCheck, TrendingDown, ArrowRight, Sparkles } from 'lucide-react';

interface LandingProps {
  onGetStarted: () => void;
}

export default function Landing({ onGetStarted }: LandingProps) {
  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[128px] animate-pulse delay-700" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold uppercase tracking-widest">
            <Sparkles size={16} />
            The Future of Energy Management
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter text-text-primary leading-[0.9]">
            Analyze. Optimize. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Save Energy.</span>
          </h1>
          
          <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
            WattWise AI helps you understand your home's energy footprint and provides 
            intelligent, personalized insights to reduce your bills without specialized hardware.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <button 
              onClick={onGetStarted}
              className="btn-primary px-8 py-4 text-lg rounded-2xl flex items-center gap-2 group"
            >
              Get Started Now
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 text-lg font-bold text-text-secondary hover:text-text-primary transition-colors">
              Watch Demo
            </button>
          </div>
        </motion.div>
      </section>

      {/* Problem Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-4xl font-bold text-text-primary">Why Energy Analysis Matters?</h2>
          <p className="text-text-secondary leading-relaxed">
            Most households waste up to 30% of their energy without even knowing it. 
            Hidden "vampire" loads, inefficient appliances, and poor usage habits 
            add up to thousands of rupees in unnecessary costs every year.
          </p>
          <div className="space-y-4">
            {[
              "Rising electricity costs globally",
              "Environmental impact of high consumption",
              "Lack of visibility into appliance-wise usage"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 text-text-primary font-medium">
                <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <ShieldCheck size={14} />
                </div>
                {item}
              </div>
            ))}
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-white/5"
        >
          <div className="space-y-6">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs text-text-secondary uppercase font-bold mb-1">Average Savings</p>
                <p className="text-4xl font-bold text-emerald-400">₹1,200/mo</p>
              </div>
              <TrendingDown size={48} className="text-emerald-400 opacity-50" />
            </div>
            <div className="h-32 flex items-end gap-2">
              {[40, 70, 45, 90, 65, 80, 100].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  className="flex-1 bg-primary/40 rounded-t-lg"
                />
              ))}
            </div>
            <p className="text-xs text-text-secondary text-center italic">
              "WattWise AI identified my old refrigerator was consuming 40% more than it should."
            </p>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl mx-auto px-4 space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-bold text-text-primary">Intelligent Features</h2>
          <p className="text-text-secondary max-w-xl mx-auto">
            Everything you need to take control of your home's energy consumption.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "AI Room Scanner",
              desc: "Just snap a photo of your room and our AI identifies all appliances automatically.",
              icon: Zap,
              color: "text-primary",
              bg: "bg-primary/10"
            },
            {
              title: "Smart Analytics",
              desc: "Visual breakdowns of your energy footprint with daily and monthly insights.",
              icon: TrendingDown,
              color: "text-accent",
              bg: "bg-accent/10"
            },
            {
              title: "AI Advisor",
              desc: "Chat with our AI to get personalized tips and optimization strategies.",
              icon: Sparkles,
              color: "text-emerald-400",
              bg: "bg-emerald-400/10"
            }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card hover:border-primary/30 transition-all group"
            >
              <div className={`w-12 h-12 rounded-2xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-3">{feature.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
