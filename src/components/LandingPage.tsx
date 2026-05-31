import React, { useEffect, useRef, useState } from 'react';
import { Shield, Sparkles, AlertTriangle, Eye, Users, ChevronRight, Lock, ArrowRight, Activity, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface LandingPageProps {
  onLaunchDashboard: () => void;
  onExplorePrivacy: () => void;
  privacyPulseScore: number;
}

export default function LandingPage({ onLaunchDashboard, onExplorePrivacy, privacyPulseScore }: LandingPageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [rotation, setRotation] = useState({ x: 0.5, y: 0.6 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });

  // 3D holographic wireframe node structure
  const nodes = useRef([
    // Core towers / structures
    { x: -100, y: 0, z: -100, height: 180, color: '#818cf8', flex: 0.05 },
    { x: 100, y: 0, z: -100, height: 140, color: '#6366f1', flex: 0.08 },
    { x: 100, y: 0, z: 100, height: 210, color: '#4f46e5', flex: 0.12 },
    { x: -100, y: 0, z: 100, height: 120, color: '#a5b4fc', flex: 0.03 },
    { x: 0, y: 0, z: 0, height: 240, color: '#ec4899', isCore: true, flex: 0.2 }, // Central Security Hub
    
    // Safety sensor points
    { x: -150, y: 0, z: 50, height: 40, isSensor: true, state: 'normal', angle: 0 },
    { x: 150, y: 0, z: -50, height: 35, isSensor: true, state: 'scanning', angle: 2.1 },
    { x: 50, y: 0, z: 150, height: 45, isSensor: true, state: 'alert', angle: 4.5 },
    { x: -60, y: 0, z: -160, height: 50, isSensor: true, state: 'normal', angle: 1.2 },
  ]);

  // Rotated points projector
  const project = (x: number, y: number, z: number, thetaX: number, thetaY: number, size: { w: number; h: number }) => {
    // Rotate Y
    let cosRY = Math.cos(thetaY);
    let sinRY = Math.sin(thetaY);
    let x1 = x * cosRY - z * sinRY;
    let z1 = x * sinRY + z * cosRY;

    // Rotate X
    let cosRX = Math.cos(thetaX);
    let sinRX = Math.sin(thetaX);
    let y2 = y * cosRX - z1 * sinRX;
    let z2 = y * sinRX + z1 * cosRX;

    // Perspective projection
    const distance = 400;
    const scale = distance / (distance + z2);
    const projX = size.w / 2 + x1 * scale * 1.3;
    const projY = size.h / 2 + y2 * scale * 1.3;

    return { x: projX, y: projY, scale, depth: z2 };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let autoAngle = 0;

    const render = () => {
      // Resize to container
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== rect.width || canvas.height !== rect.height) {
        canvas.width = rect.width;
        canvas.height = rect.height;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const angleY = isDragging ? rotation.y : rotation.y + autoAngle * 0.4;
      const angleX = rotation.x; // pitch

      if (!isDragging) {
        autoAngle += 0.003;
      }

      const size = { w: canvas.width, h: canvas.height };

      // Draw Grid Floor lines
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      const gridExtend = 6;
      for (let i = -gridExtend; i <= gridExtend; i++) {
        // Z lines
        const pt1 = project(i * gridSize, 0, -gridExtend * gridSize, angleX, angleY, size);
        const pt2 = project(i * gridSize, 0, gridExtend * gridSize, angleX, angleY, size);
        ctx.beginPath();
        ctx.moveTo(pt1.x, pt1.y);
        ctx.lineTo(pt2.x, pt2.y);
        ctx.stroke();

        // X lines
        const pt3 = project(-gridExtend * gridSize, 0, i * gridSize, angleX, angleY, size);
        const pt4 = project(gridExtend * gridSize, 0, i * gridSize, angleX, angleY, size);
        ctx.beginPath();
        ctx.moveTo(pt3.x, pt3.y);
        ctx.lineTo(pt4.x, pt4.y);
        ctx.stroke();
      }

      // Draw Connection Pulses between nodes
      const centerPt = project(0, 0, 0, angleX, angleY, size);
      
      // Scanning Sweep Radius
      const sweepRadius = (Math.sin(Date.now() / 800) + 1) * 90 + 30;
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.08)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(centerPt.x, centerPt.y, sweepRadius, sweepRadius * Math.sin(angleX), 0, 0, Math.PI * 2);
      ctx.stroke();

      // Render wireframe buildings
      // Sort elements by depth to prevent overlaps
      const sortedElements: any[] = [];

      nodes.current.forEach((n, idx) => {
        const bottom = project(n.x, 0, n.z, angleX, angleY, size);
        const top = project(n.x, -n.height, n.z, angleX, angleY, size);
        sortedElements.push({ type: 'building', bottom, top, node: n, depth: (bottom.depth + top.depth) / 2 });
      });

      sortedElements.sort((a, b) => b.depth - a.depth);

      // Render sorted 3D elements
      sortedElements.forEach((el) => {
        const { bottom, top, node } = el;

        if (node.isSensor) {
          // Pulse light
          const pulse = (Math.sin(Date.now() / 300 + bottom.x) + 1) / 2;
          ctx.beginPath();
          ctx.arc(bottom.x, bottom.y - 30, 6 * bottom.scale, 0, Math.PI * 2);
          
          if (node.state === 'alert') {
            ctx.fillStyle = `rgba(236, 72, 153, ${0.4 + pulse * 0.5})`;
            ctx.strokeStyle = 'rgba(236, 72, 153, 0.8)';
            // Radar signal circles
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(bottom.x, bottom.y - 30, (15 + pulse * 20), (15 + pulse * 20) * Math.sin(angleX), 0, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(236, 72, 153, 0.2)';
            ctx.stroke();
          } else if (node.state === 'scanning') {
            ctx.fillStyle = `rgba(129, 140, 248, ${0.4 + pulse * 0.5})`;
            ctx.strokeStyle = 'rgba(129, 140, 248, 0.8)';
            ctx.stroke();
            // Cone of light
            ctx.beginPath();
            ctx.moveTo(bottom.x, bottom.y - 30);
            ctx.lineTo(bottom.x - 30 * bottom.scale, bottom.y + 40);
            ctx.lineTo(bottom.x + 30 * bottom.scale, bottom.y + 40);
            ctx.closePath();
            ctx.fillStyle = `rgba(129, 140, 248, ${0.01 + pulse * 0.05})`;
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(34, 197, 94, ${0.4 + pulse * 0.5})`;
            ctx.strokeStyle = 'rgba(34, 197, 94, 0.8)';
            ctx.stroke();
          }

          // Stick
          ctx.beginPath();
          ctx.moveTo(bottom.x, bottom.y);
          ctx.lineTo(bottom.x, bottom.y - 30);
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
          return;
        }

        // Draw Building base / box
        const w = 18 * bottom.scale;
        
        // draw main vertical columns
        ctx.beginPath();
        ctx.moveTo(bottom.x - w, bottom.y);
        ctx.lineTo(top.x - w, top.y);
        ctx.moveTo(bottom.x + w, bottom.y);
        ctx.lineTo(top.x + w, top.y);
        
        ctx.strokeStyle = node.isCore ? 'rgba(236, 72, 153, 0.25)' : 'rgba(129, 140, 248, 0.22)';
        ctx.lineWidth = node.isCore ? 1.5 : 1;
        ctx.stroke();

        // draw top cap
        ctx.beginPath();
        ctx.moveTo(top.x - w, top.y);
        ctx.lineTo(top.x + w, top.y);
        ctx.strokeStyle = node.isCore ? '#ec4899' : '#818cf8';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Draw node scanner rings
        ctx.beginPath();
        const midY = (bottom.y + top.y) / 2;
        const midW = w * 0.9;
        ctx.ellipse(top.x, top.y, w, w * Math.sin(angleX), 0, 0, Math.PI * 2);
        ctx.fillStyle = node.isCore ? 'rgba(236, 72, 153, 0.05)' : 'rgba(129, 140, 248, 0.03)';
        ctx.fill();
        ctx.stroke();

        // Floating holographic beacon over central core
        if (node.isCore) {
          const beaconY = top.y - 20 - Math.sin(Date.now() / 250) * 8;
          ctx.beginPath();
          ctx.arc(top.x, beaconY, 4, 0, Math.PI * 2);
          ctx.fillStyle = '#ec4899';
          ctx.shadowColor = '#ec4899';
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0; // reset
          
          // connecting pulse line to safety sensors
          ctx.setLineDash([2, 5]);
          ctx.beginPath();
          ctx.moveTo(top.x, beaconY);
          ctx.lineTo(centerPt.x, centerPt.y);
          ctx.strokeStyle = 'rgba(236, 72, 153, 0.3)';
          ctx.stroke();
          ctx.setLineDash([]);
        }
      });

      // Hologram ambient text overlays
      ctx.fillStyle = 'rgba(236, 72, 153, 0.8)';
      ctx.font = '9px var(--font-mono)';
      ctx.fillText('CORE TRUST HUB: ONLINE', centerPt.x + 15, centerPt.y - 5);
      
      ctx.fillStyle = 'rgba(129, 140, 248, 0.5)';
      ctx.fillText('SURVEILLANCE LEVEL: OPT-IN', centerPt.x + 15, centerPt.y + 10);

      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [rotation, isDragging]);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    dragStart.current = { x: e.clientX, y: e.clientY };
    setRotation((prev) => ({
      x: Math.max(0.2, Math.min(1.2, prev.x - dy * 0.005)),
      y: prev.y + dx * 0.005,
    }));
  };

  const handleMouseUp = () => setIsDragging(false);

  // Soft mouse-move perspective tilt states
  const [hoverTilt, setHoverTilt] = useState({ x: 0, y: 0 });
  const handleContainerMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    // Cap tilts to 4 degrees for soft, elegant reaction
    setHoverTilt({ x: x * 4, y: y * 4 });
  };

  return (
    <div className="relative min-h-[calc(100vh-64px)] flex flex-col items-center justify-between overflow-hidden px-4 md:px-8 py-10 preserve-3d">
      
      {/* Dynamic blurred atmospheric backdrops */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-indigo-500/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-pink-500/5 blur-[150px] pointer-events-none" />

      {/* Main Container */}
      <div 
        onMouseMove={handleContainerMouseMove}
        onMouseLeave={() => setHoverTilt({ x: 0, y: 0 })}
        className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 my-auto transition-transform duration-300 ease-out preserve-3d"
        style={{
          transform: `rotateY(${hoverTilt.x}deg) rotateX(${-hoverTilt.y}deg)`,
        }}
      >
        
        {/* Left column: High-impact copy */}
        <div 
          className="lg:col-span-6 flex flex-col text-left space-y-6 transition-transform duration-300 ease-out"
          style={{
            transform: `translate3d(${hoverTilt.x * 2}px, ${hoverTilt.y * 2}px, 15px)`
          }}
        >
          
          {/* Hackathon Badge */}
          <div className="inline-flex items-center space-x-2 bg-indigo-900/40 border border-indigo-700/50 px-3 py-1.5 rounded-full w-fit">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-pink-500"></span>
            </span>
            <span className="text-[11px] font-mono tracking-wider uppercase text-indigo-200">
              Precinct Security Trust Layer • Prototype v1.0
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-display font-bold tracking-tight leading-[1.1] text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-indigo-200">
            Safety Without <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-indigo-300 to-pink-400">
              Sacrificing Freedom.
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-slate-300 text-base sm:text-lg max-w-xl font-sans leading-relaxed">
            VeilWatch is an ethical civic safety intelligence platform. Instead of creating an invasive police state, we introduce a decentralized <strong className="text-indigo-300">Trust Layer</strong>—shielding citizen biometrics using identity abstraction, consensual emergency dispatch, and community voting.
          </p>

          {/* Key metrics grid */}
          <div className="grid grid-cols-3 gap-4 py-4 max-w-lg border-y border-slate-800/80">
            <div>
              <div className="text-2xl font-display font-semibold text-white">{privacyPulseScore}%</div>
              <div className="text-xs text-slate-400 font-mono flex items-center gap-1 mt-0.5">
                <Activity className="w-3.5 h-3.5 text-emerald-400" /> Privacy Pulse
              </div>
            </div>
            <div>
              <div className="text-2xl font-display font-semibold text-white">Anonymized</div>
              <div className="text-xs text-slate-400 font-mono flex items-center gap-1 mt-0.5">
                <Eye className="w-3.5 h-3.5 text-indigo-400" /> Vector Signatures
              </div>
            </div>
            <div>
              <div className="text-2xl font-display font-semibold text-white">Consent-Driven</div>
              <div className="text-xs text-slate-400 font-mono flex items-center gap-1 mt-0.5">
                <Users className="w-3.5 h-3.5 text-pink-400" /> SOS Override
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button
              onClick={onLaunchDashboard}
              className="px-6 py-3.5 rounded-xl font-medium text-sm text-slate-900 bg-indigo-300 hover:bg-indigo-200 hover:scale-[1.02] active:scale-95 transition-all text-center flex items-center justify-center gap-2 glow-accent cursor-pointer"
            >
              Launch Live Dashboard
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onExplorePrivacy}
              className="px-6 py-3.5 rounded-xl font-medium text-sm text-slate-200 bg-slate-900/60 hover:bg-slate-800/80 border border-slate-700/60 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-4 h-4 text-indigo-400" />
              Explore Privacy Shields
            </button>
          </div>

          {/* Tagline showing Student Authorship for realistic human-made vibe */}
          <div className="flex items-center gap-2 pt-2 text-xs text-slate-500 font-mono">
            <Sparkles className="w-4 h-4 text-pink-400" />
            <span>Built for the CivicTech 2026 Hackathon: "Surveillance vs Trust"</span>
          </div>
        </div>

        {/* Right column: Interactive 3D Wireframe Vector City Map */}
        <div 
          className="lg:col-span-6 flex flex-col items-center justify-center relative transition-transform duration-300 ease-out preserve-3d"
          style={{
            transform: `translate3d(${-hoverTilt.x * 2}px, ${-hoverTilt.y * 2}px, 25px) rotateY(${-hoverTilt.x * 0.5}deg) rotateX(${hoverTilt.y * 0.5}deg)`
          }}
        >
          
          {/* Surround frame to make the canvas look modular & embedded */}
          <div className="w-full max-w-md md:max-w-xl aspect-square glass-panel rounded-2xl p-4 relative overflow-hidden flex flex-col group">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live 3D City Wireframe Hologram
              </span>
              <span className="text-[10px] text-slate-500">Drag to Orbit / Touch to Pan</span>
            </div>

            {/* Glowing trust scoring rings */}
            <div className="absolute top-4 right-4 bg-indigo-950/80 border border-indigo-700/40 rounded-xl px-3 py-2 flex items-center gap-2.5 z-20 shadow-lg select-none">
              <div className="w-9 h-9 rounded-full border-2 border-indigo-500 flex items-center justify-center font-display font-semibold text-xs text-indigo-200 bg-slate-900">
                {privacyPulseScore}
              </div>
              <div>
                <div className="text-[11px] text-white font-medium">District Health Pulse</div>
                <div className="text-[9px] text-emerald-400 font-mono tracking-wider uppercase">Optimal Safe-Zone</div>
              </div>
            </div>

            {/* Interactive Vector Canvas */}
            <div className="flex-1 relative cursor-grab active:cursor-grabbing w-full overflow-hidden min-h-[300px]">
              <canvas
                ref={canvasRef}
                className="w-full h-full absolute inset-0"
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
              />
            </div>

            {/* Simulated alert alerts */}
            <div className="p-3 bg-slate-900/70 border-t border-slate-800/80 rounded-b-xl flex items-center justify-between text-[11px] font-mono">
              <div className="flex items-center gap-2 text-pink-400">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span className="animate-pulse">Active Vision Audit: CAM-Plaza scanning anomalies...</span>
              </div>
              <div className="bg-indigo-900/30 text-indigo-300 border border-indigo-800 px-2 py-0.5 rounded text-[10px]">
                Enforcing Blur
              </div>
            </div>
            
          </div>

          {/* Ambient tags around the frame as decor */}
          <div className="absolute -bottom-6 -left-6 bg-slate-950/90 border border-slate-800 rounded-lg p-2 px-3 shadow-xl z-20 flex items-center gap-2 text-[10px] font-mono hidden md:flex">
            <Shield className="w-3.5 h-3.5 text-indigo-400" />
            <span>Biometric Signatures Obfuscated</span>
          </div>

          <div className="absolute -top-6 -right-6 bg-slate-950/90 border border-slate-800 rounded-lg p-2 px-3 shadow-xl z-20 flex items-center gap-2 text-[10px] font-mono hidden md:flex">
            <Eye className="w-3.5 h-3.5 text-pink-400" />
            <span>Ephemeral Safe Zone: 60s deletion limit</span>
          </div>

        </div>

      </div>

      {/* Trust Layer summary card: Human-made descriptive details */}
      <div className="w-full max-w-7xl mx-auto mt-16 z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="glass-panel p-6 rounded-2xl flex flex-col space-y-3 border border-slate-800/60 relative group hover:border-slate-700/80 transition-all">
            <span className="absolute top-4 right-4 text-indigo-400/20 text-4xl font-display font-medium select-none">01</span>
            <div className="p-2.5 bg-indigo-900/30 rounded-xl w-fit">
              <Eye className="w-5 h-5 text-indigo-400" />
            </div>
            <h3 className="text-base font-display font-semibold text-white">Anonymized Facial Abstraction</h3>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              When cameras track the district, faces are instantly blurred on edge microchips and mapped into temporary 3D vector meshes. Biometrics are never written, ensuring citizens remain unidentifiable.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl flex flex-col space-y-3 border border-slate-800/60 relative group hover:border-slate-700/80 transition-all">
            <span className="absolute top-4 right-4 text-pink-400/20 text-4xl font-display font-medium select-none">02</span>
            <div className="p-2.5 bg-pink-900/30 rounded-xl w-fit">
              <Users className="w-5 h-5 text-pink-400" />
            </div>
            <h3 className="text-base font-display font-semibold text-white">Consensus-Based Auditing</h3>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              Permanent cameras cannot be installed unilaterally. Neighbors use decentralized cryptographically-secured consensus to vote on active surveillance ranges and ephemeral camera hours prior to launch.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl flex flex-col space-y-3 border border-slate-800/60 relative group hover:border-slate-700/80 transition-all">
            <span className="absolute top-4 right-4 text-emerald-400/20 text-4xl font-display font-medium select-none">03</span>
            <div className="p-2.5 bg-emerald-900/30 rounded-xl w-fit">
              <Shield className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-base font-display font-semibold text-white">Dynamic Safe Descents</h3>
            <p className="text-xs text-slate-400 font-sans leading-relaxed">
              Panic Mode immediately activates temporary permission overrides. A verified SOS authorizes responsive emergency monitoring and route vectors to certified local shelters, expiring automatically.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}
