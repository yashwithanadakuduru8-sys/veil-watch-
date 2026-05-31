import React, { useState } from 'react';
import { Plus, Users, Vote, Send, HelpCircle, Activity, ShieldCheck, Flame, MessageSquare, Clock, MapPin } from 'lucide-react';
import { Incident, ConsensusVote } from '../types';

interface CommunityReportsProps {
  incidents: Incident[];
  onAddIncident: (incidentData: { title: string; description: string; type: string; severity: string; locationName: string; x: number; y: number }) => Promise<any>;
  prefilledCoords: { x: number; y: number; label: string } | null;
  onClearPrefilledCoords: () => void;
  consensusVotes: ConsensusVote[];
  onCastVote: (id: string, vote: 'yes' | 'no') => Promise<any>;
}

export default function CommunityReports({
  incidents,
  onAddIncident,
  prefilledCoords,
  onClearPrefilledCoords,
  consensusVotes,
  onCastVote
}: CommunityReportsProps) {
  // New Incident State variables
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('suspicious');
  const [severity, setSeverity] = useState('low');
  const [locationName, setLocationName] = useState('');
  const [coordX, setCoordX] = useState(prefilledCoords ? prefilledCoords.x : 50);
  const [coordY, setCoordY] = useState(prefilledCoords ? prefilledCoords.y : 50);

  const [formSuccess, setFormSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Sync prefilled state if coordinate clicks are refreshed
  React.useEffect(() => {
    if (prefilledCoords) {
      setCoordX(prefilledCoords.x);
      setCoordY(prefilledCoords.y);
      setLocationName(prefilledCoords.label);
    }
  }, [prefilledCoords]);

  const handleSubmitIncident = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    setSubmitting(true);
    setFormSuccess(false);

    try {
      await onAddIncident({
        title,
        description,
        type,
        severity,
        locationName: locationName || 'Manual Submission Zone',
        x: coordX,
        y: coordY
      });

      // Clear fields of form
      setTitle('');
      setDescription('');
      setType('suspicious');
      setSeverity('low');
      setLocationName('');
      onClearPrefilledCoords();
      setFormSuccess(true);
      setTimeout(() => setFormSuccess(false), 4000);
    } catch (err) {
      console.error('Failed to submit incident to server:', err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Left Column: Consensus voting & Incident feed */}
      <div className="lg:col-span-8 flex flex-col space-y-6">
        
        {/* Consensus voting blocks */}
        <div className="glass-panel p-6 rounded-xl border border-slate-800/60 space-y-4">
          <div className="flex items-center gap-3 pb-3 border-b border-slate-800/80">
            <div className="p-2 bg-indigo-950/80 rounded-xl border border-indigo-700/45 text-indigo-400">
              <Vote className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider">Citizen Consensus AI Activation</h3>
              <p className="text-xs text-slate-400 font-sans mt-0.5">Democratic quadratic votes authorizing localized Temporary Vision feeds.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {consensusVotes.map((p) => {
              const totalVotes = p.votesYes + p.votesNo;
              const ratioYes = totalVotes > 0 ? Math.round((p.votesYes / totalVotes) * 100) : 50;

              return (
                <div key={p.id} className="p-4 bg-slate-950/60 border border-slate-850 rounded-xl space-y-3.5 hover:border-slate-800 transition-all">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-mono text-indigo-400 font-bold uppercase tracking-wider block">
                        {p.cameraZone}
                      </span>
                      <span className={`px-1.5 py-0.5 text-[8px] font-mono rounded ${
                        p.privacyRating > 80 
                          ? 'bg-emerald-950/50 text-emerald-300 border border-emerald-990/60' 
                          : 'bg-rose-950/50 text-rose-300 border border-rose-900/65'
                      }`}>
                        Privacy: {p.privacyRating}%
                      </span>
                    </div>
                    <h4 className="text-xs font-display font-bold text-white mt-1 leading-normal">{p.proposal}</h4>
                    <p className="text-[10px] text-slate-400 font-sans mt-1.5 leading-relaxed">{p.description}</p>
                  </div>

                  {/* Progressive vote ratio bar */}
                  <div className="space-y-1">
                    <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden flex">
                      <div className="bg-emerald-500 h-full" style={{ width: `${ratioYes}%` }} />
                      <div className="bg-rose-500 h-full flex-1" style={{ width: `${100 - ratioYes}%` }} />
                    </div>
                    <div className="flex justify-between items-center text-[9px] font-mono text-slate-500">
                      <span>Yes: <strong className="text-emerald-400">{p.votesYes}</strong></span>
                      <span>No: <strong className="text-rose-400">{p.votesNo}</strong></span>
                    </div>
                  </div>

                  {/* Vote Cast Actions */}
                  <div className="flex items-center justify-between text-[11px] pt-1.5 border-t border-slate-900">
                    <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3 text-indigo-400" /> {p.expiresIn}
                    </span>

                    {p.voted ? (
                      <span className="text-emerald-400 font-semibold font-mono text-[10px] uppercase flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        Voted {p.voted.toUpperCase()} (Signed)
                      </span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onCastVote(p.id, 'yes')}
                          className="px-2.5 py-1 bg-emerald-950/40 hover:bg-emerald-950/80 text-emerald-400 border border-emerald-900 rounded text-[10px] font-mono font-medium cursor-pointer"
                        >
                          Vote Yes
                        </button>
                        <button
                          onClick={() => onCastVote(p.id, 'no')}
                          className="px-2.5 py-1 bg-rose-950/40 hover:bg-rose-950/80 text-rose-400 border border-rose-900 rounded text-[10px] font-mono font-medium cursor-pointer"
                        >
                          Vote No
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Live Safety Anomaly Feed */}
        <div className="glass-panel p-6 rounded-xl border border-slate-800/60 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Activity className="w-4.5 h-4.5 text-emerald-400" />
              Incidents & Localized Reports Feed
            </h3>
            <span className="text-[10px] font-mono text-slate-500">Auto-Refreshed • Ephemeral Ledger</span>
          </div>

          <div className="space-y-4">
            {incidents.map((inc) => (
              <div key={inc.id} className="p-4 bg-slate-950/60 border border-slate-850 rounded-xl space-y-3 relative overflow-hidden flex flex-col md:flex-row justify-between md:items-start gap-4">
                
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-1.5 py-0.5 bg-slate-900 text-slate-400 border border-slate-800 rounded font-mono text-[9px] uppercase">
                      {inc.id}
                    </span>
                    <span className={`px-1.5 py-0.5 text-[9px] uppercase font-mono font-semibold rounded ${
                      inc.severity === 'high' 
                        ? 'bg-pink-950/40 text-pink-400 border border-pink-900/60' 
                        : inc.severity === 'medium'
                        ? 'bg-amber-950/40 text-amber-400 border border-amber-900/60'
                        : 'bg-indigo-950/40 text-indigo-400 border border-indigo-920/60'
                    }`}>
                      {inc.severity} priority
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">
                      {new Date(inc.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-display font-semibold text-white leading-tight">{inc.title}</h4>
                    <p className="text-xs text-slate-350 leading-relaxed font-sans mt-1">{inc.description}</p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[10px] font-mono text-slate-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-indigo-400" /> coordinates: X{inc.x} Y{inc.y}
                    </span>
                    <span className="flex items-center gap-1">
                      Origin: <strong className="text-slate-400">{inc.reportedBy.toUpperCase()}</strong>
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      Zone: <span className="text-indigo-300 font-medium">{inc.locationName}</span>
                    </span>
                  </div>
                </div>

                {/* Micro check for encryption state on feed */}
                <div className="shrink-0 flex flex-col justify-between items-end h-full">
                  <span className={`px-2 py-1 text-[9px] font-mono font-semibold rounded uppercase tracking-wider flex items-center gap-1.5 ${
                    inc.privacyShieldOn 
                      ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-900/60' 
                      : 'bg-pink-950/40 text-pink-300 border border-pink-905/65 animate-pulse'
                  }`}>
                    {inc.privacyShieldOn ? 'Identity Blurred' : 'SOS Un-Shielded'}
                  </span>
                  
                  <span className="text-[9px] font-mono text-slate-600 mt-2">
                    Sig: {inc.anonymizedSig}
                  </span>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>

      {/* Right Column: Add Citizen Report Form */}
      <form onSubmit={handleSubmitIncident} className="lg:col-span-4 glass-panel p-6 rounded-xl border border-slate-800/60 space-y-4">
        
        <div className="pb-3 border-b border-slate-800/80 mb-2">
          <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Send className="w-4 h-4 text-pink-400" />
            File an Anonymous report
          </h3>
          <p className="text-[11px] text-slate-450 font-mono mt-0.5">Submit safety anomalies securely. IP and metadata dropped automatically.</p>
        </div>

        {/* Prefilled warning coords helper */}
        {prefilledCoords && (
          <div className="p-3 bg-indigo-950/40 border border-indigo-700/40 rounded-lg flex items-center justify-between text-[11px] font-mono text-indigo-300">
            <div>
              Locked on Map Coords: <strong className="text-white">X{coordX} • Y{coordY}</strong>
              <div className="text-[9px] text-slate-400">Zone: {locationName}</div>
            </div>
            <button
              type="button"
              onClick={onClearPrefilledCoords}
              className="px-2 py-1 bg-indigo-900 hover:bg-slate-800 transition-all rounded text-[9px] cursor-pointer"
            >
              Reset
            </button>
          </div>
        )}

        {/* Form Fields */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-300 uppercase">Alert Summary</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Broken water pipeline leak"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-pink-400 font-sans"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-300 uppercase">Specific Street Location</label>
          <input
            type="text"
            required
            value={locationName}
            onChange={(e) => setLocationName(e.target.value)}
            placeholder="e.g. Civic Plaza block 4 Alley"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-pink-400 font-sans"
          />
        </div>

        {/* Coordinates Manual Slider inputs if no locked prefill */}
        {!prefilledCoords && (
          <div className="grid grid-cols-2 gap-3 p-3 bg-slate-950 rounded-lg border border-slate-900 font-mono text-[10px]">
            <div>
              <span className="text-slate-400">Coord X: {coordX}</span>
              <input
                type="range"
                min={1}
                max={99}
                value={coordX}
                onChange={(e) => setCoordX(Math.round(Number(e.target.value)))}
                className="w-full h-1 bg-slate-850 mt-1 appearance-none cursor-pointer"
              />
            </div>
            <div>
              <span className="text-slate-400">Coord Y: {coordY}</span>
              <input
                type="range"
                min={1}
                max={99}
                value={coordY}
                onChange={(e) => setCoordY(Math.round(Number(e.target.value)))}
                className="w-full h-1 bg-slate-850 mt-1 appearance-none cursor-pointer"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300 uppercase">Alert Nature</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-300 focus:outline-none focus:border-pink-500"
            >
              <option value="suspicious">Suspicious</option>
              <option value="crowd_density">Crowd Overload</option>
              <option value="emergency">Extreme Emergency</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300 uppercase">Severity Priority</label>
            <select
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-300 focus:outline-none focus:border-pink-500"
            >
              <option value="low">Low priority</option>
              <option value="medium">Medium</option>
              <option value="high">High emergency</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-300 uppercase">Anomalous Activity details</label>
          <textarea
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            placeholder="Report exactly what you observe. Do not mention names..."
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300 focus:outline-none focus:border-pink-400 font-sans leading-relaxed resize-none"
          />
        </div>

        {/* Action button */}
        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-lg bg-pink-500 hover:bg-pink-450 text-white text-xs font-mono font-bold uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-pink-500/10 shadow-lg"
        >
          {submitting ? (
            <>
              <Clock className="w-4 h-4 animate-spin" /> Submission Pending...
            </>
          ) : (
            <>
              <Send className="w-4 h-4 animate-bounce" /> Broadcast Report
            </>
          )}
        </button>

        {formSuccess && (
          <div className="p-3 bg-emerald-950/20 border border-emerald-990/60 rounded text-[10px] text-emerald-400 font-medium">
            ✔ Shield Enabled: Incident posted successfully. raw biometrics stripped securely.
          </div>
        )}

        <div className="p-3.5 bg-slate-950 rounded-lg border border-slate-900 text-[10px] text-slate-500 font-sans leading-relaxed flex items-start gap-2 pt-3">
          <HelpCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
          <p>
            Submission instantly publishes anonymized vector signals. Nearby municipal dispatch elements are notified automatically.
          </p>
        </div>

      </form>

    </div>
  );
}
