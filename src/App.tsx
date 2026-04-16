/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import DeviceInput from './components/DeviceInput';
import Analytics from './components/Analytics';
import AIAdvisor from './components/AIAdvisor';
import Profile from './components/Profile';
import PresetSelector from './components/PresetSelector';
import RoomScanner from './components/RoomScanner';
import Auth from './components/Auth';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Device, EnergyStats, View } from './types';
import { DEFAULT_UNIT_RATE, HOME_PRESETS } from './constants';
import { db } from './firebase';
import { collection, query, where, onSnapshot, addDoc, deleteDoc, doc, writeBatch } from 'firebase/firestore';
import { GoogleGenAI, Type } from '@google/genai';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2 } from 'lucide-react';

import Landing from './components/Landing';
import Tips from './components/Tips';
import About from './components/About';

function AppContent() {
  const { user, loading: authLoading } = useAuth();
  const [currentView, setCurrentView] = useState<View>('home');
  const [devices, setDevices] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [showScanner, setShowScanner] = useState(false);

  useEffect(() => {
    if (!user) {
      setDevices([]);
      setLoading(false);
      return;
    }

    const q = query(collection(db, 'devices'), where('uid', '==', user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const deviceList = snapshot.docs.map(doc => ({
        ...doc.data(),
        id: doc.id
      })) as Device[];
      setDevices(deviceList);
      
      // If no devices and not on home/about/tips, go to onboarding
      if (deviceList.length === 0 && !loading && !['home', 'about', 'tips'].includes(currentView)) {
        setCurrentView('onboarding');
      } else if (deviceList.length > 0 && currentView === 'onboarding') {
        setCurrentView('dashboard');
        setOnboardingComplete(true);
      }
      
      // Auto-trigger AI if devices exist but no summary
      if (deviceList.length > 0 && !aiSummary && !isAnalyzing) {
        triggerAIAnalysis(deviceList);
      }
      
      setLoading(false);
    });

    return unsubscribe;
  }, [user, loading, currentView, aiSummary, isAnalyzing]);

  const triggerAIAnalysis = async (currentDevices: Device[]) => {
    if (currentDevices.length === 0) return;
    setIsAnalyzing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const deviceContext = currentDevices.map(d => `${d.name} (${d.powerWatts}W, ${d.hoursPerDay}h/day)`).join(', ');
      
      const prompt = `
        Analyze these home devices: ${deviceContext}.
        1. Identify the highest consuming device.
        2. Suggest 3 specific ways to reduce usage.
        3. Estimate monthly savings in INR (₹) if tips are followed.
        Keep it short, human-like, and encouraging. Use emojis.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      setAiSummary(response.text || null);
    } catch (error) {
      console.error("AI Analysis Error:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleScanRoom = async (base64Image: string) => {
    if (!user) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      
      const prompt = `
        Analyze this image of a room and identify all electrical appliances/devices.
        For each device, provide:
        1. Name of the device.
        2. Estimated power consumption in Watts (typical for that device).
        3. Typical usage hours per day.
        4. Category (Kitchen, Living, Bedroom, etc.)
        
        Also, provide a "roomAnalysis" string that gives 2-3 specific solutions for reducing electricity usage based on the devices seen in this specific room.
        
        Return the data as a JSON object with keys: "devices" (array of objects) and "roomAnalysis" (string).
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          { inlineData: { mimeType: "image/jpeg", data: base64Image } },
          { text: prompt }
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              devices: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    powerWatts: { type: Type.NUMBER },
                    hoursPerDay: { type: Type.NUMBER },
                    category: { type: Type.STRING }
                  },
                  required: ["name", "powerWatts", "hoursPerDay", "category"]
                }
              },
              roomAnalysis: { type: Type.STRING }
            },
            required: ["devices", "roomAnalysis"]
          }
        }
      });

      const result = JSON.parse(response.text || "{}");
      const detectedDevices = result.devices || [];
      
      if (detectedDevices.length > 0) {
        const batch = writeBatch(db);
        for (const d of detectedDevices) {
          const newDocRef = doc(collection(db, 'devices'));
          batch.set(newDocRef, {
            ...d,
            uid: user.uid,
            createdAt: new Date().toISOString()
          });
        }
        await batch.commit();
        if (result.roomAnalysis) {
          setAiSummary(result.roomAnalysis);
        }
        setShowScanner(false);
        setCurrentView('dashboard');
      }
    } catch (error) {
      console.error("Room Scan Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPreset = async (presetId: string) => {
    if (!user) return;
    setLoading(true);
    const preset = HOME_PRESETS.find(p => p.id === presetId);
    if (!preset) return;

    try {
      const batch = writeBatch(db);
      const devicesToAdd = preset.devices.map(d => ({
        ...d,
        uid: user.uid,
        createdAt: new Date().toISOString()
      }));

      for (const d of devicesToAdd) {
        const newDocRef = doc(collection(db, 'devices'));
        batch.set(newDocRef, d);
      }

      await batch.commit();
      
      // Trigger AI analysis immediately
      const tempDevices = devicesToAdd as Device[];
      triggerAIAnalysis(tempDevices);
      setCurrentView('dashboard');
    } catch (error) {
      console.error("Error applying preset:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickSetup = () => {
    handleSelectPreset('2bhk');
  };

  const stats = useMemo<EnergyStats>(() => {
    const totalKWhPerDay = devices.reduce((acc, d) => acc + (d.powerWatts * d.hoursPerDay) / 1000, 0);
    const totalKWhPerMonth = totalKWhPerDay * 30;
    const totalCostPerMonth = totalKWhPerMonth * DEFAULT_UNIT_RATE;

    const deviceBreakdown = devices.map(d => {
      const kWhPerDay = (d.powerWatts * d.hoursPerDay) / 1000;
      const costPerMonth = kWhPerDay * 30 * DEFAULT_UNIT_RATE;
      return {
        deviceId: d.id,
        deviceName: d.name,
        kWhPerDay,
        costPerMonth,
        percentage: totalKWhPerDay > 0 ? (kWhPerDay / totalKWhPerDay) * 100 : 0
      };
    }).sort((a, b) => b.costPerMonth - a.costPerMonth);

    return {
      totalKWhPerDay,
      totalKWhPerMonth,
      totalCostPerMonth,
      deviceBreakdown
    };
  }, [devices]);

  const handleAddDevice = async (device: Omit<Device, 'id' | 'uid' | 'createdAt'>) => {
    if (!user) return;
    try {
      await addDoc(collection(db, 'devices'), {
        ...device,
        uid: user.uid,
        createdAt: new Date().toISOString()
      });
    } catch (error) {
      console.error("Error adding device:", error);
    }
  };

  const handleRemoveDevice = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'devices', id));
    } catch (error) {
      console.error("Error removing device:", error);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={48} />
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Landing onGetStarted={() => setCurrentView(devices.length > 0 ? 'dashboard' : 'onboarding')} />;
      case 'dashboard':
        return (
          <Dashboard 
            stats={stats} 
            devices={devices} 
            aiSummary={aiSummary} 
            isAnalyzing={isAnalyzing} 
            showSuccess={onboardingComplete}
            onDismissSuccess={() => setOnboardingComplete(false)}
          />
        );
      case 'onboarding':
        return <PresetSelector onSelect={handleSelectPreset} onQuickSetup={handleQuickSetup} onScanRoom={() => setCurrentView('scanner')} loading={loading} />;
      case 'scanner':
        return <RoomScanner onScan={handleScanRoom} loading={loading} onBack={() => setCurrentView('dashboard')} />;
      case 'input':
        return <DeviceInput devices={devices} onAddDevice={handleAddDevice} onRemoveDevice={handleRemoveDevice} onBack={() => setCurrentView('dashboard')} />;
      case 'analytics':
        return <Analytics stats={stats} onBack={() => setCurrentView('dashboard')} />;
      case 'advisor':
        return <AIAdvisor stats={stats} devices={devices} initialAnalysis={aiSummary} onBack={() => setCurrentView('dashboard')} />;
      case 'tips':
        return <Tips onBack={() => setCurrentView('dashboard')} />;
      case 'about':
        return <About onBack={() => setCurrentView('dashboard')} />;
      case 'profile':
        return <Profile stats={stats} devices={devices} onBack={() => setCurrentView('dashboard')} />;
      default:
        return <Landing onGetStarted={() => setCurrentView(devices.length > 0 ? 'dashboard' : 'onboarding')} />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} hasDevices={devices.length > 0} />
      
      <main className="flex-1 ml-64 p-8 lg:p-12 max-w-7xl mx-auto w-full">
        {loading && currentView === 'onboarding' ? (
          <div className="h-full flex flex-col items-center justify-center space-y-4">
            <Loader2 className="animate-spin text-primary" size={48} />
            <p className="text-xl font-bold text-text-primary animate-pulse">Setting up your home...</p>
            <p className="text-text-secondary">We're configuring your devices and preparing your dashboard.</p>
          </div>
        ) : loading ? (
          <div className="h-full flex items-center justify-center">
            <Loader2 className="animate-spin text-primary" size={32} />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
