import { useState, FormEvent, useRef, ChangeEvent } from 'react';
import { Plus, Trash2, Zap, Clock, Tag, ArrowLeft, Upload, FileJson, AlertCircle } from 'lucide-react';
import { Device } from '../types';
import { DEVICE_CATEGORIES, COMMON_DEVICES } from '../constants';
import { motion, AnimatePresence } from 'motion/react';

interface DeviceInputProps {
  devices: Device[];
  onAddDevice: (device: Omit<Device, 'id' | 'uid' | 'createdAt'>) => void;
  onRemoveDevice: (id: string) => void;
  onBack?: () => void;
}

export default function DeviceInput({ devices, onAddDevice, onRemoveDevice, onBack }: DeviceInputProps) {
  const [name, setName] = useState('');
  const [watts, setWatts] = useState<number>(0);
  const [hours, setHours] = useState<number>(0);
  const [category, setCategory] = useState(DEVICE_CATEGORIES[0]);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    
    if (!name.trim()) {
      setError("Please enter a device name.");
      return;
    }
    if (watts <= 0) {
      setError("Power rating must be greater than 0.");
      return;
    }
    if (hours <= 0 || hours > 24) {
      setError("Usage hours must be between 0 and 24.");
      return;
    }

    onAddDevice({
      name,
      powerWatts: watts,
      hoursPerDay: hours,
      category
    });

    setName('');
    setWatts(0);
    setHours(0);
  };

  const handleCsvUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const csv = event.target?.result as string;
        const lines = csv.split('\n');
        const headers = lines[0].split(',');
        
        // Basic CSV parsing (name,watts,hours,category)
        for (let i = 1; i < lines.length; i++) {
          const row = lines[i].split(',');
          if (row.length >= 3) {
            onAddDevice({
              name: row[0].trim(),
              powerWatts: parseFloat(row[1]),
              hoursPerDay: parseFloat(row[2]),
              category: row[3]?.trim() || 'Other'
            });
          }
        }
      } catch (err) {
        setError("Failed to parse CSV. Ensure format is: name,watts,hours,category");
      }
    };
    reader.readAsText(file);
  };

  const selectCommon = (device: typeof COMMON_DEVICES[0]) => {
    setName(device.name);
    setWatts(device.watts);
    setCategory(device.category);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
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
            <h2 className="text-3xl font-bold text-text-primary">Device Inventory</h2>
            <p className="text-text-secondary">Add and manage your household appliances.</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-card bg-primary/5 border-primary/20 space-y-4 md:col-span-2">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <FileJson className="text-primary" size={20} /> Current Bill Reference
            </h3>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex-1 w-full space-y-2">
                <label className="text-xs font-bold text-text-secondary uppercase">Your Last Monthly Bill (₹)</label>
                <input 
                  type="number" 
                  placeholder="e.g. 2500" 
                  className="input-field w-full"
                />
              </div>
              <p className="text-xs text-text-secondary sm:max-w-[200px]">
                Enter your last bill amount to compare with our AI estimations.
              </p>
            </div>
          </div>

          <form onSubmit={handleAdd} className="glass-card space-y-6 md:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                  <Tag size={16} /> Device Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Ceiling Fan"
                  className="input-field w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                  <Zap size={16} /> Power Rating (Watts)
                </label>
                <input
                  type="number"
                  value={watts || ''}
                  onChange={(e) => setWatts(Number(e.target.value))}
                  placeholder="e.g. 75"
                  className="input-field w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                  <Clock size={16} /> Usage Hours/Day
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={hours || ''}
                  onChange={(e) => setHours(Number(e.target.value))}
                  placeholder="e.g. 8"
                  className="input-field w-full"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-text-secondary flex items-center gap-2">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="input-field w-full"
                >
                  {DEVICE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-2 text-red-400 text-sm"
              >
                <AlertCircle size={16} />
                {error}
              </motion.div>
            )}

            <div className="flex flex-col sm:flex-row gap-4">
              <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2">
                <Plus size={20} /> Add Device
              </button>
              <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-6 py-3 rounded-2xl bg-white/5 border border-white/10 text-text-primary hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <Upload size={20} /> Upload CSV
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleCsvUpload} 
                accept=".csv" 
                className="hidden" 
              />
            </div>
          </form>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold">Current Devices ({devices.length})</h3>
          <div className="grid grid-cols-1 gap-4">
            <AnimatePresence mode="popLayout">
              {devices.map((device) => (
                <motion.div
                  key={device.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="glass-card flex items-center justify-between py-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary">
                      <Zap size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-text-primary">{device.name}</h4>
                      <p className="text-xs text-text-secondary">
                        {device.powerWatts}W • {device.hoursPerDay}h/day • {device.category}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveDevice(device.id)}
                    className="p-2 text-text-secondary hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
            {devices.length === 0 && (
              <div className="text-center py-12 glass-card border-dashed">
                <p className="text-text-secondary">No devices added yet. Start by adding one above.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-lg font-bold">Quick Add</h3>
        <div className="grid grid-cols-1 gap-3">
          {COMMON_DEVICES.map((device) => (
            <button
              key={device.name}
              onClick={() => selectCommon(device)}
              className="glass-card p-4 text-left hover:border-primary/30 transition-all flex items-center justify-between group"
            >
              <div>
                <p className="font-bold text-sm text-text-primary group-hover:text-primary transition-colors">
                  {device.name}
                </p>
                <p className="text-xs text-text-secondary">{device.watts}W</p>
              </div>
              <Plus size={16} className="text-text-secondary group-hover:text-primary transition-colors" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
