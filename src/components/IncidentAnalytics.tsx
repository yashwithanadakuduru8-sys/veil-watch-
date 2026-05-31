import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell, PieChart, Pie, Legend } from 'recharts';
import { Activity, ShieldAlert, Sparkles, TrendingUp, CheckCircle, RotateCcw } from 'lucide-react';

export default function IncidentAnalytics() {
  // Mock statistic indices for realistic startup look
  const timelineData = [
    { hour: '00:00', trustIndex: 82, anonymizationRate: 98, alarmsProcessed: 12 },
    { hour: '04:00', trustIndex: 84, anonymizationRate: 99, alarmsProcessed: 8 },
    { hour: '08:00', trustIndex: 86, anonymizationRate: 97, alarmsProcessed: 24 },
    { hour: '12:00', trustIndex: 85, anonymizationRate: 98, alarmsProcessed: 32 },
    { hour: '16:00', trustIndex: 88, anonymizationRate: 99, alarmsProcessed: 18 },
    { hour: '20:00', trustIndex: 91, anonymizationRate: 100, alarmsProcessed: 15 },
  ];

  const categoryFrequency = [
    { type: 'Crowd Bottlenecks', count: 42, color: '#818cf8', percentage: 38 },
    { type: 'Suspicious Hazards', count: 28, color: '#f59e0b', percentage: 25 },
    { type: 'Temporary Requests', count: 18, color: '#a5b4fc', percentage: 16 },
    { type: 'Emergency SOS Signals', count: 23, color: '#ec4899', percentage: 21 },
  ];

  const deletionRatio = [
    { name: 'Automatically Deleted (<60s)', value: 1420 },
    { name: 'Secured Ephemeral Retention', value: 84 },
    { name: 'Warrant Access Reveal', value: 2 },
  ];

  const COLORS_DELETION = ['rgba(34, 197, 94, 0.7)', 'rgba(129, 140, 248, 0.7)', 'rgba(236, 72, 153, 0.7)'];

  return (
    <div className="w-full space-y-6">
      
      {/* Overview Cards row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="glass-panel p-5 rounded-xl border border-slate-800/60 flex items-center gap-4">
          <div className="p-3 bg-indigo-900/30 text-indigo-300 rounded-lg">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">District Trust Score</div>
            <div className="text-2xl font-display font-semibold text-white">88.4 / 100</div>
            <div className="text-[10px] text-emerald-400 font-mono flex items-center gap-1 mt-0.5">
              <TrendingUp className="w-3 h-3" /> +2.4% over 24h
            </div>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-xl border border-slate-800/60 flex items-center gap-4">
          <div className="p-3 bg-emerald-950/30 text-emerald-400 rounded-lg">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">Footage Deletion Success</div>
            <div className="text-2xl font-display font-semibold text-white">99.86%</div>
            <div className="text-[10px] text-slate-500 font-mono flex items-center gap-1 mt-0.5">
              <RotateCcw className="w-3 h-3" /> Automatic purge 60s
            </div>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-xl border border-slate-800/60 flex items-center gap-4">
          <div className="p-3 bg-pink-950/30 text-pink-400 rounded-lg">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">Active SOS Overrides</div>
            <div className="text-2xl font-display font-semibold text-white">01 Active</div>
            <div className="text-[10px] text-pink-400 font-mono flex items-center gap-1 mt-0.5 font-bold">
              Expires in 8 Mins
            </div>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-xl border border-slate-800/60 flex items-center gap-4">
          <div className="p-3 bg-indigo-950/20 text-indigo-200 rounded-lg">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">Consensus Participation</div>
            <div className="text-2xl font-display font-semibold text-white">1,482 Reps</div>
            <div className="text-[10px] text-indigo-400 font-mono flex items-center gap-1 mt-0.5">
              Quadratic voting enabled
            </div>
          </div>
        </div>

      </div>

      {/* Main Stats Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Trust Score & Anonymization Area Chart */}
        <div className="lg:col-span-8 glass-panel p-6 rounded-xl border border-slate-800/60 flex flex-col justify-between">
          <div className="mb-4">
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider">Trust Score vs Obfuscation Rate</h3>
            <p className="text-xs text-slate-400 font-sans mt-1">24-hour comparative scale tracking municipal safety acceptance indices against facial vector masking ratios.</p>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timelineData}>
                <defs>
                  <linearGradient id="colorTrust" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818cf8" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#818cf8" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="colorAnon" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ec4899" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="hour" stroke="#475569" style={{ fontSize: 10, fontFamily: 'var(--font-mono)' }} />
                <YAxis stroke="#475569" style={{ fontSize: 10, fontFamily: 'var(--font-mono)' }} domain={[50, 105]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0c0f1d', 
                    borderColor: '#334155', 
                    borderRadius: 8,
                    fontSize: 11,
                    fontFamily: 'var(--font-mono)',
                    color: '#f1f3f9'
                  }} 
                />
                <Area type="monotone" name="District Trust Rating" dataKey="trustIndex" stroke="#818cf8" strokeWidth={2} fillOpacity={1} fill="url(#colorTrust)" />
                <Area type="monotone" name="Identity Anonymization %" dataKey="anonymizationRate" stroke="#ec4899" strokeWidth={2} fillOpacity={1} fill="url(#colorAnon)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-slate-500 pt-3 border-t border-slate-800/60 mt-4">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-indigo-400" /> District Trust Rating</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-pink-500" /> Identity Anonymization</span>
          </div>
        </div>

        {/* Incidents share by category */}
        <div className="lg:col-span-4 glass-panel p-6 rounded-xl border border-slate-800/60 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider">Incident Categorization</h3>
            <p className="text-xs text-slate-400 font-sans mt-1">Aggregated distribution of reported events across District 09 in this hackathon iteration.</p>
          </div>

          <div className="h-[240px] w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryFrequency} layout="vertical">
                <XAxis type="number" stroke="#475569" style={{ fontSize: 9, fontFamily: 'var(--font-mono)' }} hide />
                <YAxis dataKey="type" type="category" stroke="#94a3b8" style={{ fontSize: 10, fontFamily: 'var(--font-sans)' }} width={110} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0c0f1d', 
                    borderColor: '#334155', 
                    borderRadius: 8,
                    fontSize: 11,
                    fontFamily: 'var(--font-mono)',
                    color: '#f1f3f9'
                  }} 
                />
                <Bar dataKey="count" fill="#818cf8" radius={[0, 4, 4, 0]}>
                  {categoryFrequency.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-800/60 font-mono text-[11px]">
            {categoryFrequency.map((entry, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: entry.color }} />
                  {entry.type}
                </span>
                <span className="text-white font-medium">{entry.percentage}% ({entry.count})</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Ephemeral Deletion volume comparison */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Pie Deletion data */}
        <div className="md:col-span-4 glass-panel p-6 rounded-xl border border-slate-800/60 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider">Surveillance Ledger Storage</h3>
            <p className="text-xs text-slate-400 font-sans mt-0.5">Real-time breakdown of cached footage processing types.</p>
          </div>

          <div className="h-[180px] w-full flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deletionRatio}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {deletionRatio.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS_DELETION[index % COLORS_DELETION.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            {/* Inside donut center text */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-center">
              <span className="text-lg font-mono font-bold text-white">1,506</span>
              <span className="text-[8px] text-slate-500 uppercase font-mono">Frames Processed</span>
            </div>
          </div>

          <div className="space-y-1.5 font-mono text-[10px]">
            {deletionRatio.map((entry, index) => (
              <div key={index} className="flex items-center justify-between border-b border-slate-800/40 pb-1">
                <span className="text-slate-400 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: COLORS_DELETION[index] }} />
                  {entry.name}
                </span>
                <span className="text-white font-semibold">{entry.value} MB</span>
              </div>
            ))}
          </div>
        </div>

        {/* Descriptive details explaining the D3 style and logic */}
        <div className="md:col-span-8 glass-panel p-6 rounded-xl border border-slate-800/60 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-sm font-display font-bold text-indigo-300 uppercase tracking-wider">The "Trust Radius" Math Explained</h3>
            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              Our audit system balances data accumulation against absolute civic transparency. By implementing decentralized consensus vectors, Municipal cameras require an average of <span className="text-indigo-400 font-semibold">65% positive community voting weight</span> before permanent, targeted activation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800/60 space-y-1.5">
                <h4 className="text-xs font-display font-bold text-white uppercase tracking-wider">Mathematical Formula</h4>
                <div className="p-2 bg-slate-950 rounded text-[11px] font-mono text-pink-400 text-center">
                  Trust_Pulse = (Obfuscation_Rate * 0.6) + (Consensus_Factor * 0.4)
                </div>
                <p className="text-[10px] text-slate-400 font-sans mt-1">If direct biometric recognition is activated on any channel, the consensus factor drops recursively to 0, flagging immediate audit alerts to District 09 authorities.</p>
              </div>

              <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800/60 space-y-1.5">
                <h4 className="text-xs font-display font-bold text-white uppercase tracking-wider">Collegiate Hardware Node Prototype</h4>
                <p className="text-[10px] text-slate-450 font-sans leading-relaxed">
                  In a physical deployable model, camera lenses bypass raw saving. They use an ESP32-CAM or Raspberry Pi 4 edge-AI matrix to draw only blurred outline vectors (Shield Mode) before transmitting to Express APIs over WebSockets.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-4 text-[11px] font-mono text-slate-500 border-t border-slate-800/60 mt-4 leading-relaxed">
            <Sparkles className="w-4 h-4 text-pink-400 shrink-0" />
            <span>Collegiate Tech Prototype Metric Engine • Fully responsive dynamic re-render</span>
          </div>
        </div>

      </div>

    </div>
  );
}
