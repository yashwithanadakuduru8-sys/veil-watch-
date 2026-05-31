import React, { useEffect, useRef, useState } from 'react';
import { Shield, Eye, Lock, EyeOff, Film, Sparkles, RefreshCw, Layers, ShieldCheck, Cpu } from 'lucide-react';
import { PrivacyLog, DigitalRightsSettings } from '../types';

interface PrivacyCenterProps {
  logs: PrivacyLog[];
  digitalRights: DigitalRightsSettings;
  onUpdateDigitalRights: (newRights: Partial<DigitalRightsSettings>) => void;
  privacyPulseScore: number;
}

export default function PrivacyCenter({ logs, digitalRights, onUpdateDigitalRights, privacyPulseScore }: PrivacyCenterProps) {
  const videoFeedRef = useRef<HTMLCanvasElement | null>(null);
  const [isFaceObfuscated, setIsFaceObfuscated] = useState(true);
  const [simulatedLoadProgress, setSimulatedLoadProgress] = useState(100);
  const [currentFrameNum, setCurrentFrameNum] = useState(2501);

  // Live Canvas Face Draw animation helper
  useEffect(() => {
    const canvas = videoFeedRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let particleAngle = 0;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;

      // Draw dark mock CCTV feed background (grids + blueprint aesthetics)
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);

      // Scanning noise lines (interlaced scan overlay)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.015)';
      ctx.lineWidth = 1;
      for (let y = 0; y < h; y += 4) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw standard CCTV grid reticles
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
      ctx.lineWidth = 1.5;
      const padding = 20;
      // Reticles top-left
      ctx.beginPath();
      ctx.moveTo(padding, padding + 15);
      ctx.lineTo(padding, padding);
      ctx.lineTo(padding + 15, padding);
      ctx.stroke();
      // Reticles top-right
      ctx.beginPath();
      ctx.moveTo(w - padding, padding + 15);
      ctx.lineTo(w - padding, padding);
      ctx.lineTo(w - padding - 15, padding);
      ctx.stroke();
      // Reticles bottom-left
      ctx.beginPath();
      ctx.moveTo(padding, h - padding - 15);
      ctx.lineTo(padding, h - padding);
      ctx.lineTo(padding + 15, h - padding);
      ctx.stroke();
      // Reticles bottom-right
      ctx.beginPath();
      ctx.moveTo(w - padding, h - padding - 15);
      ctx.lineTo(w - padding, h - padding);
      ctx.lineTo(w - padding - 15, h - padding);
      ctx.stroke();

      // Main face coordinate center positions
      const fx = w / 2;
      const fy = h / 2 - 10;
      const r = 45;

      // Blinking live timestamp overlay
      ctx.fillStyle = 'rgba(236, 72, 153, 0.8)';
      ctx.font = '10px var(--font-mono)';
      const timestampString = `LIVE FEED // CH-03 MUNICIPAL VECTORS`;
      ctx.fillText(timestampString, 25, 35);

      // Draw simulated citizen pedestrian
      // Head shape
      if (isFaceObfuscated) {
        // Obfuscated model: Vector nodes or Blur depending on selection
        if (digitalRights.anonymizedSignatureType === 'pixel-blur') {
          // Mock pixelated pixel-blocks on face
          ctx.save();
          ctx.beginPath();
          ctx.arc(fx, fy, r - 5, 0, Math.PI * 2);
          ctx.clip();
          
          const blockSize = 8;
          ctx.fillStyle = 'rgba(129, 140, 248, 0.5)';
          for (let x = fx - r; x < fx + r; x += blockSize) {
            for (let y = fy - r; y < fy + r; y += blockSize) {
              const diff = Math.sin(x * 0.1 + y * 0.2) * 20;
              ctx.fillStyle = `rgba(30, 41, 100, ${0.4 + Math.sin(x + y) * 0.4})`;
              ctx.fillRect(x + diff % 4, y, blockSize - 1, blockSize - 1);
            }
          }
          ctx.restore();

          // Green target wire box over blurred face
          ctx.strokeStyle = '#22c55e';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(fx - r, fy - r, r * 2, r * 2);
          
          ctx.fillStyle = '#22c55e';
          ctx.fillRect(fx - r, fy - r - 15, 95, 12);
          ctx.fillStyle = '#0f172a';
          ctx.font = '9px var(--font-mono)';
          ctx.fillText('IDENTITY_SHIELDED', fx - r + 4, fy - r - 6);
        } else if (digitalRights.anonymizedSignatureType === 'vector') {
          // Standard futuristic high-concept geometric wire mesh nodes
          particleAngle += 0.015;

          // Wirehead triangles
          ctx.strokeStyle = 'rgba(129, 140, 248, 0.4)';
          ctx.lineWidth = 1;
          const nodePoints = [
            { x: fx, y: fy - 40 },
            { x: fx - 30, y: fy - 15 },
            { x: fx + 30, y: fy - 15 },
            { x: fx - 25, y: fy + 20 },
            { x: fx + 25, y: fy + 20 },
            { x: fx, y: fy + 45 },
            { x: fx - 10, y: fy },
            { x: fx + 10, y: fy },
          ];

          // Face triangles connections
          const drawTriangle = (p1: number, p2: number, p3: number) => {
            ctx.beginPath();
            ctx.moveTo(nodePoints[p1].x, nodePoints[p1].y);
            ctx.lineTo(nodePoints[p2].x, nodePoints[p2].y);
            ctx.lineTo(nodePoints[p3].x, nodePoints[p3].y);
            ctx.closePath();
            ctx.stroke();
          };

          drawTriangle(0, 1, 6);
          drawTriangle(0, 2, 7);
          drawTriangle(1, 3, 6);
          drawTriangle(2, 4, 7);
          drawTriangle(3, 5, 6);
          drawTriangle(4, 5, 7);
          drawTriangle(6, 7, 5);

          // Glowing active vector outer vertices dots
          nodePoints.forEach((pt, index) => {
            const sizePulse = Math.sin(particleAngle + index) * 2.5 + 3.5;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, sizePulse, 0, Math.PI * 2);
            ctx.fillStyle = '#818cf8';
            ctx.fill();
          });

          // Metadata text label below
          ctx.strokeStyle = 'rgba(129, 140, 248, 0.8)';
          ctx.strokeRect(fx - 55, fy + 60, 110, 15);
          ctx.fillStyle = 'rgba(129, 140, 248, 0.15)';
          ctx.fillRect(fx - 55, fy + 60, 110, 15);
          ctx.fillStyle = '#818cf8';
          ctx.font = '8px var(--font-mono)';
          ctx.fillText(`VECTOR_SIGNATURE_${currentFrameNum}`, fx - 49, fy + 70);
        } else {
          // Cryptographic Hash avatar code
          ctx.strokeStyle = 'rgba(236, 72, 153, 0.5)';
          ctx.strokeRect(fx - r - 5, fy - r - 5, (r + 5) * 2, (r + 5) * 2);
          ctx.fillStyle = 'rgba(236, 72, 153, 0.05)';
          ctx.fillRect(fx - r - 5, fy - r - 5, (r + 5) * 2, (r + 5) * 2);

          // Render falling hexadecimal characters mimicking decryption layers
          ctx.fillStyle = 'rgba(236, 72, 153, 0.7)';
          ctx.font = '9px var(--font-mono)';
          ctx.fillText('FACIAL_SIGNATURE_DEC_HASH', fx - r + 5, fy - 18);
          ctx.fillText('0x4F92A_DECRYPT_BLOCKED', fx - r + 5, fy);
          ctx.fillText('TRUST_RADIUS_OPT_OUT', fx - r + 5, fy + 18);
        }
      } else {
        // Raw Vulnerable biometric drawing (Neon Red alerts representation)
        ctx.strokeStyle = '#ec4899';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(fx, fy, r, 0, Math.PI * 2);
        ctx.stroke();

        // Biometric targeting crosshair indices
        ctx.beginPath();
        ctx.moveTo(fx - r - 10, fy);
        ctx.lineTo(fx - r + 5, fy);
        ctx.moveTo(fx + r + 10, fy);
        ctx.lineTo(fx + r - 5, fy);
        ctx.moveTo(fx, fy - r - 10);
        ctx.lineTo(fx, fy - r + 5);
        ctx.stroke();

        // Warning alerts
        ctx.fillStyle = '#ec4899';
        ctx.font = '9px var(--font-mono)';
        ctx.fillText('CRITICAL: IDENTITY REVEALED', fx - r, fy + r + 16);
        ctx.fillText('RAW FEEDS SAVING ON BACKEND', fx - r, fy + r + 28);
      }

      // Draw secondary details (Pedestrian shoulders outline)
      ctx.strokeStyle = isFaceObfuscated ? 'rgba(129, 140, 248, 0.2)' : 'rgba(236, 72, 153, 0.2)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(fx - 85, h - 10);
      ctx.quadraticCurveTo(fx - 55, fy + 55, fx - 35, fy + 45);
      ctx.moveTo(fx + 85, h - 10);
      ctx.quadraticCurveTo(fx + 55, fy + 55, fx + 35, fy + 45);
      ctx.stroke();

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [isFaceObfuscated, digitalRights]);

  // Handle live frame increment simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFrameNum((prev) => (prev > 9999 ? 1000 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Left Column: Shield Engine Controls & Hardware Sandbox */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* Shield Engine Sandbox Title */}
        <div className="glass-panel p-6 rounded-xl border border-slate-800/60 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-indigo-950/80 rounded-xl border border-indigo-700/40 text-indigo-400">
                <Cpu className="w-5 h-5 animate-spin" style={{ animationDuration: '4s' }} />
              </div>
              <div>
                <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider">Live Chip-Level Shader Simulation</h3>
                <p className="text-xs text-slate-400 font-sans mt-0.5">Test real-time biometric masking edge shaders by toggling modes below.</p>
              </div>
            </div>
          </div>

          {/* CCTV Feed Canvas Box */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            
            {/* Embedded Active Frame */}
            <div className="md:col-span-7 flex flex-col items-center">
              <div className="w-full aspect-[4/3] rounded-xl overflow-hidden relative border border-slate-700/80 shadow-2xl bg-slate-950">
                <canvas ref={videoFeedRef} className="w-full h-full" width={360} height={270} />

                {/* Simulated status alerts */}
                <div className="absolute bottom-3 right-3 bg-slate-900/90 border border-slate-800 rounded px-2 py-1 flex items-center gap-1.5 text-[9px] font-mono select-none">
                  <span className={`h-1.5 w-1.5 rounded-full animate-ping ${isFaceObfuscated ? 'bg-emerald-400' : 'bg-pink-500'}`} />
                  <span className={isFaceObfuscated ? 'text-emerald-400' : 'text-pink-500'}>
                    {isFaceObfuscated ? 'SHIELDED (TRUSTED)' : 'Biometrics Vulnerable'}
                  </span>
                </div>
              </div>
            </div>

            {/* Simulated Live Action Knobs */}
            <div className="md:col-span-5 flex flex-col space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">Edge-AI Shader State</label>
                <div className="flex rounded-lg overflow-hidden border border-slate-800 max-w-full">
                  <button
                    onClick={() => setIsFaceObfuscated(true)}
                    className={`flex-1 py-2 text-xs font-mono font-medium transition-all cursor-pointer ${
                      isFaceObfuscated 
                        ? 'bg-indigo-300 text-slate-900 py-2' 
                        : 'bg-slate-950/80 text-slate-400 hover:bg-slate-900'
                    }`}
                  >
                    Shield On
                  </button>
                  <button
                    onClick={() => setIsFaceObfuscated(false)}
                    className={`flex-1 py-2 text-xs font-mono font-medium transition-all cursor-pointer ${
                      !isFaceObfuscated 
                        ? 'bg-pink-500 text-white font-bold py-2' 
                        : 'bg-slate-950/80 text-slate-400 hover:bg-slate-900'
                    }`}
                  >
                    DISABLE BLUR
                  </button>
                </div>
              </div>

              {/* Signature configuration */}
              <div className="space-y-2">
                <label className="text-[11px] font-mono text-slate-400 uppercase tracking-wider flex items-center justify-between">
                  <span>Abstract Profile Style</span>
                  {isFaceObfuscated && (
                    <span className="px-1.5 py-0.5 bg-indigo-900/30 text-indigo-200 border border-indigo-800 rounded text-[9px]">
                      active
                    </span>
                  )}
                </label>
                
                <div className="space-y-2">
                  {[
                    { id: 'vector', title: '3D Skeleton Mesh Mesh', desc: 'Sparsely translates facial geometry to mathematically unique skeletal lines. Raw imagery is destroyed.', status: 'Minimal' },
                    { id: 'pixel-blur', title: 'Ephemeral Pixel Block-Blur', desc: 'Replaces raw visual face frames with transient pixel grids directly on edge-hardware.', status: 'Traditional' },
                    { id: 'hash', title: 'Cryptographic Token Hash ID', desc: 'Constructs mathematical SHA-256 coordinates from shape measurements, instantly wiping pixel feeds.', status: 'Advanced' },
                  ].map((sig) => (
                    <button
                      key={sig.id}
                      disabled={!isFaceObfuscated}
                      onClick={() => onUpdateDigitalRights({ anonymizedSignatureType: sig.id as any })}
                      className={`w-full text-left p-2.5 rounded-lg border transition-all flex justify-between items-center cursor-pointer ${
                        !isFaceObfuscated 
                          ? 'opacity-40 cursor-not-allowed border-slate-800 bg-slate-950/40' 
                          : digitalRights.anonymizedSignatureType === sig.id
                          ? 'bg-indigo-950/40 border-indigo-500/60'
                          : 'border-slate-850 bg-slate-950/70 hover:bg-slate-900 hover:border-slate-800'
                      }`}
                    >
                      <div className="pr-3">
                        <div className="text-xs text-white font-display font-semibold">{sig.title}</div>
                        <div className="text-[10px] text-slate-400 font-sans mt-0.5 leading-relaxed">{sig.desc}</div>
                      </div>
                      <span className="bg-slate-900 text-[9px] text-indigo-300 font-mono px-1.5 py-0.5 border border-slate-800 rounded whitespace-nowrap">
                        {sig.status}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Quick statement on the trust score of this configuration */}
          <div className="p-3 bg-pink-950/10 border border-pink-905/20 text-[11px] font-sans rounded-lg leading-relaxed flex items-center gap-3">
            <Lock className="w-5 h-5 text-pink-400 shrink-0" />
            <p className="text-slate-350">
              <strong className="text-white">Trust Principle Compliant:</strong> VeilWatch has been engineered by students to prevent permanent, passive storage of raw pedestrian identity frames. By processing identities ONLY as abstract shapes, the municipal municipal server database contains zero photographic target files.
            </p>
          </div>

        </div>

        {/* Digital rights controls card */}
        <div className="glass-panel p-6 rounded-xl border border-slate-800/60 space-y-4">
          <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck className="w-4.5 h-4.5 text-indigo-400" />
            Citizen Visibility Controls
          </h3>
          <p className="text-xs text-slate-400 font-sans leading-relaxed">
            Configure how your digital footprint bridges into municipal safety services. These settings write strictly to local local storage indexes, shielding you from automated cameras in non-emergency conditions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            
            {/* Ghost Mode state toggle */}
            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-lg flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-display font-medium text-white flex items-center gap-1.5 uppercase tracking-wider">
                    <EyeOff className="w-3.5 h-3.5 text-pink-400" />
                    Resident "Ghost Mode"
                  </h4>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono uppercase font-semibold ${
                    digitalRights.ghostMode ? 'bg-pink-950/50 text-pink-400 border border-pink-800' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {digitalRights.ghostMode ? 'Active Invisible' : 'Off-Duty'}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-sans mt-1.5 leading-relaxed">
                  Completely masks user location hashes. Automated traffic optimization or crowd bottleneck prediction feeds completely drop your device token from general calculations. Set to OFF during emergencies only.
                </p>
              </div>

              <button
                onClick={() => onUpdateDigitalRights({ ghostMode: !digitalRights.ghostMode })}
                className={`w-full py-2 rounded text-xs font-mono font-medium transition-all cursor-pointer ${
                  digitalRights.ghostMode 
                    ? 'bg-pink-500 text-white font-bold' 
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                }`}
              >
                {digitalRights.ghostMode ? 'Deactivate Ghost Mode' : 'Enable Ghost Mode'}
              </button>
            </div>

            {/* Slider Trust Radius */}
            <div className="p-4 bg-slate-900/60 border border-slate-800 rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-display font-medium text-white flex items-center gap-1.5 uppercase tracking-wider">
                  <Layers className="w-3.5 h-3.5 text-indigo-400" />
                  Consensual "Trust Radius"
                </h4>
                <span className="text-xs font-mono font-bold text-indigo-300">{digitalRights.trustRadius}m</span>
              </div>
              <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
                Represents the localized safety zone bounding. Cameras within this set perimeter distance of your home require proactive community consent before permanent scanning alerts activate.
              </p>
              
              <div className="pt-2">
                <input
                  type="range"
                  min={100}
                  max={1200}
                  step={50}
                  value={digitalRights.trustRadius}
                  onChange={(e) => onUpdateDigitalRights({ trustRadius: Number(e.target.value) })}
                  className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-400"
                />
                <div className="flex justify-between text-[8px] font-mono text-slate-500 pt-1">
                  <span>100 meters (Immediate)</span>
                  <span>1.2 kilometers (District wide)</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Right Column: Live Cryptographic Transparency Logs Stream */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Transparency logs stream */}
        <div className="glass-panel p-6 rounded-xl border border-slate-800/60 flex flex-col border-indigo-900/20 shadow-xl min-h-[450px]">
          
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-4">
            <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-emerald-400 shrink-0 animate-pulse" />
              Realtime Shield Feed
            </h3>
            <span className="text-[10px] bg-emerald-950/60 text-emerald-300 border border-emerald-800/50 rounded px-1.5 py-0.5 font-mono">
              Live Verified
            </span>
          </div>

          <p className="text-xs text-slate-400 font-sans leading-relaxed mb-4">
            Verifiable transactions generated autonomously by microchips. Shows instant biometric encryption, frame deletions, and temporary consensus triggers.
          </p>

          <div className="space-y-4 max-h-[480px] overflow-y-auto pr-1">
            {logs.map((log) => (
              <div key={log.id} className="p-3 bg-slate-950/60 border border-slate-850 rounded-lg space-y-1.5 text-[11px] hover:border-slate-800 transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-mono text-indigo-400 font-bold tracking-wider">{log.cameraLocation}</span>
                  <span className="text-[9px] font-mono text-slate-500">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>
                
                <p className="text-slate-300 font-sans leading-normal">{log.actionTaken}</p>

                <div className="pt-1 flex justify-between items-center text-[9px] font-mono border-t border-slate-800/40">
                  <span className="text-slate-500">Log Proof: SHA-{log.id.substring(3, 8).toUpperCase()}</span>
                  <span className="text-emerald-400 font-semibold">{log.reason}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Quick badge indicating logs are stored client side and un-shared */}
          <div className="pt-6 border-t border-slate-800/85 mt-auto">
            <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800 rounded-lg p-2.5">
              <Shield className="w-4 h-4 text-indigo-400 shrink-0" />
              <div className="text-[10px] text-slate-400 font-sans leading-snug">
                Municipal ledger uses zero-knowledge hashes. Local logs are un-trackable by third-party municipal tracking databases.
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
