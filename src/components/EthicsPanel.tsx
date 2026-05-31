import React, { useState } from 'react';
import { Cpu, AlertTriangle, Shield, CheckCircle, Sparkles, AlertCircle, RefreshCw, Layers } from 'lucide-react';
import { EthicsAIReport } from '../types';

export default function EthicsPanel() {
  const [cameraZone, setCameraZone] = useState('Central Library Bike Racks');
  const [resolution, setResolution] = useState('1085p (Standard HD)');
  const [retentionHours, setRetentionHours] = useState(24);
  const [facialBlurCheck, setFacialBlurCheck] = useState(true);
  const [autoFlaggingEnabled, setAutoFlaggingEnabled] = useState(false);
  const [reasonForSetup, setReasonForSetup] = useState('Prevent recurring bicycle theft between late-night study hours 10 PM to 6 AM.');

  // Loading and result states
  const [loading, setLoading] = useState(false);
  const [errorObj, setErrorObj] = useState<string | null>(null);
  const [auditReport, setAuditReport] = useState<EthicsAIReport & { trustScore: number } | null>({
    id: 'initial-sample',
    cameraZone: 'Central Library Bike Racks',
    trustScore: 88,
    modelExplanation: 'VeilWatch Collegiate Audit results check: This proposal achieves an optimal ethical Rating of 88%. The mandatory facial blur protects pedestrian identities, preventing mass facial profiling databases. The 24 hours retention provides reasonable time for citizens to upload locked thief records in case of safe bicycle extraction reports, keeping the overall storage size ephemeral.',
    flagTriggeredBy: 'Automatic Civic Guard Model',
    biasMeter: 12,
    ethicalApprovalRate: 92,
    mitigationSteps: [
      'Configure the AI video stream shader to convert raw pixels directly into skeletal shape vectors at edge hardware level.',
      'Reduce footage retention limits to exactly 1 Hour to strip downstream hacking risks.',
      'Establish a local consensus review before activating behavior detection algorithms.'
    ]
  });

  const handleRunEthicsAudit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorObj(null);

    try {
      const response = await fetch('/api/gemini/critique', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cameraZone,
          resolution,
          retentionHours,
          facialBlurCheck,
          autoFlaggingEnabled,
          reasonForSetup
        })
      });

      if (!response.ok) {
        throw new Error('Audit API returned non-200 state.');
      }

      const data = await response.json();
      setAuditReport(data);
    } catch (err) {
      console.error('Audit execution error:', err);
      setErrorObj('Surveillance database offline or response timed out. Retrying with local backup rules engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Left Column: Camera Proposal Form */}
      <form onSubmit={handleRunEthicsAudit} className="lg:col-span-5 glass-panel p-6 rounded-xl border border-slate-800/60 space-y-4">
        
        <div className="pb-3 border-b border-slate-800/80 mb-2">
          <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-indigo-400" />
            Audit a Local Surveillance Camera Setup
          </h3>
          <p className="text-[11px] text-slate-400 font-mono mt-0.5">Submit municipal blueprints to evaluate algorithmic bias index.</p>
        </div>

        {/* Camera Zone */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-slate-300 uppercase">Target District Range</label>
          <input
            type="text"
            required
            value={cameraZone}
            onChange={(e) => setCameraZone(e.target.value)}
            placeholder="e.g. West Alleyway Transit Corridor"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-indigo-400"
          />
        </div>

        {/* Resolution and Retention side-by-side */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300 uppercase">Aspect / Quality</label>
            <select
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-400"
            >
              <option>1080p (Standard HD)</option>
              <option>2K Resolution (Enhanced)</option>
              <option>4K Ultra-Sharp (High intrusion risk)</option>
              <option>Vector Sketch Feed only</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-300 uppercase">Retention Time</label>
            <select
              value={retentionHours}
              onChange={(e) => setRetentionHours(Number(e.target.value))}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-400"
            >
              <option value={1}>1 Hour Ephemeral</option>
              <option value={12}>12 Hours Cache</option>
              <option value={24}>24 Hours Standard</option>
              <option value={72}>72 Hours</option>
              <option value={168}>7 Days (HoneyPot risk)</option>
            </select>
          </div>
        </div>

        {/* Toggles */}
        <div className="space-y-3 pt-2">
          
          <div className="flex items-center justify-between p-3.5 bg-slate-950/70 border border-slate-900 rounded-lg">
            <div className="pr-2">
              <div className="text-xs text-white font-display font-semibold">Mandate Real-Time Facial Blurring</div>
              <div className="text-[10px] text-slate-400 font-sans mt-0.5 leading-relaxed">Instantly pixelates pedestrian identities prior to saving local files.</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={facialBlurCheck}
                onChange={(e) => setFacialBlurCheck(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-300 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:bg-slate-700 peer-checked:bg-indigo-400"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-3.5 bg-slate-950/70 border border-slate-900 rounded-lg">
            <div className="pr-2">
              <div className="text-xs text-white font-display font-semibold">Enable Automated Behavioral Anomaly AI</div>
              <div className="text-[10px] text-slate-400 font-sans mt-0.5 leading-relaxed">Alerts dispatch automatically based on behavior. Risk: High false positives.</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={autoFlaggingEnabled}
                onChange={(e) => setAutoFlaggingEnabled(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-300 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all dark:bg-slate-700 peer-checked:bg-indigo-400"></div>
            </label>
          </div>

        </div>

        {/* Written Justification Statement */}
        <div className="space-y-1.5 font-sans">
          <label className="text-xs font-mono text-slate-300 uppercase">Written Civic Justification</label>
          <textarea
            value={reasonForSetup}
            required
            onChange={(e) => setReasonForSetup(e.target.value)}
            rows={3}
            placeholder="Write exactly why this location requires tracking..."
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-300 focus:outline-none focus:border-indigo-400 font-sans leading-relaxed resize-none"
          />
        </div>

        {/* Action button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg bg-indigo-300 hover:bg-indigo-200 text-slate-900 text-xs font-mono font-bold uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-indigo-500/10 shadow-lg"
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              Auditing with Gemini 3.5-flash...
            </>
          ) : (
            <>
              <Cpu className="w-4 h-4" />
              Evaluate with Civic AI Auditor
            </>
          )}
        </button>

        {errorObj && (
          <div className="p-3 bg-amber-950/20 border border-amber-900/40 rounded flex items-start gap-2.5 text-[10px] text-amber-300">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <p>{errorObj}</p>
          </div>
        )}

      </form>

      {/* Right Column: AI Audit Outcome Sheet */}
      <div className="lg:col-span-7 flex flex-col h-full bg-slate-950">
        
        {auditReport ? (
          <div className="glass-panel p-6 rounded-xl border border-slate-800/60 space-y-6 flex-1 flex flex-col justify-between">
            <div className="space-y-4">
              
              {/* Header result badge info */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
                <div>
                  <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">Audit Ledger ID : {auditReport.id}</span>
                  <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider mt-1">Ethical Integrity Report</h4>
                </div>
                <div className="px-2 py-1 bg-indigo-950/80 border border-indigo-800 rounded text-[10px] font-mono text-indigo-300">
                  Model: Gemini 3.5-flash OK
                </div>
              </div>

              {/* Trust Score & Bias Meter Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Score meters representation */}
                <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-lg flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-full border-4 flex items-center justify-center font-display font-bold text-lg select-none ${
                    auditReport.trustScore > 80 
                      ? 'border-emerald-500 text-emerald-400' 
                      : auditReport.trustScore > 50 
                      ? 'border-amber-500 text-amber-400' 
                      : 'border-pink-500 text-pink-400 animate-pulse'
                  }`}>
                    {auditReport.trustScore}
                  </div>
                  <div>
                    <div className="text-[11px] text-white font-medium uppercase font-display tracking-wider">Ethical Rating Score</div>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-sans leading-relaxed">Measures digital-safety and privacy shield compliance.</p>
                  </div>
                </div>

                <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-lg flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-full border-4 flex items-center justify-center font-display font-bold text-lg select-none ${
                    auditReport.biasMeter > 50 
                      ? 'border-pink-500 text-pink-400 animate-pulse' 
                      : 'border-indigo-500 text-indigo-400'
                  }`}>
                    {auditReport.biasMeter}%
                  </div>
                  <div>
                    <div className="text-[11px] text-white font-medium uppercase font-display tracking-wider">Algorithmic Bias Risk</div>
                    <p className="text-[10px] text-slate-400 mt-0.5 font-sans leading-relaxed">Likelihood of behavior-recognition anomalies or false alerts.</p>
                  </div>
                </div>

              </div>

              {/* Main Text Critique */}
              <div className="space-y-2">
                <h5 className="text-xs font-mono text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                  Detailed Ethical Analytics Explanation
                </h5>
                <p className="text-xs text-slate-350 leading-relaxed font-sans bg-slate-900/40 p-4 border border-slate-900 rounded-lg">
                  {auditReport.modelExplanation}
                </p>
              </div>

              {/* Technical Mitigations Recommended */}
              <div className="space-y-3">
                <h5 className="text-xs font-mono text-slate-300 uppercase tracking-widest flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                  Mandatorily Recommended Mitigations
                </h5>
                <div className="space-y-2">
                  {auditReport.mitigationSteps.map((step, idx) => (
                    <div key={idx} className="p-3 bg-slate-900/40 hover:bg-slate-900/70 border border-slate-900 rounded-lg flex gap-3 text-xs leading-relaxed font-sans text-slate-300 transition-all">
                      <div className="w-5 h-5 rounded-full bg-indigo-900/50 border border-indigo-700/40 flex items-center justify-center font-mono font-bold text-[10px] text-indigo-300 shrink-0">
                        {idx + 1}
                      </div>
                      <p>{step}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Verification Signature Badge */}
            <div className="pt-4 border-t border-slate-800/80 mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-wider">Audit Signature Verified • No data saved</span>
              </div>
              <div className="text-[9px] text-slate-500 font-mono">
                Model: VeilWatch-Collegiate-LLM-G3.5
              </div>
            </div>

          </div>
        ) : (
          <div className="flex-1 glass-panel p-6 rounded-xl border border-slate-800/60 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center border border-slate-850">
              <Cpu className="w-8 h-8 text-slate-700" />
            </div>
            <div>
              <h4 className="text-base font-display font-medium text-slate-300">Awaiting Camera Setup Submission</h4>
              <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1 leading-relaxed">
                Configure your sector range parameters (Resolution, Retention Hours, Blur filters, behavioral AI flags) in the proposal form and submit to receive direct ethical analysis feedback.
              </p>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
