import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Upload, X, Sparkles, Loader2, CheckCircle2, ArrowLeft } from 'lucide-react';

interface RoomScannerProps {
  onScan: (base64Image: string) => Promise<void>;
  loading?: boolean;
  onBack?: () => void;
}

export default function RoomScanner({ onScan, loading, onBack }: RoomScannerProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = async () => {
    if (!preview) return;
    // Remove the data:image/jpeg;base64, part
    const base64Data = preview.split(',')[1];
    await onScan(base64Data);
  };

  const clearPreview = () => {
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="glass-card p-8 max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-2 relative">
        {onBack && (
          <button 
            onClick={onBack}
            className="absolute left-0 top-0 p-2 hover:bg-white/5 rounded-full transition-colors text-text-secondary hover:text-text-primary"
          >
            <ArrowLeft size={24} />
          </button>
        )}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
          <Sparkles size={14} />
          AI Room Scanner
        </div>
        <h2 className="text-2xl font-bold text-text-primary">Scan Your Room</h2>
        <p className="text-text-secondary text-sm">
          Take a photo of your room, and WattWise AI will identify devices and provide instant energy-saving solutions.
        </p>
      </div>

      <div className="relative aspect-video rounded-2xl border-2 border-dashed border-border overflow-hidden bg-background/50 flex flex-col items-center justify-center group">
        <AnimatePresence mode="wait">
          {preview ? (
            <motion.div
              key="preview"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0"
            >
              <img src={preview} alt="Room Preview" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={clearPreview}
                  className="p-3 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4 p-8 text-center"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <Camera size={32} />
              </div>
              <div className="space-y-1">
                <p className="font-bold text-text-primary">Capture or Upload</p>
                <p className="text-xs text-text-secondary">PNG, JPG up to 10MB</p>
              </div>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="btn-primary px-6 py-2 rounded-xl flex items-center gap-2 text-sm"
              >
                <Upload size={16} /> Choose Image
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <input 
          type="file" 
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          capture="environment"
          className="hidden"
        />
      </div>

      <div className="pt-4">
        <button
          onClick={handleScan}
          disabled={!preview || loading}
          className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 text-lg font-bold transition-all ${
            preview && !loading
              ? 'bg-primary text-white shadow-lg shadow-primary/20 hover:scale-[1.02]'
              : 'bg-white/5 text-text-secondary cursor-not-allowed'
          }`}
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={24} />
              AI is analyzing your room...
            </>
          ) : (
            <>
              <Sparkles size={24} />
              Analyze Room
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-4">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <CheckCircle2 size={16} />
          </div>
          <p className="text-[10px] text-text-secondary font-medium">Identify Devices</p>
        </div>
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <CheckCircle2 size={16} />
          </div>
          <p className="text-[10px] text-text-secondary font-medium">Estimate Power</p>
        </div>
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
            <CheckCircle2 size={16} />
          </div>
          <p className="text-[10px] text-text-secondary font-medium">Auto-Add to App</p>
        </div>
      </div>
    </div>
  );
}
