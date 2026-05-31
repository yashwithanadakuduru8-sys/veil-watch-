import React, { useEffect, useState } from 'react';
import Navigation from './components/Navigation';
import LandingPage from './components/LandingPage';
import InteractiveMap from './components/InteractiveMap';
import IncidentAnalytics from './components/IncidentAnalytics';
import PrivacyCenter from './components/PrivacyCenter';
import EthicsPanel from './components/EthicsPanel';
import CommunityReports from './components/CommunityReports';
import MarketSolution from './components/MarketSolution';
import PanicControl from './components/PanicControl';
import AboutMission from './components/AboutMission';
import { Incident, PrivacyLog, ConsensusVote, DigitalRightsSettings } from './types';
import { Shield, Sparkles, RefreshCw, FileText, ArrowRight, Layers, Layout } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('landing');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [privacyLogs, setPrivacyLogs] = useState<PrivacyLog[]>([]);
  const [consensusVotes, setConsensusVotes] = useState<ConsensusVote[]>([]);
  const [panicActive, setPanicActive] = useState<boolean>(false);
  
  // Prefilled coords cache for map coordinate clicks
  const [prefilledCoords, setPrefilledCoords] = useState<{ x: number; y: number; label: string } | null>(null);

  // Initial user settings state
  const [digitalRights, setDigitalRights] = useState<DigitalRightsSettings>({
    ghostMode: true,
    trustRadius: 400,
    consentAutoShare: true,
    tempVisionDuration: 10,
    anonymizedSignatureType: 'vector'
  });

  // Track page-wide mouse movement for perspective tilting
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize values between -1 and 1
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Handle Tab changes with contextual smooth scrolling back to top of workspace
  const handleChangeTab = (tabId: string) => {
    setCurrentTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Calculate an interactive dynamic "Privacy Health Score" based on state configuration
  const calculatePrivacyPulseScore = () => {
    let baseScore = 75;
    if (digitalRights.ghostMode) baseScore += 12;
    if (digitalRights.anonymizedSignatureType === 'vector') baseScore += 5;
    if (digitalRights.anonymizedSignatureType === 'hash') baseScore += 8;
    if (digitalRights.trustRadius > 600) baseScore += 3;
    if (panicActive) baseScore -= 15; // Decreases temporarily when live SOS bypass active
    return Math.min(100, Math.max(10, baseScore));
  };

  const privacyPulseScore = calculatePrivacyPulseScore();

  // Load and sync feeds with Express Full-Stack Server
  const fetchAllFeeds = async () => {
    try {
      const incRes = await fetch('/api/incidents');
      if (incRes.ok) {
        const data = await incRes.json();
        setIncidents(data);
      }

      const logRes = await fetch('/api/privacy-logs');
      if (logRes.ok) {
        const data = await logRes.json();
        setPrivacyLogs(data);
      }

      const voteRes = await fetch('/api/consensus-votes');
      if (voteRes.ok) {
        const data = await voteRes.json();
        setConsensusVotes(data);
      }

      const panicRes = await fetch('/api/panic-state');
      if (panicRes.ok) {
        const data = await panicRes.json();
        setPanicActive(data.panicActive);
      }
    } catch (err) {
      console.warn('API fetch error. Launching high-fidelity static fallback indexes for offline client rendering.', err);
      // Fallback local initializers for sandbox compilation if Express is waking up
      initializeFallbackData();
    }
  };

  const initializeFallbackData = () => {
    // Initializers
    if (incidents.length === 0) {
      setIncidents([
        {
          id: 'inc-f1',
          title: 'Suspicious suitcase left at Central Steps',
          description: 'An unattended black backpack has been left on the steps of the Civic Hall for over 45 minutes.',
          type: 'suspicious',
          severity: 'medium',
          locationName: 'Civic Plaza Central Steps',
          x: 48,
          y: 52,
          timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
          privacyShieldOn: true,
          anonymizedSig: 'SIG-HASH-38E9B',
          status: 'active',
          reportedBy: 'ai_camera'
        },
        {
          id: 'inc-f2',
          title: 'Direct Panic Emergency Override',
          description: 'Citizen SOS signals triggered coordinates, authorizing ephemeral live connection bypass.',
          type: 'emergency',
          severity: 'high',
          locationName: 'Greenfield Alleyway',
          x: 72,
          y: 28,
          timestamp: new Date(Date.now() - 1000 * 60 * 3).toISOString(),
          privacyShieldOn: false,
          anonymizedSig: 'SOS-TEMPORARY-ACCESS',
          status: 'active',
          reportedBy: 'citizen'
        }
      ]);
    }

    if (privacyLogs.length === 0) {
      setPrivacyLogs([
        {
          id: 'log-f1',
          cameraLocation: 'CAM-CivicPlaza-01',
          actionTaken: 'Facial obfuscation active: Raw feeds deleted in 60s, converted to vector signatures.',
          timestamp: new Date().toISOString(),
          trustScoreImpact: 5,
          ethicsCheckPassed: true,
          reason: 'Shield active: Obfuscated 18 pedestrian nodes.'
        },
        {
          id: 'log-f2',
          cameraLocation: 'CAM-Transit-B2',
          actionTaken: 'Facial obfuscation active: Math vector model generated for crowd estimation.',
          timestamp: new Date(Date.now() - 15000).toISOString(),
          trustScoreImpact: 4,
          ethicsCheckPassed: true,
          reason: 'Biometric values truncated at edge.'
        }
      ]);
    }

    if (consensusVotes.length === 0) {
      setConsensusVotes([
        {
          id: 'vote-f1',
          cameraZone: 'Westside Library Complex',
          proposal: 'Install Temporary Vision feed around outer bike racks (9 PM to 6 AM).',
          description: 'Due to repeated bicycle theft, requesting coordinates tracking. Obfuscation filters convert elements to simple skeletal box outlines.',
          votesYes: 184,
          votesNo: 62,
          expiresIn: '4 days left',
          voted: null,
          privacyRating: 88
        },
        {
          id: 'vote-f2',
          cameraZone: 'Greenfield Park Sandbox Area',
          proposal: 'Identify and flag un-escorted minors via active bio-matching.',
          description: 'Biometric profiling to verify child guardian presence. Real-name match lists.',
          votesYes: 32,
          votesNo: 295,
          expiresIn: '7 days left',
          voted: null,
          privacyRating: 15
        }
      ]);
    }
  };

  useEffect(() => {
    fetchAllFeeds();
    const timer = setInterval(fetchAllFeeds, 6000); // Poll feeds every 6s to feel real-time!
    return () => clearInterval(timer);
  }, []);

  const handleUpdateDigitalRights = (newRights: Partial<DigitalRightsSettings>) => {
    setDigitalRights((prev) => ({ ...prev, ...newRights }));
  };

  // User click coordinate reporting
  const handleReportIncidentAtCoords = (x: number, y: number, name: string) => {
    setPrefilledCoords({ x, y, label: name });
    setCurrentTab('community'); // Shift tabs directly to community submissions page
  };

  const handleClearPrefilledCoords = () => {
    setPrefilledCoords(null);
  };

  const handleAddIncident = async (incidentData: { title: string; description: string; type: string; severity: string; locationName: string; x: number; y: number }) => {
    try {
      const res = await fetch('/api/incidents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(incidentData)
      });
      if (res.ok) {
        fetchAllFeeds();
        return true;
      }
    } catch (err) {
      console.warn('Network alert, appending reported incident locally.', err);
      // fallback append
      const fallbackNew: Incident = {
        id: `inc-local-${Date.now()}`,
        title: incidentData.title,
        description: incidentData.description,
        type: incidentData.type as any,
        severity: incidentData.severity as any,
        locationName: incidentData.locationName,
        x: incidentData.x,
        y: incidentData.y,
        timestamp: new Date().toISOString(),
        privacyShieldOn: true,
        anonymizedSig: 'SIG-FALLBACK-L99',
        status: 'active',
        reportedBy: 'citizen'
      };
      setIncidents((prev) => [fallbackNew, ...prev]);
      return true;
    }
    return false;
  };

  const handleCastVote = async (id: string, vote: 'yes' | 'no') => {
    try {
      const res = await fetch(`/api/consensus-votes/${id}/vote`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ vote })
      });
      if (res.ok) {
        fetchAllFeeds();
        return true;
      }
    } catch (err) {
      console.warn('Voting API offline, simulating vote cast locally.', err);
      setConsensusVotes((prev) =>
        prev.map((proposal) => {
          if (proposal.id === id) {
            return {
              ...proposal,
              votesYes: vote === 'yes' ? proposal.votesYes + 1 : proposal.votesYes,
              votesNo: vote === 'no' ? proposal.votesNo + 1 : proposal.votesNo,
              voted: vote
            };
          }
          return proposal;
        })
      );
      return true;
    }
    return false;
  };

  const handleTogglePanic = async (active: boolean, x?: number, y?: number) => {
    try {
      const res = await fetch('/api/panic-state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active, x, y })
      });
      if (res.ok) {
        fetchAllFeeds();
        return true;
      }
    } catch (err) {
      console.warn('Panic override route offline. Mocking SOS toggle locally.', err);
      setPanicActive(active);
      if (active) {
        // Appends emergency log fallback
        const panicMock: Incident = {
          id: `inc-panic-f-${Date.now()}`,
          title: 'CRITICAL: Offline Emergency SOS Activated',
          description: 'Distress coordination stream engaged locally. Raw identities temporarily un-masked in active zone.',
          type: 'emergency',
          severity: 'high',
          locationName: `Precinct Grid Target (${x || 50}, ${y || 50})`,
          x: x || 50,
          y: y || 50,
          timestamp: new Date().toISOString(),
          privacyShieldOn: false,
          anonymizedSig: 'SOS-UN-SHIELDED-BYPASS',
          status: 'active',
          reportedBy: 'citizen'
        };
        setIncidents((prev) => [panicMock, ...prev]);
      }
      return true;
    }
    return false;
  };

  const handleExportDataReport = () => {
    window.location.href = '/api/export-data';
  };

  // Gentle tactile mouse perspective transform
  const getPerspectiveStyle = () => {
    return {
      transform: `rotateX(${mousePos.y * -4}deg) rotateY(${mousePos.x * 4}deg) translate3d(0, 0, 0)`,
      transformStyle: 'preserve-3d' as const,
      transition: 'transform 0.4s cubic-bezier(0.1, 0.75, 0.25, 1)'
    };
  };

  return (
    <div className="min-h-screen bg-[#0c0f1d] flex flex-col justify-between selection:bg-indigo-500/30 selection:text-white font-sans text-slate-100 overflow-x-hidden relative">
      
      {/* Background Holographic Coordinate Net (shifts on mouse coordinates) */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.035] transition-transform duration-300 ease-out z-0"
        style={{
          backgroundImage: 'radial-gradient(circle, #818cf8 1px, transparent 1px), linear-gradient(to right, rgba(129,140,248,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(129,140,248,0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px, 80px 80px, 80px 80px',
          transform: `translate3d(${mousePos.x * 25}px, ${mousePos.y * 25}px, -150px) rotateX(${15 + mousePos.y * 4}deg) rotateY(${-15 + mousePos.x * 4}deg)`,
          transformStyle: 'preserve-3d'
        }}
      />

      {/* Floating Ambient Glowing Particle Fields */}
      <div className="absolute top-[30vh] left-5 w-[450px] height-[450px] bg-indigo-500/5 rounded-full blur-[160px] pointer-events-none z-0 float-slow" />
      <div className="absolute top-[120vh] right-10 w-[500px] height-[500px] bg-pink-500/5 rounded-full blur-[180px] pointer-events-none z-0 float-slow-delay-1" />
      <div className="absolute top-[280vh] left-1/3 w-[600px] height-[600px] bg-indigo-500/3 rounded-full blur-[200px] pointer-events-none z-0 float-slow-delay-2" />

      {/* Universal Sticky Glass-morph Navigation Rail */}
      <Navigation
        currentTab={currentTab}
        onChangeTab={handleChangeTab}
        ghostMode={digitalRights.ghostMode}
        panicActive={panicActive}
        privacyPulseScore={privacyPulseScore}
      />

      {/* Core Platform Container Layout */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col justify-center relative z-10 perspective-container">
        
        <motion.div
          style={getPerspectiveStyle()}
          className="w-full glass-panel rounded-3xl border border-indigo-500/10 p-5 md:p-8 shadow-[20px_25px_60px_rgba(0,0,0,0.6)] glow-lavender preserve-3d"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="w-full flex-1"
            >
              {currentTab === 'landing' && (
                <LandingPage
                  onLaunchDashboard={() => setCurrentTab('map')}
                  onExplorePrivacy={() => setCurrentTab('privacy')}
                  privacyPulseScore={privacyPulseScore}
                />
              )}

              {currentTab === 'map' && (
                <InteractiveMap
                  incidents={incidents}
                  onReportIncidentAtCoords={handleReportIncidentAtCoords}
                  digitalRights={digitalRights}
                />
              )}

              {currentTab === 'analytics' && (
                <IncidentAnalytics />
              )}

              {currentTab === 'privacy' && (
                <PrivacyCenter
                  logs={privacyLogs}
                  digitalRights={digitalRights}
                  onUpdateDigitalRights={handleUpdateDigitalRights}
                  privacyPulseScore={privacyPulseScore}
                />
              )}

              {currentTab === 'ethics' && (
                <EthicsPanel />
              )}

              {currentTab === 'community' && (
                <CommunityReports
                  incidents={incidents}
                  onAddIncident={handleAddIncident}
                  prefilledCoords={prefilledCoords}
                  onClearPrefilledCoords={handleClearPrefilledCoords}
                  consensusVotes={consensusVotes}
                  onCastVote={handleCastVote}
                />
              )}

              {currentTab === 'market' && (
                <MarketSolution />
              )}

              {currentTab === 'panic' && (
                <PanicControl
                  panicActive={panicActive}
                  onTogglePanic={handleTogglePanic}
                />
              )}

              {currentTab === 'about' && (
                <AboutMission />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

      </main>

      {/* College Hackathon Startup Footer Segment: Handcrafted detail styling */}
      <footer className="w-full border-t border-slate-900 bg-slate-950/60 py-10 z-10 font-mono text-[11px] text-slate-505">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Logo segment */}
          <div className="md:col-span-4 flex items-center gap-2.5">
            <div className="p-1.5 bg-indigo-950/50 rounded-lg border border-indigo-900/40 text-indigo-400">
              <Shield className="w-4.5 h-4.5" />
            </div>
            <div>
              <div className="text-white font-display font-bold text-xs uppercase tracking-wider">VeilWatch Precinct AI</div>
              <p className="text-[10px] text-slate-500 font-sans mt-0.5 leading-relaxed">Privacy-First Ethical Surveillance Platform</p>
            </div>
          </div>

          {/* Core concept outline */}
          <div className="md:col-span-4 text-left md:text-center text-slate-500 font-sans leading-relaxed">
            Designed and built for the <strong>CivicTech 2026 Hackathon</strong>. Tested with live Node.js Express controllers and Gemini 3.5-flash audit frameworks.
          </div>

          {/* Action trigger links */}
          <div className="md:col-span-4 flex justify-start md:justify-end gap-4 flex-wrap items-center">
            
            <button
              onClick={handleExportDataReport}
              className="px-3.5 py-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 transition-all font-mono text-[10px] uppercase flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-indigo-400" />
              Download GDPR Surveillance Report
            </button>

            <span className="text-slate-600">© 2026 VeilWatch Co • MIT Open</span>
          </div>

        </div>
      </footer>

    </div>
  );
}
