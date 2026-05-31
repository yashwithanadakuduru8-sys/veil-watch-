import React, { useEffect, useRef, useState } from 'react';
import { Eye, Shield, AlertTriangle, MapPin, Layers, Radio, Sparkles, Navigation, Plus, Lock, HelpCircle } from 'lucide-react';
import { Incident } from '../types';

interface InteractiveMapProps {
  incidents: Incident[];
  onReportIncidentAtCoords: (x: number, y: number, name: string) => void;
  digitalRights: { ghostMode: boolean; trustRadius: number };
}

export default function InteractiveMap({ incidents, onReportIncidentAtCoords, digitalRights }: InteractiveMapProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const [hoveredCoords, setHoveredCoords] = useState<{ x: number; y: number } | null>(null);
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  
  // Interactive layers filters
  const [showCameras, setShowCameras] = useState(true);
  const [showHeatZones, setShowHeatZones] = useState(true);
  const [showIncidents, setShowIncidents] = useState(true);
  const [showSafeZones, setShowSafeZones] = useState(true);

  // Cameras list
  const cameras = useRef([
    { id: 'cam-1', name: 'CAM-CivicPlaza-01', x: 48, y: 52, range: 60, angle: 0, speed: 0.01, active: true },
    { id: 'cam-2', name: 'CAM-Transit-B2', x: 35, y: 78, range: 45, angle: Math.PI / 4, speed: 0.015, active: true },
    { id: 'cam-3', name: 'CAM-ParkEntry-08', x: 72, y: 28, range: 50, angle: Math.PI, speed: 0.008, active: true },
    { id: 'cam-4', name: 'CAM-WestMarket-12', x: 18, y: 42, range: 70, angle: -Math.PI / 2, speed: 0.005, active: false } // Disabled pending consent!
  ]);

  // Safe zones list
  const safeZones = useRef([
    { name: 'Civic Shelter A', x: 55, y: 48, capacity: 150 },
    { name: 'Metro Refuge Gate', x: 32, y: 82, capacity: 80 },
    { name: 'Community Center', x: 20, y: 38, capacity: 200 }
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let scanSweep = 0;

    const render = () => {
      // Handle responsive resize of canvas
      const container = canvas.parentElement;
      if (container) {
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      // Draw Grid paper style blueprint lines
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.03)';
      ctx.lineWidth = 1;
      const spacing = 20;
      for (let x = 0; x < w; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += spacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw vector concentric aesthetic municipal map rings
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.25, 0, Math.PI * 2);
      ctx.stroke();

      // Sweeping radar beam representing safety scanner
      scanSweep += 0.004;
      ctx.beginPath();
      ctx.moveTo(w / 2, h-20);
      ctx.lineTo(w / 2 + Math.cos(scanSweep) * w, h-20 + Math.sin(scanSweep) * w);
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.03)';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Show Citizen trust radius representation (Ghost mode effects)
      if (hoveredCoords) {
        const cx = (w * hoveredCoords.x) / 100;
        const cy = (h * hoveredCoords.y) / 100;

        ctx.strokeStyle = digitalRights.ghostMode 
          ? 'rgba(236, 72, 153, 0.15)' 
          : 'rgba(34, 197, 94, 0.15)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(cx, cy, digitalRights.trustRadius * 0.14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Draw Heat Zones (Crowd Bottleneck simulation)
      if (showHeatZones) {
        ctx.fillStyle = 'rgba(129, 140, 248, 0.08)';
        ctx.beginPath();
        ctx.arc(w * 0.35, h * 0.78, 60, 0, Math.PI * 2);
        ctx.fill();

        const pulse = (Math.sin(Date.now() / 600) + 1) / 2;
        ctx.fillStyle = `rgba(236, 72, 153, ${0.05 + pulse * 0.06})`;
        ctx.beginPath();
        ctx.arc(w * 0.48, h * 0.52, 70, 0, Math.PI * 2);
        ctx.fill();
      }

      // Render camera ranges and sweeping cones
      if (showCameras) {
        cameras.current.forEach((cam) => {
          const cx = (w * cam.x) / 100;
          const cy = (h * cam.y) / 100;

          if (cam.active) {
            // sweep angle calculation
            cam.angle += cam.speed;
            const startAngle = cam.angle - 0.5;
            const endAngle = cam.angle + 0.5;

            // Draw Sweeping Cone
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, cam.range, startAngle, endAngle);
            ctx.closePath();
            ctx.fillStyle = 'rgba(129, 140, 248, 0.04)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(129, 140, 248, 0.15)';
            ctx.stroke();

            // Draw Camera Core node
            ctx.fillStyle = '#818cf8';
            ctx.beginPath();
            ctx.arc(cx, cy, 5, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Disabled Camera representation from draft model
            ctx.fillStyle = 'rgba(100, 116, 139, 0.4)';
            ctx.beginPath();
            ctx.arc(cx, cy, 4, 0, Math.PI * 2);
            ctx.fill();

            // Dotted circle for boundaries
            ctx.strokeStyle = 'rgba(100, 116, 139, 0.2)';
            ctx.setLineDash([2, 4]);
            ctx.beginPath();
            ctx.arc(cx, cy, cam.range, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);
          }
        });
      }

      // Draw safe zones
      if (showSafeZones) {
        safeZones.current.forEach((sz) => {
          const sx = (w * sz.x) / 100;
          const sy = (h * sz.y) / 100;

          // green defensive glow circle
          ctx.strokeStyle = 'rgba(34, 197, 94, 0.3)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(sx, sy, 12, 0, Math.PI * 2);
          ctx.stroke();

          // core
          ctx.fillStyle = '#22c55e';
          ctx.beginPath();
          ctx.arc(sx, sy, 4, 0, Math.PI * 2);
          ctx.fill();

          // text identifier
          ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
          ctx.font = '8px var(--font-mono)';
          ctx.fillText('REFUGE', sx - 15, sy - 18);
        });
      }

      // Render Active Incidents
      if (showIncidents) {
        incidents.forEach((inc) => {
          const ix = (w * inc.x) / 100;
          const iy = (h * inc.y) / 100;
          const pulse = (Math.sin(Date.now() / 250 + inc.x) + 1) / 2;

          ctx.beginPath();
          ctx.arc(ix, iy, (8 + pulse * 6), 0, Math.PI * 2);
          
          if (inc.severity === 'high') {
            ctx.strokeStyle = `rgba(236, 72, 153, ${0.4 + pulse * 0.6})`;
            ctx.fillStyle = 'rgba(236, 72, 153, 0.25)';
          } else if (inc.severity === 'medium') {
            ctx.strokeStyle = `rgba(245, 158, 11, ${0.4 + pulse * 0.5})`;
            ctx.fillStyle = 'rgba(245, 158, 11, 0.2)';
          } else {
            ctx.strokeStyle = `rgba(129, 140, 248, ${0.4 + pulse * 0.4})`;
            ctx.fillStyle = 'rgba(129, 140, 248, 0.15)';
          }

          ctx.fill();
          ctx.stroke();

          // Center blinking point
          ctx.fillStyle = inc.severity === 'high' ? '#ec4899' : inc.severity === 'medium' ? '#f59e0b' : '#818cf8';
          ctx.beginPath();
          ctx.arc(ix, iy, 3.5, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [incidents, hoveredCoords, showCameras, showHeatZones, showIncidents, showSafeZones, digitalRights]);

  // Click handler to position and reveal reports coordinate pre-loads
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    // Convert pixels to 0-100 coordinate grid scale
    const rawX = Math.round((clickX / canvas.width) * 100);
    const rawY = Math.round((clickY / canvas.height) * 100);

    // Check if clicked near an existing incident
    let foundIncident = false;
    incidents.forEach((inc) => {
      const dist = Math.sqrt(Math.pow(inc.x - rawX, 2) + Math.pow(inc.y - rawY, 2));
      if (dist < 6) {
        setSelectedIncident(inc);
        foundIncident = true;
      }
    });

    if (!foundIncident) {
      setSelectedIncident(null);
      // Pre-fill a report at clicking coordinate
      const locationLabel = getDistrictNameByCoords(rawX, rawY);
      onReportIncidentAtCoords(rawX, rawY, locationLabel);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;

    const rawX = Math.round((clickX / canvas.width) * 100);
    const rawY = Math.round((clickY / canvas.height) * 100);

    setHoveredCoords({ x: rawX, y: rawY });
    setHoveredZone(getDistrictNameByCoords(rawX, rawY));
  };

  const getDistrictNameByCoords = (x: number, y: number) => {
    if (x > 40 && x < 60 && y > 40 && y < 65) return 'Civic Plaza Sector';
    if (x < 35 && y > 60) return 'South Subway Precinct';
    if (x > 60 && y < 35) return 'Greenfield Boulevard Corridor';
    if (x < 30 && y < 55) return 'Community Market District';
    return 'Residential Buffer Zone';
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      
      {/* Left column: Vector map viewport */}
      <div className="lg:col-span-8 flex flex-col space-y-4">
        
        {/* Map Header Panel */}
        <div className="glass-panel p-4 rounded-xl flex flex-wrap items-center justify-between gap-4 border border-slate-800/60 z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-950/80 rounded-lg border border-indigo-700/30 text-indigo-300">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-display font-bold text-white uppercase tracking-wider">Metropolitan Precinct Map</h2>
              <p className="text-[11px] font-mono text-slate-400">
                District Hover: <strong className="text-indigo-400">{hoveredZone || 'Awaiting Input'}</strong> 
                {hoveredCoords && ` [X: ${hoveredCoords.x}, Y: ${hoveredCoords.y}]`}
              </p>
            </div>
          </div>

          {/* Quick toggle filters */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowCameras(!showCameras)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all flex items-center gap-1.5 cursor-pointer ${
                showCameras 
                  ? 'bg-indigo-950/60 text-indigo-300 border-indigo-800/80 font-semibold' 
                  : 'bg-slate-900/30 text-slate-500 border-slate-800/60'
              }`}
            >
              <Eye className="w-3.5 h-3.5" /> Cameras ({cameras.current.length})
            </button>
            <button
              onClick={() => setShowHeatZones(!showHeatZones)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all flex items-center gap-1.5 cursor-pointer ${
                showHeatZones 
                  ? 'bg-pink-950/60 text-pink-300 border-pink-900/80 font-semibold' 
                  : 'bg-slate-900/30 text-slate-500 border-slate-800/60'
              }`}
            >
              <Radio className="w-3.5 h-3.5" /> Crowds
            </button>
            <button
              onClick={() => setShowIncidents(!showIncidents)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all flex items-center gap-1.5 cursor-pointer ${
                showIncidents 
                  ? 'bg-amber-950/60 text-amber-300 border-amber-900/80 font-semibold' 
                  : 'bg-slate-900/30 text-slate-500 border-slate-800/60'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" /> Incidents ({incidents.length})
            </button>
            <button
              onClick={() => setShowSafeZones(!showSafeZones)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all flex items-center gap-1.5 cursor-pointer ${
                showSafeZones 
                  ? 'bg-emerald-950/60 text-emerald-300 border-emerald-900/80 font-semibold' 
                  : 'bg-slate-900/30 text-slate-500 border-slate-800/60'
              }`}
            >
              <Shield className="w-3.5 h-3.5" /> Safe Zones
            </button>
          </div>
        </div>

        {/* Dynamic Vector Map Frame */}
        <div className="w-full h-[480px] md:h-[550px] glass-panel rounded-xl overflow-hidden relative group border border-slate-800/60 shadow-inner">
          <canvas
            ref={canvasRef}
            onClick={handleCanvasClick}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoveredCoords(null)}
            className="w-full h-full absolute inset-0 cursor-crosshair"
          />

          {/* Quick HUD guide popup in lower-left */}
          <div className="absolute bottom-4 left-4 bg-slate-950/80 border border-slate-800/80 rounded-lg p-2.5 max-w-[240px] z-10 pointer-events-none font-mono text-[10px] space-y-1">
            <div className="text-white font-semibold uppercase text-[11px] mb-1">Grid Interaction Mode</div>
            <div className="flex items-center gap-1.5 text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 shrink-0" />
              <span>Concentric Circles: Scanning Radius</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-pink-400 shrink-0" />
              <span>Ping circles: Click to inspect</span>
            </div>
            <div className="flex items-center gap-1.5 text-indigo-300 font-semibold pt-1">
              <Plus className="w-3 h-3 text-indigo-400" /> Click empty grid to report here
            </div>
          </div>

          {/* User coordinates guide flag when hovering */}
          {hoveredCoords && (
            <div 
              className="absolute pointer-events-none bg-slate-900/90 border border-slate-700 text-slate-200 text-[10px] font-mono px-2 py-1 rounded shadow-lg z-20"
              style={{ 
                left: `${Math.min(90, hoveredCoords.x + 4)}%`, 
                top: `${Math.min(90, hoveredCoords.y + 4)}%` 
              }}
            >
              SYS-GRID: X{hoveredCoords.x} Y{hoveredCoords.y}
            </div>
          )}

          {/* Active Shield details on target overlay */}
          {digitalRights.ghostMode && (
            <div className="absolute top-4 left-4 bg-pink-950/90 border border-pink-700/50 rounded-xl px-3 py-1.5 flex items-center gap-2 z-10">
              <Lock className="w-3.5 h-3.5 text-pink-400 animate-pulse" />
              <span className="text-[10px] font-mono text-pink-300 font-medium">Citizen Ghost Mode Active</span>
            </div>
          )}
        </div>

      </div>

      {/* Right column: Selected Incident Inspect & Details */}
      <div className="lg:col-span-4 flex flex-col space-y-6">
        
        {/* Inspection Panel */}
        <div className="glass-panel p-6 rounded-xl flex flex-col flex-1 border border-slate-800/60 justify-between">
          <div className="space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
              <h3 className="text-sm font-display font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Radio className="w-4 h-4 text-pink-400 shrink-0" />
                Target Node Inspector
              </h3>
              <span className="text-[10px] font-mono text-slate-500">Node Status API v1</span>
            </div>

            {selectedIncident ? (
              <div className="space-y-4">
                
                {/* ID Badge */}
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 bg-slate-800 border border-slate-700 rounded text-[10px] font-mono text-slate-400 uppercase">
                    {selectedIncident.id}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-semibold font-mono ${
                    selectedIncident.severity === 'high' 
                      ? 'bg-pink-950/50 text-pink-400 border border-pink-800/80' 
                      : selectedIncident.severity === 'medium'
                      ? 'bg-amber-950/50 text-amber-400 border border-amber-800/80'
                      : 'bg-indigo-950/50 text-indigo-400 border border-indigo-800/80'
                  }`}>
                    {selectedIncident.severity} priority
                  </span>
                </div>

                {/* Title and Description */}
                <div>
                  <h4 className="text-base font-display font-bold text-white leading-tight">{selectedIncident.title}</h4>
                  <p className="text-xs text-slate-300 mt-1.5 leading-relaxed font-sans">{selectedIncident.description}</p>
                </div>

                {/* Technical Coordinates Metadata card */}
                <div className="p-3.5 bg-slate-900/60 border border-slate-800 rounded-lg font-mono text-[11px] space-y-1.5 text-slate-400">
                  <div className="flex justify-between">
                    <span>Municipal Zone:</span>
                    <span className="text-white font-medium">{selectedIncident.locationName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Coordinates:</span>
                    <span className="text-indigo-400">Grid X{selectedIncident.x} • Y{selectedIncident.y}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Origin Source:</span>
                    <span className="text-emerald-400 uppercase font-semibold text-[10px]">{selectedIncident.reportedBy}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Obfuscated Fingerprint:</span>
                    <span className="text-indigo-300">{selectedIncident.anonymizedSig}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Resolution Status:</span>
                    <span className="text-amber-400 uppercase font-semibold text-[10px]">{selectedIncident.status}</span>
                  </div>
                </div>

                {/* Ethical Audit Explanatory Layer */}
                <div className="p-3 bg-fuchsia-950/10 border border-pink-900/30 rounded-lg text-[11px] space-y-1 leading-relaxed">
                  <div className="flex items-center gap-1.5 text-pink-400 font-semibold font-mono text-[10px] uppercase tracking-wider">
                    <Shield className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                    Ethics AI Guard Statement
                  </div>
                  <p className="text-slate-350">{selectedIncident.ethicsCheck || 'No specific automated auditing rules assigned to this citizen submission.'}</p>
                </div>

                {/* Simulated action triggers */}
                <div className="pt-2">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 text-[11px] text-slate-400 font-mono">
                      {selectedIncident.privacyShieldOn ? (
                        <span className="text-emerald-400 flex items-center gap-1 font-semibold">
                          <Lock className="w-3.5 h-3.5" /> Identity Obfuscation Locked
                        </span>
                      ) : (
                        <span className="text-pink-400 flex items-center gap-1 font-semibold">
                          <Eye className="w-3.5 h-3.5" /> Transient Open Access (Emergency SOS Override)
                        </span>
                      )}
                    </div>
                  </div>
                </div>

              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-slate-500 border border-slate-800">
                  <HelpCircle className="w-6 h-6 text-slate-600" />
                </div>
                <div>
                  <h4 className="text-sm font-display font-medium text-slate-300">No Target Incident Selected</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-[220px] mx-auto font-sans">
                    Click on any glowing concentric circle marker on District 09 map to inspect AI scanning feedback and safety details.
                  </p>
                </div>
              </div>
            )}

          </div>

          {/* Quick incident reporter prefilled CTA */}
          <div className="pt-6 border-t border-slate-800/80">
            <div className="bg-indigo-950/20 border border-indigo-900/40 rounded-xl p-4 space-y-3">
              <h4 className="text-xs font-display font-bold text-indigo-300 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                Collegiate Hackathon Context
              </h4>
              <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                Clicking anywhere on the vector canvas generates coordinates that pre-populate the Citizen Incident report form under "Community Reports" automatically.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
