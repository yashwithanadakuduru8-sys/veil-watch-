import React from 'react';
import { Shield, Sparkles, AlertTriangle, Eye, Users, FileText, Cpu, MapPin } from 'lucide-react';

export default function AboutMission() {
  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 py-6">
      
      {/* Narrative Section Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-indigo-950/60 border border-indigo-805/40 px-3 py-1.5 rounded-full">
          <Sparkles className="w-4.5 h-4.5 text-pink-400" />
          <span className="text-[10px] font-mono tracking-widest uppercase text-indigo-300">College Startup Narrative</span>
        </div>
        
        <h2 className="text-3xl font-display font-bold text-white tracking-tight">The Core Philosophy of VeilWatch</h2>
        
        <p className="text-xs sm:text-sm text-slate-350 leading-relaxed font-sans mt-2">
          "Mass Surveillance vs Public Safety" has long been treated as a zero-sum game. You can either protect public streets by watching everyone, or protect individual liberty by turning cameras off. 
          <span className="text-indigo-400 font-semibold block mt-1.5 font-display text-base text-center">We refuse that dichotomy.</span>
        </p>
      </div>

      {/* Main Core Elements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        
        <div className="p-6 glass-panel rounded-xl border border-slate-800/60 space-y-3">
          <div className="p-2.5 bg-indigo-950/80 rounded-lg w-fit border border-indigo-800/50 text-indigo-400">
            <Shield className="w-5 h-5" />
          </div>
          <h4 className="text-base font-display font-semibold text-white">The "Trust Layer" Concept</h4>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            VeilWatch introduces an ethical middleware layer between camera nodes and municipal databases. Footage is automatically converted into non-identifying skeletal abstractions. No raw biometric records are compiled, which makes corporate or state surveillance stalking physically impossible.
          </p>
        </div>

        <div className="p-6 glass-panel rounded-xl border border-slate-800/60 space-y-3">
          <div className="p-2.5 bg-pink-950/80 rounded-lg w-fit border border-pink-850 text-pink-400">
            <Users className="w-5 h-5" />
          </div>
          <h4 className="text-base font-display font-semibold text-white">Consensual Emergency Override</h4>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            In standard conditions, security devices remain on absolute Ghost Mode (completely blurred raw coordinates). When a resident files an active SOS panic alarm, consent vectors authorize localized transient feed overlays. This lets dispatch respond efficiently without spying on nearby properties.
          </p>
        </div>

        <div className="p-6 glass-panel rounded-xl border border-slate-800/60 space-y-3">
          <div className="p-2.5 bg-amber-955/20 rounded-lg w-fit border border-amber-800/50 text-amber-400">
            <Cpu className="w-5 h-5" />
          </div>
          <h4 className="text-base font-display font-semibold text-white">Decentralized Voting Channels</h4>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            CCTV cameras cannot be permanently activated without localized consent. Residents participate in cryptographically-signed quadratic consensus votes to authorize camera hours and location parameters. This protects public safety while restoring local self-determination to neighborhoods.
          </p>
        </div>

        <div className="p-6 glass-panel rounded-xl border border-slate-800/60 space-y-3">
          <div className="p-2.5 bg-indigo-900/30 rounded-lg w-fit border border-indigo-700/40 text-slate-300">
            <FileText className="w-5 h-5" />
          </div>
          <h4 className="text-base font-display font-semibold text-white">Digital Rights Ledger</h4>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            Every citizen has an un-alienable right to know who is watching them. The platform maintains a zero-knowledge transparency index ledger. Citizens can download their personal tracking report anytime, showing raw footage deletion success.
          </p>
        </div>

      </div>

      {/* Meet the Team segment - essential human elements for hackathon prototype vibe */}
      <div className="glass-panel p-6 rounded-xl border border-slate-800/60 space-y-4">
        <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
          <MapPin className="w-4.5 h-4.5 text-pink-450" />
          Collegiate Development Team
        </h4>
        <p className="text-xs text-slate-350 leading-relaxed font-sans">
          This system was prototyped over 48 hours for the national CivicTech Hackathon by three computer science sophomore students from District 09:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {[
            { name: 'Yash Sharma', role: 'Full-Stack Express API Architect', task: 'Engineered the Gemini API critiquing pipeline and spatial coordinate databases.' },
            { name: 'Anika Roy', role: 'Biometric AI & Shader Engineer', task: 'Designed the client-side Canvas pixel-mask and 3D wireframe mesh simulations.' },
            { name: 'Devon Carter', role: 'UX & Product Lead Designer', task: 'Crafted the soft 3D visual language, typography pairing, and responsive glassmorphism menus.' }
          ].map((student, idx) => (
            <div key={idx} className="p-4 bg-slate-900/50 border border-slate-850 rounded-lg space-y-1">
              <div className="text-white font-display font-semibold text-xs">{student.name}</div>
              <div className="text-[10px] text-indigo-400 font-mono">{student.role}</div>
              <p className="text-[10px] text-slate-400 font-sans mt-2 leading-relaxed">{student.task}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
