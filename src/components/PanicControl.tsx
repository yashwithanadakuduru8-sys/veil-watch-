import React, { useEffect, useState } from 'react';
import { AlertCircle, ShieldAlert, Navigation, Compass, PhoneCall, RefreshCw, XCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface PanicControlProps {
  panicActive: boolean;
  onTogglePanic: (active: boolean, x?: number, y?: number) => Promise<any>;
}

export default function PanicControl({ panicActive, onTogglePanic }: PanicControlProps) {
  const [countdown, setCountdown] = useState(10);
  const [countdownActive, setCountdownActive] = useState(false);
  const [customX, setCustomX] = useState(65);
  const [customY, setCustomY] = useState(45);

  useEffect(() => {
    let timer: number;
    if (countdownActive && countdown > 0) {
      timer = window.setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    } else if (countdown === 0 && countdownActive) {
      setCountdownActive(false);
      onTogglePanic(true, customX, customY);
    }
    return () => clearInterval(timer);
  }, [countdown, countdownActive, customX, customY]);

  const handleStartSOS = () => {
    setCountdown(10);
    setCountdownActive(true);
  };

  const handleCancelSOS = () => {
    setCountdownActive(false);
    setCountdown(10);
  };

  const handleStopPanic = () => {
    onTogglePanic(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center py-6">
      
      {/* Left Column: Huge Active SOS controls */}
      <div className="md:col-span-7 flex flex-col items-center justify-center text-center p-8 glass-panel rounded-2xl border border-slate-800/60 shadow-xl relative min-h-[400px]">
        
        {/* Glowing surrounding wave animations */}
        {panicActive && (
          <div className="absolute inset-0 bg-transparent rounded-2xl overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-pink-500/20 animate-ping" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-pink-500/10 animate-ping" style={{ animationDelay: '1s' }} />
          </div>
        )}

        {/* State rendering */}
        {!countdownActive && !panicActive ? (
          <div className="space-y-6">
            <div className="p-3 bg-pink-950/20 border border-pink-900/30 rounded-full w-fit mx-auto text-pink-400">
              <ShieldAlert className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-display font-bold text-white uppercase tracking-wider">Emergency SOS Broadcaster</h3>
              <p className="text-xs text-slate-400 max-w-xs mx-auto font-sans leading-relaxed">
                Activating SOS temporarily disables your general "Ghost Mode", initiating high-priority location broadcasting to local civic responders.
              </p>
            </div>

            {/* Custom pre-selected dispatch location test */}
            <div className="p-3 bg-slate-950 rounded-lg border border-slate-900 max-w-xs mx-auto font-mono text-[10px] space-y-2">
              <div className="text-slate-400">Set Mock Coordinate for SOS Stream:</div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  X: {customX}
                  <input
                    type="range" key="x-sli"
                    min={5} max={95} value={customX}
                    onChange={(e) => setCustomX(Math.round(Number(e.target.value)))}
                    className="w-full h-1 bg-slate-800 appearance-none pointer-events-auto"
                  />
                </div>
                <div>
                  Y: {customY}
                  <input
                    type="range" key="y-sli"
                    min={5} max={95} value={customY}
                    onChange={(e) => setCustomY(Math.round(Number(e.target.value)))}
                    className="w-full h-1 bg-slate-800 appearance-none pointer-events-auto"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleStartSOS}
              className="px-8 py-5 rounded-full bg-pink-500 hover:bg-pink-450 text-white font-mono font-bold text-sm uppercase tracking-widest transition-all glow-pink active:scale-95 cursor-pointer transform hover:scale-105"
            >
              Trigger Static SOS Signal
            </button>
          </div>
        ) : countdownActive ? (
          <div className="space-y-6">
            <div className="text-5xl font-mono font-bold text-pink-400 animate-pulse select-none">
              {countdown}s
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-display font-bold text-white uppercase tracking-wider">Broadcasting In Progress...</h3>
              <p className="text-xs text-slate-400 max-w-xs mx-auto font-sans">
                Awaiting safety dispatch. Ephemeral vision logs opening shortly. Press cancel below to prevent automatic trigger.
              </p>
            </div>

            <button
              onClick={handleCancelSOS}
              className="px-6 py-2.5 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-300 font-mono text-xs uppercase cursor-pointer"
            >
              Cancel SOS Broadcast
            </button>
          </div>
        ) : (
          <div className="space-y-6 z-10">
            <div className="p-3 bg-pink-900/60 border border-pink-500 rounded-full w-fit mx-auto text-white animate-bounce">
              <PhoneCall className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-display font-extrabold text-pink-400 uppercase tracking-widest animate-pulse">SOS BROADCAST ACTIVE</h3>
              <p className="text-xs text-slate-350 max-w-xs mx-auto font-sans leading-relaxed">
                Emergency override enabled. Local CCTV streams temporarily display authorization permissions. Encryption hashes authorized for transit response units.
              </p>
            </div>

            <div className="p-3.5 bg-slate-900 border border-pink-900/30 rounded-xl max-w-xs mx-auto font-mono text-[11px] space-y-1 text-slate-400">
              <div className="flex justify-between">
                <span>Broadcasting Coords:</span>
                <span className="text-white font-bold">Grid X{customX} Y{customY}</span>
              </div>
              <div className="flex justify-between">
                <span>Vision Access:</span>
                <span className="text-pink-400 font-semibold uppercase animate-pulse">EPHEMERAL ENGAGED</span>
              </div>
              <div className="flex justify-between">
                <span>Responders Dispatched:</span>
                <span className="text-emerald-400">03 Vehicles</span>
              </div>
            </div>

            <button
              onClick={handleStopPanic}
              className="px-6 py-2.5 rounded-lg bg-slate-900/40 hover:bg-slate-800/80 text-pink-400 border border-pink-900/50 transition-all font-mono text-xs uppercase cursor-pointer"
            >
              Disable SOS / Re-engage Shield
            </button>
          </div>
        )}

      </div>

      {/* Right Column: Safe zones coordinates locator routing recommendations */}
      <div className="md:col-span-5 space-y-6">
        
        {/* Emergency Dispatch Info */}
        <div className="glass-panel p-6 rounded-xl border border-slate-800/60 space-y-4">
          <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Compass className="w-4.5 h-4.5 text-indigo-400 animate-spin" style={{ animationDuration: '6s' }} />
            Civic Protection Route Map
          </h3>
          <p className="text-xs text-slate-400 font-sans leading-relaxed">
            In emergencies, our system utilizes anonymized location metadata to compute localized path lines avoiding contested non-consensual surveillance zones.
          </p>

          <div className="space-y-3">
            {[
              { site: 'Civic Plaza Shield Haven', distance: '120 meters away', route: 'Follow Metro street North east. Sector optimized.', priority: 'Fast' },
              { site: 'Metropark Gate Secure Room', distance: '380 meters away', route: 'Enter Platform B corridor gate. Controlled air space.', priority: 'High Security' },
              { site: 'District 09 Medical Annex', distance: '650 meters away', route: 'Utilize Greenfield Boulevard alley bypass.', priority: 'Standard' }
            ].map((landmark, idx) => (
              <div key={idx} className="p-3 bg-slate-950 border border-slate-900 rounded-lg space-y-1 text-[11px] hover:border-slate-800 transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-white font-display font-semibold text-xs">{landmark.site}</span>
                  <span className="text-[9px] bg-slate-900 border border-slate-800 text-indigo-300 font-mono px-1 rounded">
                    {landmark.priority}
                  </span>
                </div>
                <p className="text-slate-400 font-sans leading-relaxed">{landmark.route}</p>
                <div className="text-[9px] text-slate-500 font-mono pt-1">
                  Est. Distance: {landmark.distance}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Student Hackathon Disclaimer Context */}
        <div className="p-4 bg-fuchsia-950/10 border border-pink-905/20 rounded-xl space-y-2 leading-relaxed text-[11px] font-sans">
          <div className="flex items-center gap-1 text-pink-400 font-mono uppercase tracking-wider text-[10px] font-bold">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            Consent Rule Matrix
          </div>
          <p className="text-slate-450 leading-relaxed font-sans">
            This module represents a prototype. In a real-world deployable structure, clicking the SOS button connects directly with 911 WebRTC dispatch clients, streaming camera feeds from only authorized cameras in the Trust Radius.
          </p>
        </div>

      </div>

    </div>
  );
}
