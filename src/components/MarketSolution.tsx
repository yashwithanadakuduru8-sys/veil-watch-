import React, { useState, useEffect } from 'react';
import { 
  Building, 
  Cpu, 
  Coins, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingCart, 
  Check, 
  Calculator, 
  Plus, 
  Send, 
  Layers, 
  Globe, 
  Sliders, 
  Briefcase,
  AlertTriangle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TickerAsset {
  symbol: string;
  name: string;
  price: number;
  change: number;
  type: 'crypto' | 'hardware' | 'credit';
}

interface CityRFP {
  id: string;
  city: string;
  region: string;
  requiredAnonymity: string;
  population: number;
  budget: number;
  status: 'open' | 'bidded' | 'closed';
  bidsCount: number;
  timeLeft: string;
}

export default function MarketSolution() {
  // Live ticker status state
  const [ticker, setTicker] = useState<TickerAsset[]>([
    { symbol: 'VW-GOV', name: 'VeilWatch Governance Utility Units', price: 4.18, change: 2.34, type: 'crypto' },
    { symbol: 'VW-VCX', name: 'Vector Compute Exchange Units', price: 0.082, change: -1.12, type: 'crypto' },
    { symbol: 'SEC-CAM-V2', name: 'Enclave-Cam L0 Hardware Module', price: 189.50, change: 0.25, type: 'hardware' },
    { symbol: 'VW-SERVER-NODE', name: 'Local Consensus Server Blade', price: 420.00, change: 1.05, type: 'hardware' },
    { symbol: 'CIT-TRUST', name: 'District Citizen Trust Credit Index', price: 12.45, change: 4.88, type: 'credit' }
  ]);

  // City bids/RFP simulated database
  const [cityRFPs, setCityRFPs] = useState<CityRFP[]>([
    {
      id: 'rfp-1',
      city: 'Paris District 4',
      region: 'France',
      requiredAnonymity: 'Ghost-Mode Hash',
      population: 85000,
      budget: 125000,
      status: 'open',
      bidsCount: 4,
      timeLeft: '18h 40m'
    },
    {
      id: 'rfp-2',
      city: 'Tokyo Shibuya Crossing',
      region: 'Japan',
      requiredAnonymity: 'Named Vector Signature',
      population: 220000,
      budget: 340000,
      status: 'open',
      bidsCount: 11,
      timeLeft: '2d 4h'
    },
    {
      id: 'rfp-3',
      city: 'San Francisco SOMA',
      region: 'United States',
      requiredAnonymity: 'Complete Ghost-Mode Hash',
      population: 45000,
      budget: 95000,
      status: 'bidded',
      bidsCount: 3,
      timeLeft: '5h 12m'
    },
    {
      id: 'rfp-4',
      city: 'Munich Altstadt',
      region: 'Germany',
      requiredAnonymity: 'Pixel Blur Thresholds',
      population: 98000,
      budget: 140000,
      status: 'open',
      bidsCount: 2,
      timeLeft: '5d 9h'
    }
  ]);

  // Form states for manual bidding
  const [targetRFP, setTargetRFP] = useState<string>('rfp-1');
  const [bidValue, setBidValue] = useState<number>(115000);
  const [bidNotes, setBidNotes] = useState<string>('');
  const [submittedBidStatus, setSubmittedBidStatus] = useState<string | null>(null);

  // Calculator configurations
  const [population, setPopulation] = useState<number>(35000);
  const [anonymityTier, setAnonymityTier] = useState<'blur' | 'vector' | 'hash'>('vector');
  const [hardwareQty, setHardwareQty] = useState<number>(8);
  const [consensusNodeAudit, setConsensusNodeAudit] = useState<boolean>(true);

  // Cart / Procurement simulate
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);

  // Update ticker values slowly for realism
  useEffect(() => {
    const interval = setInterval(() => {
      setTicker(prev => 
        prev.map(asset => {
          const delta = (Math.random() - 0.48) * 0.15; // slightly positive drift
          const randomFactor = (Math.random() - 0.5) * 1.5;
          const newPrice = Math.max(0.01, asset.price + delta);
          const newChange = asset.change + randomFactor * 0.2;
          return {
            ...asset,
            price: parseFloat(newPrice.toFixed(2)),
            change: parseFloat(newChange.toFixed(2))
          };
        })
      );
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  // Submit Bid Logic
  const handlePlaceBidSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedRFP = cityRFPs.find(r => r.id === targetRFP);
    if (!selectedRFP) return;

    if (bidValue <= 0) {
      alert('Please state a valid contract bid amount.');
      return;
    }

    setSubmittedBidStatus("TRANSMITTING_TO_LEDGER");
    
    setTimeout(() => {
      setCityRFPs(prev => 
        prev.map(r => {
          if (r.id === targetRFP) {
            return {
              ...r,
              bidsCount: r.bidsCount + 1,
              status: 'bidded',
              budget: Math.min(r.budget, bidValue) // Simulation shows direct ledger competitive bid
            };
          }
          return r;
        })
      );
      setSubmittedBidStatus("COMMITTED_SUCCESSFULLY");
      setTimeout(() => {
        setSubmittedBidStatus(null);
        setBidNotes('');
      }, 4000);
    }, 1500);
  };

  // Perform License Math
  const getAnonymityCostCoefficient = () => {
    switch(anonymityTier) {
      case 'blur': return 0.02; // $0.02 per citizen / month
      case 'vector': return 0.055; // $0.055 per citizen
      case 'hash': return 0.095; // $0.095 representing total Ghost cryptomaps
    }
  };

  const getAnonymityImpactLabel = () => {
    switch(anonymityTier) {
      case 'blur': return { impact: '+8%', color: 'text-indigo-400', label: 'Satisfactory local standard. Vulnerable to edge structural re-identification.' };
      case 'vector': return { impact: '+22%', color: 'text-sky-400', label: 'High Trust standard. Keeps individual identity decoupled under raw multi-grid nodes.' };
      case 'hash': return { impact: '+45%', color: 'text-emerald-400', label: 'Extreme Trust benchmark. Strict zero-knowledge spatial hashing. Ingress raw photos destroyed instantly.' };
    }
  };

  const monthlyLicensingFee = population * getAnonymityCostCoefficient() + (consensusNodeAudit ? 350 : 0);
  const hardwareCAPEX = hardwareQty * 189.50 + Math.ceil(hardwareQty / 8) * 420.00; // Includes nodes plus required consensus server hubs for every 8 nodes
  const projectedImpact = getAnonymityImpactLabel();

  // Procurement Action
  const handleProcureHardwareSim = (itemName: string, cost: number) => {
    setCheckoutNotice(`TRANSMITTING PROCUREMENT: Placing automated transaction request for 1x unit of ${itemName} (${cost.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}). Real-time blockchain ledger invoice synchronized.`);
    setTimeout(() => {
      setCheckoutNotice(`DEPOSITED: Hardware procurement request completed successfully. Initial local hardware node keys distributed via cryptographic consensus signature hash SEC-TX-${Math.floor(Math.random()*100000)}.`);
      setTimeout(() => {
        setCheckoutNotice(null);
      }, 5000);
    }, 2005);
  };

  return (
    <div className="space-y-12">
      
      {/* 2. Top Header Title Plate */}
      <div className="text-left border-b border-slate-800/80 pb-6">
        <div className="inline-flex items-center space-x-2 bg-emerald-950/40 border border-emerald-500/30 px-3.5 py-1.5 rounded-full mb-3 text-emerald-400 font-mono text-[10px] uppercase tracking-wider">
          <TrendingUp className="w-3.5 h-3.5" />
          <span>Real-Time Market Ledger online</span>
        </div>
        <h2 className="text-3xl font-display font-black text-white tracking-tight flex items-center gap-2">
          Municipal Licensing & Hardware Solutions
        </h2>
        <p className="text-sm text-slate-400 max-w-3xl mt-2 font-sans leading-relaxed">
          Procure next-generation privacy-respecting hardware nodes, calculate live localized licensing budgets, and review decentralized surveillance contracts on our continuous, consensus-validated utility market.
        </p>
      </div>

      {/* 2. Real-Time Price Ticker tape */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {ticker.map((asset, idx) => (
          <div 
            key={asset.symbol}
            className="bg-[#0e1226]/85 border border-slate-800/85 rounded-2xl p-4 flex flex-col justify-between shadow-md relative overflow-hidden"
          >
            {/* Ambient pulse */}
            <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-emerald-400/40 animate-ping" />
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono font-bold text-slate-400 px-2 py-0.5 bg-slate-900/60 rounded-md border border-slate-800">
                {asset.symbol}
              </span>
              <span className={`text-[10px] font-mono flex items-center gap-1 font-bold ${
                asset.change >= 0 ? 'text-emerald-400' : 'text-pink-400'
              }`}>
                {asset.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {asset.change >= 0 ? '+' : ''}{asset.change}%
              </span>
            </div>
            
            <div className="mt-3">
              <div className="text-xl font-mono font-black text-white">
                {asset.symbol === 'VW-VCX' ? `$${asset.price}` : `$${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
              </div>
              <div className="text-[9px] text-slate-500 font-sans truncate mt-0.5">
                {asset.name}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Main Configurator Block: Calculator Left, RFP Ledger/Bidding Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Cost & Compliance Calculator (7 Cols) */}
        <div className="lg:col-span-7 bg-[#0e1226]/60 rounded-3xl border border-indigo-500/10 p-5 md:p-7 shadow-2xl backdrop-blur-xl relative space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-800/60 pb-4">
            <Calculator className="w-5 h-5 text-indigo-400" />
            <div>
              <h3 className="font-display font-extrabold text-white text-lg">Civic Integration Cost Estimator</h3>
              <p className="text-[11px] text-slate-400 font-sans">Simulate continuous edge licensing and upfront hardware capital expenses</p>
            </div>
          </div>

          <div className="space-y-5">
            {/* 1. Population Setting */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-slate-300 uppercase tracking-wider flex items-center gap-1.5 font-bold">
                  <Globe className="w-3.5 h-3.5 text-indigo-400" /> Target Citizen Population
                </span>
                <span className="text-indigo-300 font-black text-sm bg-indigo-950/40 border border-indigo-900/60 px-2 py-0.5 rounded">
                  {population.toLocaleString('en-US')} citizens
                </span>
              </div>
              <input 
                type="range"
                min="5000"
                max="250000"
                step="5000"
                value={population}
                onChange={(e) => setPopulation(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-indigo-400"
              />
              <div className="flex justify-between text-[9px] text-slate-500 font-mono">
                <span>5,000 (Small Precinct)</span>
                <span>125,000 (Mid Metro)</span>
                <span>250,000 (Dense District)</span>
              </div>
            </div>

            {/* 2. Cryptographic Anonymization Level Selection */}
            <div className="space-y-2.5">
              <label className="text-xs font-mono text-slate-300 uppercase tracking-wider font-bold flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-indigo-400" /> Cryptographic Privacy Tier
              </label>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                
                <button
                  type="button"
                  onClick={() => setAnonymityTier('blur')}
                  className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    anonymityTier === 'blur' 
                      ? 'bg-indigo-950/20 border-indigo-500/50 text-indigo-200' 
                      : 'bg-slate-950/40 border-slate-900 text-slate-400 hover:border-slate-800'
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-xs font-bold font-mono">Pixel Blur Only</span>
                    <span className="text-[10px] text-slate-500">$0.02/c.m</span>
                  </div>
                  <p className="text-[9px] text-slate-400 mt-2 font-sans">
                    Basic static masking applied server-side. Low bandwidth requirements.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setAnonymityTier('vector')}
                  className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    anonymityTier === 'vector' 
                      ? 'bg-indigo-950/20 border-indigo-500/50 text-indigo-200' 
                      : 'bg-slate-950/40 border-slate-900 text-slate-400 hover:border-slate-800'
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-xs font-bold font-mono">Vector Signature</span>
                    <span className="text-[10px] text-indigo-400 font-bold">$0.055/c.m</span>
                  </div>
                  <p className="text-[9px] text-slate-400 mt-2 font-sans">
                    Transforms video feed vectors to coordinates. Individual outlines anonymized.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setAnonymityTier('hash')}
                  className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all cursor-pointer ${
                    anonymityTier === 'hash' 
                      ? 'bg-indigo-950/20 border-indigo-500/50 text-indigo-200' 
                      : 'bg-slate-950/40 border-slate-900 text-slate-400 hover:border-slate-800'
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <span className="text-xs font-bold font-mono">Ghost Hash Mask</span>
                    <span className="text-[10px] text-emerald-400 font-bold">$0.095/c.m</span>
                  </div>
                  <p className="text-[9px] text-slate-400 mt-2 font-sans">
                    Guarantees absolute zero-knowledge privacy. Generates temporal nonces only.
                  </p>
                </button>

              </div>
            </div>

            {/* 3. Hardware cameras setup quantity */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-300 uppercase tracking-wider font-bold flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-indigo-400" /> Edge AI Camera Nodes
                  </span>
                  <span className="font-extrabold text-white text-xs">{hardwareQty} Units</span>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setHardwareQty(prev => Math.max(1, prev - 1))}
                    type="button"
                    className="w-10 h-9 p-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 font-bold text-center text-white"
                  >
                    -
                  </button>
                  <input 
                    type="number"
                    min="1"
                    max="100"
                    value={hardwareQty}
                    onChange={(e) => setHardwareQty(Math.max(1, Number(e.target.value)))}
                    className="flex-1 h-9 rounded-lg bg-slate-950 border border-slate-800 text-center text-xs font-semibold focus:outline-none focus:border-indigo-500 text-white"
                  />
                  <button 
                    onClick={() => setHardwareQty(prev => Math.min(100, prev + 1))}
                    type="button"
                    className="w-10 h-9 p-1.5 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 font-bold text-center text-white"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Toggle auditing module */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-300 uppercase tracking-wider font-bold flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-indigo-400" /> Decentralized Auditor
                </label>
                <button
                  type="button"
                  onClick={() => setConsensusNodeAudit(prev => !prev)}
                  className={`w-full h-9 rounded-lg border flex items-center justify-between px-3.5 transition-all text-xs font-semibold cursor-pointer ${
                    consensusNodeAudit 
                      ? 'bg-indigo-950/20 border-indigo-500/40 text-indigo-300' 
                      : 'bg-slate-950 border-slate-800 text-slate-500'
                  }`}
                >
                  <span className="font-sans">Continuous Consensus Audit</span>
                  <span className="font-mono text-[10px] bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800 block text-indigo-300">
                    {consensusNodeAudit ? '+$350/mo Enabled' : 'Disabled'}
                  </span>
                </button>
              </div>

            </div>

          </div>

          {/* Calculator Output Plate */}
          <div className="bg-[#0b0c16] rounded-2xl border border-slate-800 p-4 grid grid-cols-1 md:grid-cols-3 gap-4 inline-flex w-full">
            
            <div className="flex flex-col justify-center">
              <span className="text-[9px] font-mono uppercase tracking-wider text-slate-500">Monthly License Subscription</span>
              <span className="text-lg font-mono font-black text-indigo-300 mt-1">
                ${monthlyLicensingFee.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="text-[8px] font-sans text-slate-500 leading-none mt-0.5">Recurring operations fee</span>
            </div>

            <div className="flex flex-col justify-center border-t md:border-t-0 md:border-x border-slate-850 px-0 md:px-4 py-2 md:py-0">
              <span className="text-[9px] font-mono uppercase tracking-wider text-slate-500">Upfront Capital Budget</span>
              <span className="text-lg font-mono font-black text-white mt-1">
                ${hardwareCAPEX.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
              <span className="text-[8px] font-sans text-slate-500 leading-none mt-0.5">Includes setup camera + server hub</span>
            </div>

            <div className="flex flex-col justify-center">
              <span className="text-[9px] font-mono uppercase tracking-wider text-slate-500">Projected Privacy Trust Rank</span>
              <span className={`text-lg font-mono font-black mt-1 flex items-center gap-1 leading-none ${projectedImpact.color}`}>
                {projectedImpact.impact}
              </span>
              <span className="text-[9px] font-sans text-slate-400 mt-1 leading-normal">
                {projectedImpact.label}
              </span>
            </div>

          </div>

        </div>

        {/* Right Side: Active City RFP Ledger & Interactive Bid Terminal (5 Cols) */}
        <div className="lg:col-span-5 bg-[#0e1226]/60 rounded-3xl border border-indigo-500/10 p-5 md:p-7 shadow-2xl backdrop-blur-xl space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-800/60 pb-4">
            <Briefcase className="w-5 h-5 text-indigo-400" />
            <div>
              <h3 className="font-display font-extrabold text-white text-lg">Active Municipal RFPs</h3>
              <p className="text-[11px] text-slate-400 font-sans">Live decentralized surveillance utility proposals list</p>
            </div>
          </div>

          <div className="space-y-3.5 max-h-[220px] overflow-y-auto pr-1">
            {cityRFPs.map((rfp) => (
              <div 
                key={rfp.id}
                onClick={() => {
                  setTargetRFP(rfp.id);
                  setBidValue(rfp.budget - 5000); // autofill logic with reasonable bid discount
                }}
                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col gap-1 text-xs ${
                  targetRFP === rfp.id 
                    ? 'bg-indigo-950/40 border-indigo-500/40' 
                    : 'bg-slate-950/60 border-slate-900/60 hover:bg-slate-900/40'
                }`}
              >
                <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 font-medium">
                  <div className="flex items-center gap-1.5 font-bold uppercase text-slate-300">
                    <Building className="w-3 h-3 text-indigo-400" />
                    <span>{rfp.city}, {rfp.region}</span>
                  </div>
                  <div>Ends in {rfp.timeLeft}</div>
                </div>

                <div className="flex justify-between items-baseline mt-1.5">
                  <div className="text-[10px] font-sans text-slate-400 text-left">
                    Required standard: <span className="text-indigo-300 font-mono font-bold">{rfp.requiredAnonymity}</span>
                  </div>
                  <div className="text-base font-mono font-black text-right text-white">
                    ${rfp.budget.toLocaleString('en-US')}
                  </div>
                </div>

                <div className="flex justify-between items-center text-[9px] font-sans text-slate-500 pt-1">
                  <span>Target base: {rfp.population.toLocaleString('en-US')} citizens</span>
                  <span className="font-mono text-indigo-400">
                    {rfp.status === 'bidded' ? '✓ Registered Bid active' : `${rfp.bidsCount} decentralized bids nested`}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Bidding Form targeting the selected RFP */}
          <form onSubmit={handlePlaceBidSubmit} className="bg-slate-950/80 rounded-2xl border border-slate-900 p-4 space-y-4">
            <h4 className="text-xs font-mono font-bold text-indigo-300 uppercase tracking-widest text-left">
              Consensus RFP Bidding Console
            </h4>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5 text-left">
                <label className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Target Contract</label>
                <div className="h-8 rounded bg-slate-900 border border-slate-800 text-xs text-white font-mono flex items-center px-2.5 overflow-hidden text-ellipsis font-bold">
                  {cityRFPs.find(r => r.id === targetRFP)?.city || 'Select an RFP above'}
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Our Proposed Bid ($)</label>
                <input 
                  type="number"
                  value={bidValue}
                  onChange={(e) => setBidValue(Number(e.target.value))}
                  className="w-full h-8 rounded bg-slate-900 border border-slate-800 focus:outline-none focus:border-indigo-500 text-xs px-2 text-white font-mono font-bold"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-left">
              <label className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Auditing / Technical Notes (Optional)</label>
              <textarea 
                value={bidNotes}
                onChange={(e) => setBidNotes(e.target.value)}
                placeholder="Include custom Zero-Knowledge verification guarantees..."
                className="w-full h-11 rounded bg-slate-900 border border-slate-800 focus:outline-none focus:border-indigo-500 text-[10px] p-1.5 text-slate-300 text-left font-sans leading-relaxed resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={submittedBidStatus === "TRANSMITTING_TO_LEDGER"}
              className="w-full h-9 bg-indigo-500 hover:bg-indigo-650 disabled:bg-indigo-900/60 text-white font-mono text-[11px] font-bold uppercase tracking-wider rounded-lg flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              {submittedBidStatus === "TRANSMITTING_TO_LEDGER" ? 'Broadcasting Bid...' : 'Transmit Bid to Ledger'}
            </button>

            {/* Bidding notifications feedback */}
            <AnimatePresence>
              {submittedBidStatus && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`p-2.5 rounded-lg border text-[10px] font-sans leading-relaxed text-left ${
                    submittedBidStatus === "COMMITTED_SUCCESSFULLY" 
                      ? 'bg-emerald-950/20 border-emerald-900/40 text-emerald-400' 
                      : 'bg-indigo-950/20 border-indigo-900/40 text-indigo-400'
                  }`}
                >
                  {submittedBidStatus === "TRANSMITTING_TO_LEDGER" 
                    ? "COMMITTING PROPOSAL: Mining zero-knowledge proof of financial bond to VeilWatch Consensus Ledger..." 
                    : "✓ TRANSACTION SIGNED: Your competitive contract bid was written on-chain to the municipal ledger. Competitive counter-nodes notified."
                  }
                </motion.div>
              )}
            </AnimatePresence>
          </form>

        </div>

      </div>

      {/* 4. Hardware Node Procurement catalog */}
      <div className="space-y-4">
        <h3 className="font-display font-extrabold text-white text-xl text-left flex items-center gap-2">
          <Cpu className="w-5 h-5 text-indigo-400 animate-pulse" /> Edge Node Hardware Procurement
        </h3>

        {checkoutNotice && (
          <div className="bg-slate-900 border border-indigo-500/20 p-4 rounded-xl text-xs font-mono text-indigo-300 leading-relaxed text-left">
            {checkoutNotice}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-[#0e1226]/80 rounded-2xl border border-slate-800 p-5 flex flex-col justify-between hover:border-indigo-500/30 transition-all text-left">
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[9px] font-mono uppercase bg-indigo-900/40 text-indigo-300 border border-indigo-800 px-2 py-0.5 rounded">
                  Secure Camera Node
                </span>
                <span className="text-lg font-mono font-black text-white">$189.50</span>
              </div>
              <h4 className="font-display font-extrabold text-base text-white mt-3 text-left">VeilCam L0 Node v2</h4>
              <p className="text-xs text-slate-400 mt-2 font-sans leading-relaxed text-left">
                Industrial outdoor IP camera engineered with hardware-level pixel anonymization. Extracts metadata and vectors on-chip without leaking raw pixels or faces.
              </p>
            </div>
            <button
              onClick={() => handleProcureHardwareSim('VeilCam L0 Node v2', 189.50)}
              className="mt-5 w-full py-2 bg-slate-950 hover:bg-indigo-950 border border-slate-800 hover:border-indigo-850 rounded-lg text-[10px] font-mono uppercase font-bold text-slate-300 hover:text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              Order Specimen Node
            </button>
          </div>

          <div className="bg-[#0e1226]/80 rounded-2xl border border-slate-800 p-5 flex flex-col justify-between hover:border-indigo-500/30 transition-all text-left">
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[9px] font-mono uppercase bg-indigo-900/40 text-indigo-300 border border-indigo-800 px-2 py-0.5 rounded">
                  Consensus Host
                </span>
                <span className="text-lg font-mono font-black text-white">$420.00</span>
              </div>
              <h4 className="font-display font-extrabold text-base text-white mt-3 text-left">Consensus Server Blade</h4>
              <p className="text-xs text-slate-400 mt-2 font-sans leading-relaxed text-left">
                Enclave system configured for edge zero-knowledge proofs processing. Validates continuous camera vector feeds locally for cryptographic decentralization.
              </p>
            </div>
            <button
              onClick={() => handleProcureHardwareSim('Consensus Server Blade L1', 420.00)}
              className="mt-5 w-full py-2 bg-slate-950 hover:bg-indigo-950 border border-slate-800 hover:border-indigo-850 rounded-lg text-[10px] font-mono uppercase font-bold text-slate-300 hover:text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              Order Specimen Blade
            </button>
          </div>

          <div className="bg-[#0e1226]/80 rounded-2xl border border-slate-800 p-5 flex flex-col justify-between hover:border-indigo-500/30 transition-all text-left">
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[9px] font-mono uppercase bg-emerald-950/40 text-emerald-400 border border-emerald-900/30 px-2 py-0.5 rounded">
                  Citizen Mesh Node
                </span>
                <span className="text-lg font-mono font-black text-white">$27.00</span>
              </div>
              <h4 className="font-display font-extrabold text-base text-white mt-3 text-left">VeilWatch Home USB Key</h4>
              <p className="text-xs text-slate-400 mt-2 font-sans leading-relaxed text-left">
                Consumer USB dongle allowing individual household routers to participate in the local consensus web. Mine Civic Coins/Trust credits for audit services.
              </p>
            </div>
            <button
              onClick={() => handleProcureHardwareSim('VeilWatch Home Consensus Node', 27.00)}
              className="mt-5 w-full py-2 bg-slate-950 hover:bg-indigo-950 border border-slate-800 hover:border-indigo-850 rounded-lg text-[10px] font-mono uppercase font-bold text-slate-300 hover:text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              Order Specimen mesh
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
