import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';
import { Incident, PrivacyLog, ConsensusVote, EthicsAIReport } from './src/types';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry header as required by guidelines
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== 'MY_GEMINI_API_KEY' && apiKey !== '') {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    console.log('Gemini client initialized successfully.');
  } catch (err) {
    console.warn('Failed to initialize Gemini Client with provided key:', err);
  }
} else {
  console.log('Gemini API key is missing or is using placeholder. Using simulated AI engine.');
}

// Full-stack prototype in-memory state: Created carefully to simulate high-fidelity civic activities
let incidents: Incident[] = [
  {
    id: 'inc-1',
    title: 'Suspicious backpack left at Civic Plaza',
    description: 'An unattended black backpack has been left on the steps of the Civic Hall for over 45 minutes.',
    type: 'suspicious',
    severity: 'medium',
    locationName: 'Civic Plaza Central Steps',
    x: 48,
    y: 52,
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 mins ago
    privacyShieldOn: true,
    anonymizedSig: 'SIG-HASH-38E9B',
    status: 'active',
    reportedBy: 'ai_camera',
    ethicsCheck: 'Ethical automated flag: Static hazard tracking active. Identity obfuscated.'
  },
  {
    id: 'inc-2',
    title: 'Unusual Crowd Bottleneck',
    description: 'Sudden high-density crowd stoppage at Metropark subway gateway platform A direction. Emergency lanes clear.',
    type: 'crowd_density',
    severity: 'low',
    locationName: 'Transit Station Gateway',
    x: 35,
    y: 78,
    timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
    privacyShieldOn: true,
    anonymizedSig: 'SIG-VECTOR-CROWD88',
    status: 'investigating',
    reportedBy: 'ai_camera',
    ethicsCheck: 'Ethical automated flag: Direct facial scanning disabled. Mesh volume estimation only.'
  },
  {
    id: 'inc-3',
    title: 'Panic Alarm activated by Citizen',
    description: 'Citizen SOS signal triggered from Greenfield Alleyway intersection. Video link authorized for approved emergency dispatched officers only.',
    type: 'emergency',
    severity: 'high',
    locationName: 'Greenfield Alleyway',
    x: 72,
    y: 28,
    timestamp: new Date(Date.now() - 1000 * 60 * 3).toISOString(), // 3 mins ago
    privacyShieldOn: false, // temporarily disabled under consent tracking for live emergency response!
    anonymizedSig: 'CITIZEN-SOS-REVEAL',
    status: 'active',
    reportedBy: 'citizen',
    ethicsCheck: 'Consent-based override: Citizen panic signal authorized temporary vision connection.'
  },
  {
    id: 'inc-4',
    title: 'Temporary Vision requested for Farmers Market',
    description: 'Localized community camera requesting activation vote. Citizens in the neighborhood vote before activation.',
    type: 'consent_request',
    severity: 'low',
    locationName: 'Community Market Square',
    x: 18,
    y: 42,
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2 hours ago
    privacyShieldOn: true,
    anonymizedSig: 'ZONE-PENDING-VOTE',
    status: 'active',
    reportedBy: 'citizen',
    ethicsCheck: 'Pending consensus check: Awaiting local community vote.'
  }
];

let privacyLogs: PrivacyLog[] = [
  {
    id: 'log-1',
    cameraLocation: 'CAM-CivicPlaza-01',
    actionTaken: 'Facial obfuscation active: Raw feeds deleted in 60s, converted to vector signatures.',
    timestamp: new Date(Date.now() - 5000).toISOString(), // 5 seconds ago
    trustScoreImpact: 5,
    ethicsCheckPassed: true,
    reason: 'Shield mode: Autonomously blurred 24 faces, no matches attempted against municipal DB without warrant.'
  },
  {
    id: 'log-2',
    cameraLocation: 'CAM-Transit-B2',
    actionTaken: 'Aggregated volume sensor calculation: Vector models generated for crowd estimate.',
    timestamp: new Date(Date.now() - 12000).toISOString(), // 12s ago
    trustScoreImpact: 3,
    ethicsCheckPassed: true,
    reason: 'Shield mode: Facial biometric features truncated recursively prior to data transmission.'
  },
  {
    id: 'log-3',
    cameraLocation: 'CAM-ParkEntry-08',
    actionTaken: 'Flagged motion exception; blurred vehicle passenger faces. Frame matching negative.',
    timestamp: new Date(Date.now() - 60000 * 4).toISOString(), // 4 mins ago
    trustScoreImpact: 4,
    ethicsCheckPassed: true,
    reason: 'Shield mode: License auto-masked. Authorized notification sent for vehicular pathway blocking.'
  }
];

let consensusVotes: ConsensusVote[] = [
  {
    id: 'vote-1',
    cameraZone: 'Westside Library Complex',
    proposal: 'Install Temporary Vision feed around outer bike racks (9 PM to 6 AM).',
    description: 'Due to repeated community reports of high bicycle theft, the localized chamber requests 9 PM to 6 AM tracking. Faces will auto-obfuscate to raw 3D box models.',
    votesYes: 184,
    votesNo: 62,
    expiresIn: '4 days left',
    voted: null,
    privacyRating: 88
  },
  {
    id: 'vote-2',
    cameraZone: 'Greenfield Park Sandbox Area',
    proposal: 'Identify and flag un-escorted minors via active bio-matching.',
    description: 'Biometric scanning of minor faces to track guardian presence. Alert municipality if missing persons lists or raw matches trigger alerts.',
    votesYes: 32,
    votesNo: 295,
    expiresIn: '7 days left',
    voted: null,
    privacyRating: 15
  },
  {
    id: 'vote-3',
    cameraZone: 'Metropark Transit Gates',
    proposal: 'Activate Crowd Density overload tracking with 60-second storage frames.',
    description: 'Store high-density transit corridor footage for exactly 60 seconds to detect surges of movement and prevent platform falls, deleting instantly after.',
    votesYes: 212,
    votesNo: 48,
    expiresIn: '12 days left',
    voted: null,
    privacyRating: 92
  }
];

// In-Memory state for Emergency Panic and settings
let globalPanicActive = false;
let globalPanicTime: string | null = null;
let globalPanicCitizenLoc = { x: 50, y: 50 };

// GET Incidents Feed
app.get('/api/incidents', (req, res) => {
  res.json(incidents);
});

// POST Citizen Incident Report
app.post('/api/incidents', (req, res) => {
  const { title, description, type, severity, locationName, x, y } = req.body;
  
  if (!title || !description) {
    return res.status(400).json({ error: 'Title and description are required' });
  }

  const newIncident: Incident = {
    id: `inc-${Date.now()}`,
    title,
    description,
    type: type || 'suspicious',
    severity: severity || 'low',
    locationName: locationName || 'Unknown Site',
    x: Number(x) || 50,
    y: Number(y) || 50,
    timestamp: new Date().toISOString(),
    privacyShieldOn: true,
    anonymizedSig: `SIG-CITIZEN-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
    status: 'active',
    reportedBy: 'citizen',
    ethicsCheck: 'Citizen entry: Obfuscated identity active. Local coordinates mapped within privacy bounds.'
  };

  incidents.unshift(newIncident);

  // Add a transparency log about this submission
  privacyLogs.unshift({
    id: `log-${Date.now()}`,
    cameraLocation: 'Citizen Portal Link',
    actionTaken: `Anonymized citizen submission broadcasted for "${title}".`,
    timestamp: new Date().toISOString(),
    trustScoreImpact: 2,
    ethicsCheckPassed: true,
    reason: `Shield Mode: Automatically dropped user's biometric data and IP address. Routed through local proxy.`
  });

  res.status(201).json(newIncident);
});

// GET Privacy Transparency Logs
app.get('/api/privacy-logs', (req, res) => {
  res.json(privacyLogs);
});

// GET Consensus Proposals
app.get('/api/consensus-votes', (req, res) => {
  res.json(consensusVotes);
});

// POST Vote on Proposal
app.post('/api/consensus-votes/:id/vote', (req, res) => {
  const { id } = req.params;
  const { vote } = req.body; // 'yes' or 'no'

  if (vote !== 'yes' && vote !== 'no') {
    return res.status(400).json({ error: 'Vote must be yes or no' });
  }

  const proposal = consensusVotes.find(v => v.id === id);
  if (!proposal) {
    return res.status(404).json({ error: 'Proposal not found' });
  }

  if (proposal.voted) {
    return res.status(100).json({ status: 'already_voted', error: 'You have already voted on this proposal' });
  }

  proposal.voted = vote;
  if (vote === 'yes') {
    proposal.votesYes += 1;
  } else {
    proposal.votesNo += 1;
  }

  // Update privacy pulse log
  privacyLogs.unshift({
    id: `log-${Date.now()}`,
    cameraLocation: `Voting Consensus Zone: ${proposal.cameraZone}`,
    actionTaken: `Resident signed encrypted quadratic vote for local surveillance consensus.`,
    timestamp: new Date().toISOString(),
    trustScoreImpact: 4,
    ethicsCheckPassed: true,
    reason: `Agreement model: Registered support value. Verified user residency hash without registering real name.`
  });

  res.json(proposal);
});

// GET / POST Panic Activation
app.get('/api/panic-state', (req, res) => {
  res.json({
    panicActive: globalPanicActive,
    activatedAt: globalPanicTime,
    coords: globalPanicCitizenLoc
  });
});

app.post('/api/panic-state', (req, res) => {
  const { active, x, y } = req.body;
  globalPanicActive = !!active;
  globalPanicTime = globalPanicActive ? new Date().toISOString() : null;
  if (x !== undefined && y !== undefined) {
    globalPanicCitizenLoc = { x: Number(x), y: Number(y) };
  }

  if (globalPanicActive) {
    // Generate emergency temporary incident
    const panicSecId = `panic-inc-${Date.now()}`;
    const panicIncident: Incident = {
      id: panicSecId,
      title: 'CRITICAL: Citizen SOS Triggered',
      description: `Emergency location tracking activated via active SOS. Secure Live temporary camera authority requested.`,
      type: 'emergency',
      severity: 'high',
      locationName: `SOS coordinates (${globalPanicCitizenLoc.x.toFixed(1)}, ${globalPanicCitizenLoc.y.toFixed(1)})`,
      x: globalPanicCitizenLoc.x,
      y: globalPanicCitizenLoc.y,
      timestamp: new Date().toISOString(),
      privacyShieldOn: false, // Consent override
      anonymizedSig: 'SOS-TEMPORARY-ACCESS',
      status: 'active',
      reportedBy: 'citizen',
      ethicsCheck: `Trust Layer active: Authorized temporary emergency-only geo-tracking. Logged with expiry strictly tied to SOS resolution.`
    };
    incidents.unshift(panicIncident);

    privacyLogs.unshift({
      id: `log-${Date.now()}`,
      cameraLocation: 'Mobile SOS Service',
      actionTaken: 'Opened localized ephemeral vision access under extreme emergency protocol.',
      timestamp: new Date().toISOString(),
      trustScoreImpact: 6,
      ethicsCheckPassed: true,
      reason: 'Rule: Authority access is auto-restricted to 10 minutes max. Feed automatically blacked out unless certified warrant uploaded.'
    });
  }

  res.json({ success: true, panicActive: globalPanicActive, activatedAt: globalPanicTime });
});

// API endpoint to export simulated digital rights report
app.get('/api/export-data', (req, res) => {
  const dataReport = {
    generatedAt: new Date().toISOString(),
    subjectUUID: 'VEILWATCH-CZ-9912a',
    shieldStatus: 'Ghost Mode active since 29-May-2026',
    trackingLogs: [
      {
        date: '2026-05-29',
        zone: 'Civic Plaza',
        camerasEncountered: 3,
        privacyAction: 'Realtime face obfuscation. Converted to mathematical nodes only.',
        dataRetained: '0 bytes. Municipal server logs show complete deletion of raw feed after 60s.'
      },
      {
        date: '2026-05-28',
        zone: 'South Subway Port',
        camerasEncountered: 4,
        privacyAction: 'Licence plate blurred. Trajectory anonymized via transit token route abstraction.',
        dataRetained: '0 bytes.'
      }
    ],
    verifiedRights: {
      rightToObfuscate: 'Exercised (100% compliant)',
      rightToOptOut: 'Ghost Mode Enabled (tracking dropped strictly)',
      rightToConsensus: 'Participated in 2 local voting items'
    }
  };

  res.setHeader('Content-disposition', 'attachment; filename=VeilWatch-DataPrivacy-Report.json');
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(dataReport, null, 2));
});

// POST Ethical AI Camera Settings Audit Endpoint (Uses Gemini API or fallback simulation)
app.post('/api/gemini/critique', async (req, res) => {
  const { cameraZone, resolution, retentionHours, facialBlurCheck, autoFlaggingEnabled, reasonForSetup } = req.body;

  if (!cameraZone) {
    return res.status(400).json({ error: 'cameraZone is required for the ethical audit.' });
  }

  // Construct prompt for Gemini 3.5 Flash Model
  const prompt = `You are the "VeilWatch Ethical Civic-AI Audit Engine" designed by college tech students.
Evaluate the proposed surveillance Setup against surveillance ethics and civic guidelines.

Setup details:
- Proposed Zone: "${cameraZone}"
- Resolution requested: "${resolution || '1080p'}"
- Footage retention time: "${retentionHours || 24} hours"
- Facial Blur enabled: ${facialBlurCheck ? 'YES' : 'NO'}
- Auto-flagging algorithm enabled: ${autoFlaggingEnabled ? 'YES' : 'NO'}
- Stated justification: "${reasonForSetup || 'General town safety improvements'}"

Analyze this setup carefully and provide a JSON response summarizing your ethical audit.
You MUST output ONLY a valid JSON object matching this schema structure without any markdown blocks around it, or return raw valid JSON. Do not write text outside the JSON.

Schema Structure:
{
  "cameraZone": "zone name",
  "trustScore": 75, // integer 0 to 100 representing how safe and civic-protective it is (blur on = higher score, short retention = higher score, raw facial profiling = extremely low score)
  "modelExplanation": "detailed critique explaining are they spying too much, is facial blur configured correctly, are they storing data too long, and is child privacy respected",
  "biasMeter": 25, // integer 0 to 100 representing likelihood of demographic or algorithmic bias (high automatic flags = high bias)
  "flagTriggeredBy": "AI-Audit Model critique summary",
  "ethicalApprovalRate": 80, // percentage estimation
  "mitigationSteps": [
    "step 1",
    "step 2",
    "step 3"
  ]
}`;

  console.log('Sending audit query to Gemini API model: gemini-3.5-flash');

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
        }
      });

      const responseText = response.text || '';
      console.log('Successfully received response from Gemini API.');
      
      // Attempt to parse results safely.
      try {
        const parsedJson = JSON.parse(responseText.trim());
        return res.json(parsedJson);
      } catch (jsonErr) {
        console.warn('Gemini response was not standard JSON, attempting to extract JSON from markdown wrappers.', responseText);
        // Fallback sanitize
        const match = responseText.match(/\{[\s\S]*\}/);
        if (match) {
          try {
            const extractedJson = JSON.parse(match[0]);
            return res.json(extractedJson);
          } catch (e) {
            // fallthrough
          }
        }
        throw new Error('Could not parse JSON from responseText');
      }
    } catch (apiError) {
      console.error('Gemini API execution failed, launching simulated fallback engine:', apiError);
      // Fallback to high fidelity simulated engine if API is rate-limited or key has expired
      return res.json(generateSimulatedAudit(cameraZone, resolution, retentionHours, facialBlurCheck, autoFlaggingEnabled, reasonForSetup));
    }
  } else {
    // Simulated engine for standard off-grid or token missing states
    console.log('Launching high-accuracy simulated resident AI model response.');
    return res.json(generateSimulatedAudit(cameraZone, resolution, retentionHours, facialBlurCheck, autoFlaggingEnabled, reasonForSetup));
  }
});

// High-fidelity student algorithm simulating Gemini audit logic and giving realistic outcomes
function generateSimulatedAudit(cameraZone: string, resolution: string, retentionHours: any, facialBlurCheck: boolean, autoFlaggingEnabled: boolean, reasonForSetup: string): EthicsAIReport & { trustScore: number } {
  const retention = Number(retentionHours) || 24;
  
  // Calculate a trust rating based on safe principles
  let score = 50;
  let bias = 30;
  
  if (facialBlurCheck) {
    score += 30; // Blur improves ethical score dramatically!
    bias -= 10;
  } else {
    score -= 25; // Direct facial scans are highly intrusive
    bias += 25;
  }

  if (retention <= 1) {
    score += 15; // Deleting data instantly is great
  } else if (retention > 48) {
    score -= 15; // Keeping data for days increases leak risks
  }

  if (autoFlaggingEnabled) {
    bias += 20; // Algorithmic anomaly flagging risks false positive bias
    score -= 5;
  } else {
    score += 5;
  }

  score = Math.max(10, Math.min(98, score));
  bias = Math.max(5, Math.min(95, bias));

  // Build authentic responses matching student hackathon project style
  const explanation = `VeilWatch Collegiate Audit results for "${cameraZone}": This proposal achieves an ethical Trust Layer Rating of ${score}%. ${
    facialBlurCheck 
      ? 'The mandatory facial blur settings protect raw biometric identities, preventing unsolicited mass facial profiling.' 
      : 'WARNING: Real-identity facial scanning is selected. This directly breaches local municipal rights frameworks by introducing non-consensual biometric databases.'
  } ${
    retention <= 24 
      ? 'Short storage times meet minimum administrative necessity.' 
      : 'Footage is stored for ${retention} hours. Extended retention creates large, unsecured honeypots vulnerable to leaks or state surveillance abuse.'
  } Stated reason: "${reasonForSetup || 'No justification provided'}"`;

  const mitigations = [
    facialBlurCheck ? 'Configure the AI-node shader to convert pedestrian targets directly into vector nodes at chip-level.' : 'URGENT: Turn on Facial Obfuscation (Shield Mode) to comply with Trust Radius rules.',
    retention > 1  ? `Reduce footage lifespan to exactly 1 Hour. Ephemeral monitoring removes long-term tracing data.` : 'Enforce zero-log retention on cameras not connected to emergency SOS triggers.',
    autoFlaggingEnabled ? 'Establish Citizen Consensus voting review boards before activating automated "suspicious behavior" flags.' : 'Keep algorithmic anomaly flagging disabled to prevent standard racial/socio-economic behavior profiling.'
  ];

  return {
    id: `audit-${Date.now()}`,
    cameraZone,
    trustScore: score,
    modelExplanation: explanation,
    flagTriggeredBy: 'VeilWatch Pre-set Civic Tech Auditor v2',
    biasMeter: bias,
    ethicalApprovalRate: Math.max(15, Math.round(score * 0.95)),
    mitigationSteps: mitigations
  };
}

// Vite and static production assets handling
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite development middleware integrated.');
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log('Production static folders served.');
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VeilWatch Full-Stack running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
