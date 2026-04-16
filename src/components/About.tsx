import { motion } from 'motion/react';
import { Info, ShieldCheck, Heart, Zap, ArrowLeft } from 'lucide-react';

interface AboutProps {
  onBack?: () => void;
}

export default function About({ onBack }: AboutProps) {
  return (
    <div className="space-y-12 max-w-4xl mx-auto">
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
          <h2 className="text-3xl font-bold text-text-primary">About WattWise AI</h2>
          <p className="text-text-secondary">Empowering households with intelligent energy insights.</p>
        </div>
      </header>

      <section className="glass-card p-10 space-y-8">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-text-primary flex items-center gap-3">
            <Zap className="text-primary" /> Our Mission
          </h3>
          <p className="text-text-secondary leading-relaxed text-lg">
            WattWise AI was born from a simple observation: most people want to save energy and reduce their 
            carbon footprint, but they lack the tools to understand where their electricity is actually going. 
            Smart meters are expensive and hard to install, so we built an AI-powered alternative that 
            requires nothing more than your smartphone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-border">
          <div className="space-y-3">
            <h4 className="font-bold text-text-primary flex items-center gap-2">
              <ShieldCheck className="text-emerald-400" size={18} /> Privacy First
            </h4>
            <p className="text-sm text-text-secondary">
              Your data is yours. We use local processing and secure cloud storage to ensure your 
              home's information remains private and protected.
            </p>
          </div>
          <div className="space-y-3">
            <h4 className="font-bold text-text-primary flex items-center gap-2">
              <Heart className="text-red-400" size={18} /> Community Driven
            </h4>
            <p className="text-sm text-text-secondary">
              We're constantly updating our AI models based on real-world usage patterns to provide 
              the most accurate estimations for every region.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h3 className="text-2xl font-bold text-text-primary text-center">How It Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { step: "01", title: "Input Data", desc: "Add your appliances manually or use our AI Room Scanner." },
            { step: "02", title: "AI Analysis", desc: "Our models estimate consumption based on power ratings and usage." },
            { step: "03", title: "Get Insights", desc: "Receive personalized tips and see your potential monthly savings." }
          ].map((item, i) => (
            <div key={i} className="glass-card p-6 space-y-4 relative overflow-hidden">
              <span className="absolute -right-2 -top-4 text-6xl font-black text-primary/5">{item.step}</span>
              <h4 className="font-bold text-text-primary relative z-10">{item.title}</h4>
              <p className="text-sm text-text-secondary relative z-10">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center py-12 text-text-secondary text-sm">
        <p>© 2026 WattWise AI. Built with ❤️ for a greener planet.</p>
      </footer>
    </div>
  );
}
