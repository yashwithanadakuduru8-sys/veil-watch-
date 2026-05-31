import React from 'react';
import { Eye, Shield, Map, Activity, Bell, Compass, Volume2, ShieldAlert, Cpu } from 'lucide-react';

interface NavigationProps {
  currentTab: string;
  onChangeTab: (tab: string) => void;
  ghostMode: boolean;
  panicActive: boolean;
  privacyPulseScore: number;
}

export default function Navigation({ currentTab, onChangeTab, ghostMode, panicActive, privacyPulseScore }: NavigationProps) {
  
  const menuItems = [
    { id: 'landing', label: 'Welcome Portal', minOnly: false },
    { id: 'map', label: 'Precinct Map', minOnly: false },
    { id: 'analytics', label: 'Ethics Stats', minOnly: false },
    { id: 'privacy', label: 'Privacy Center', minOnly: false },
    { id: 'ethics', label: 'Ethics AI Auditor', minOnly: false },
    { id: 'community', label: 'Community Feed', minOnly: false },
    { id: 'market', label: 'Market & Utility', minOnly: false },
    { id: 'panic', label: 'SOS Alarm', minOnly: true }, // Highlighted separately
    { id: 'about', label: 'About Mission', minOnly: false },
  ];

  return (
    <nav className="w-full sticky top-0 bg-[#0c0f1d]/90 backdrop-blur-md border-b border-slate-800/80 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo Brand Title */}
          <div 
            onClick={() => onChangeTab('landing')}
            className="flex items-center space-x-2.5 cursor-pointer hover:opacity-85 transition-all"
          >
            <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-700 shadow-md">
              <Shield className="w-4 h-4 text-white" />
              {panicActive && (
                <span className="absolute -top-1 -right-1 flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
                </span>
              )}
            </div>
            <div>
              <span className="font-display font-bold text-base text-white tracking-wide">VeilWatch</span>
              <div className="text-[8px] text-indigo-300 font-mono tracking-wider -mt-1 uppercase">Trust Layer v1</div>
            </div>
          </div>

          {/* Desktop Navigation Links (scannable scrolling list) */}
          <div className="hidden lg:flex items-center space-x-1 font-mono text-[11px] font-semibold">
            {menuItems.filter(item => !item.minOnly).map((item) => (
              <button
                key={item.id}
                onClick={() => onChangeTab(item.id)}
                className={`px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                  currentTab === item.id
                    ? 'bg-indigo-950/70 border-indigo-700/50 text-indigo-300'
                    : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Persistent District Indicator Widgets & Controls */}
          <div className="flex items-center space-x-3">
            
            {/* Privacy indicator */}
            <div className="hidden md:flex items-center gap-2 bg-indigo-950/30 border border-indigo-900/40 px-2.5 py-1 rounded-lg text-[10px] font-mono font-medium">
              <Eye className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-slate-400">Pulse:</span>
              <span className="text-emerald-400 font-bold">{privacyPulseScore}%</span>
            </div>

            {/* Ghost Mode active status */}
            <div className={`hidden sm:flex items-center gap-1.5 border px-2.5 py-1 rounded-lg text-[10px] font-mono z-10 ${
              ghostMode 
                ? 'bg-pink-950/20 border-pink-900/40 text-pink-400 font-bold animate-pulse' 
                : 'bg-slate-900/60 border-slate-800 text-slate-500'
            }`}>
              <Compass className="w-3.5 h-3.5" />
              <span>{ghostMode ? 'Ghost: Invisible' : 'Ghost: Off'}</span>
            </div>

            {/* Trigger emergency pane quick shortcut */}
            <button
              onClick={() => onChangeTab('panic')}
              className={`px-3 py-1.5 rounded-lg border font-mono text-[11px] font-bold text-center uppercase tracking-wider transition-all flex items-center gap-1 cursor-pointer ${
                panicActive 
                  ? 'bg-pink-500 text-white border-pink-500 hover:bg-pink-650 animate-bounce' 
                  : 'bg-pink-950/30 border-pink-900/60 text-pink-400 hover:bg-pink-950/80'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              {panicActive ? 'SOS Active' : 'Panic Box'}
            </button>

          </div>

        </div>
      </div>

      {/* Mobile navigation links: Rendered under main header, horizontal scroll list for touch */}
      <div className="lg:hidden flex items-center justify-start overflow-x-auto border-t border-slate-800/60 p-2 gap-1 px-4 scrollbar-none scroll-smooth">
        {menuItems.filter(item => !item.minOnly).map((item) => (
          <button
            key={item.id}
            onClick={() => onChangeTab(item.id)}
            className={`px-3 py-1 rounded-lg text-[10px] font-mono transition-nowrap shrink-0 border whitespace-nowrap cursor-pointer ${
              currentTab === item.id
                ? 'bg-indigo-950/80 border-indigo-800 text-indigo-300 font-bold'
                : 'bg-transparent border-transparent text-slate-405 hover:text-slate-200'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

    </nav>
  );
}
