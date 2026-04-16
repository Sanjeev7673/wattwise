import { LayoutDashboard, PlusCircle, BarChart3, MessageSquare, User, Zap, LogOut } from 'lucide-react';
import { View } from '../types';
import { auth } from '../firebase';
import { signOut } from 'firebase/auth';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
  hasDevices: boolean;
}

export default function Sidebar({ currentView, onViewChange, hasDevices }: SidebarProps) {
  const menuItems = [
    { id: 'home', label: 'Home', icon: LayoutDashboard, requiresDevices: false },
    { id: 'dashboard', label: 'Dashboard', icon: Zap, requiresDevices: false },
    { id: 'input', label: 'Input/Data', icon: PlusCircle, requiresDevices: false },
    { id: 'advisor', label: 'AI Insights', icon: MessageSquare, requiresDevices: true },
    { id: 'tips', label: 'Energy Tips', icon: BarChart3, requiresDevices: false },
    { id: 'about', label: 'About', icon: User, requiresDevices: false },
  ] as const;

  return (
    <aside className="w-64 h-screen bg-surface border-r border-border flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/30">
          <Zap className="text-white w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold tracking-tight text-text-primary">
          WattWise <span className="text-primary">AI</span>
        </h1>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isDisabled = item.requiresDevices && !hasDevices;
          
          return (
            <div
              key={item.id}
              onClick={() => !isDisabled && onViewChange(item.id)}
              className={`nav-item ${currentView === item.id ? 'active' : ''} ${isDisabled ? 'opacity-40 cursor-not-allowed grayscale' : ''}`}
              title={isDisabled ? 'Add devices to unlock this feature' : ''}
            >
              <Icon size={20} />
              <span className="font-medium">{item.label}</span>
              {isDisabled && (
                <div className="ml-auto">
                  <Zap size={12} className="text-text-secondary" />
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="p-6 border-t border-border space-y-4">
        <div className="bg-primary/5 rounded-xl p-4 border border-primary/10">
          <p className="text-xs text-text-secondary uppercase tracking-wider font-bold mb-1">Eco Mode</p>
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-primary">Optimized</span>
            <div className="w-10 h-5 bg-primary rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
            </div>
          </div>
        </div>
        
        <button 
          onClick={() => signOut(auth)}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-text-secondary hover:text-red-400 hover:bg-red-500/5 transition-all"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
