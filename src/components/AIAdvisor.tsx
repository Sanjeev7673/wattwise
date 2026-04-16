import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, User, Bot, Zap, Info, MessageSquare, ArrowLeft } from 'lucide-react';
import { Message, EnergyStats, Device } from '../types';
import { GoogleGenAI } from '@google/genai';
import { motion, AnimatePresence } from 'motion/react';

interface AIAdvisorProps {
  stats: EnergyStats;
  devices: Device[];
  initialAnalysis?: string | null;
  onBack?: () => void;
}

export default function AIAdvisor({ stats, devices, initialAnalysis, onBack }: AIAdvisorProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          id: '1',
          text: initialAnalysis || "Hey there! I'm WattWise AI. ⚡ I've analyzed your home energy data. Want to see how we can save some money today?",
          sender: 'ai',
          timestamp: Date.now()
        }
      ]);
    }
  }, [initialAnalysis, messages.length]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const deviceContext = devices.map(d => `${d.name} (${d.powerWatts}W, ${d.hoursPerDay}h/day)`).join(', ');
      const topDevice = stats.deviceBreakdown[0];
      
      const prompt = `
        You are WattWise AI, a friendly, human-like energy advisor. 
        User Context:
        - Devices: ${deviceContext}
        - Total Monthly Cost: ₹${stats.totalCostPerMonth.toFixed(0)}
        - Most consuming device: ${topDevice?.deviceName} (₹${topDevice?.costPerMonth.toFixed(0)}/mo)
        
        User Question: ${text}
        
        Guidelines:
        - Keep responses short, helpful, and conversational.
        - Use emojis occasionally (⚡, 💡, 💰, 😊).
        - If they ask for analysis, highlight the highest consuming device and give 2 specific optimization tips like "Reduce ${topDevice?.deviceName} by 1 hour to save ₹X".
        - Be encouraging about their energy-saving journey.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: response.text || "I'm sorry, I hit a snag. Can you try that again?",
        sender: 'ai',
        timestamp: Date.now()
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        text: "Oops! My brain is a bit fuzzy right now. Check your connection or API key! 😅",
        sender: 'ai',
        timestamp: Date.now()
      }]);
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    { label: "Analyze my usage", icon: <Zap size={14} /> },
    { label: "How to save ₹500?", icon: <Info size={14} /> },
    { label: "Top energy wasters", icon: <Bot size={14} /> },
  ];

  return (
    <div className="h-[calc(100vh-120px)] flex flex-col space-y-4">
      <header className="flex justify-between items-center">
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
            <h2 className="text-3xl font-bold text-text-primary flex items-center gap-3">
              AI Energy Advisor <Sparkles className="text-primary" />
            </h2>
            <p className="text-text-secondary">Personalized tips to shrink your bill and footprint.</p>
          </div>
        </div>
      </header>

      <div className="flex-1 glass-card flex flex-col overflow-hidden p-0 border-white/5">
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
        >
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg ${
                    msg.sender === 'user' ? 'bg-primary/20 text-primary border border-primary/30' : 'bg-accent/20 text-accent border border-accent/30'
                  }`}>
                    {msg.sender === 'user' ? <User size={20} /> : <Bot size={20} />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                    msg.sender === 'user' 
                      ? 'bg-primary text-white rounded-tr-none' 
                      : 'bg-surface-hover text-text-primary border border-border rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {loading && (
            <div className="flex justify-start">
              <div className="flex gap-3">
                <div className="w-9 h-9 rounded-xl bg-accent/20 text-accent flex items-center justify-center border border-accent/30">
                  <Bot size={20} />
                </div>
                <div className="bg-surface-hover p-4 rounded-2xl rounded-tl-none border border-border">
                  <div className="flex gap-1">
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-accent rounded-full" />
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-accent rounded-full" />
                    <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-accent rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-border bg-surface/30 backdrop-blur-sm">
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2 no-scrollbar">
            {quickActions.map((action) => (
              <button 
                key={action.label}
                onClick={() => handleSend(action.label)}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-text-secondary whitespace-nowrap hover:bg-primary/10 hover:border-primary/30 hover:text-primary transition-all flex items-center gap-2"
              >
                {action.icon} {action.label}
              </button>
            ))}
          </div>
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(input); }}
            className="flex gap-2"
          >
            <div className="relative flex-1">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask WattWise..."
                className="input-field w-full pr-12 py-3"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary">
                <MessageSquare size={18} />
              </div>
            </div>
            <button 
              type="submit" 
              disabled={loading || !input.trim()}
              className="btn-primary p-3 rounded-xl aspect-square flex items-center justify-center"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
