export interface Position {
  x: number;
  y: number;
  label: string;
}

export interface Incident {
  id: string;
  title: string;
  description: string;
  type: 'suspicious' | 'crowd_density' | 'emergency' | 'consent_request';
  severity: 'low' | 'medium' | 'high';
  locationName: string;
  x: number; // 0 to 100 coordinate on local 3D city grid
  y: number; // 0 to 100 coordinate on local 3D city grid
  timestamp: string;
  privacyShieldOn: boolean;
  anonymizedSig: string;
  status: 'active' | 'resolved' | 'investigating';
  reportedBy: string; // 'citizen' or 'ai_camera' (Temporary Vision)
  ethicsCheck?: string;
}

export interface PrivacyLog {
  id: string;
  cameraLocation: string;
  actionTaken: string;
  timestamp: string;
  trustScoreImpact: number;
  ethicsCheckPassed: boolean;
  reason: string;
}

export interface ConsensusVote {
  id: string;
  cameraZone: string;
  proposal: string;
  description: string;
  votesYes: number;
  votesNo: number;
  expiresIn: string;
  voted: 'yes' | 'no' | null;
  privacyRating: number;
}

export interface EthicsAIReport {
  id: string;
  cameraZone?: string;
  incidentTitle?: string;
  modelExplanation: string;
  flagTriggeredBy: string;
  biasMeter: number; // 0 to 100 (percentage)
  ethicalApprovalRate: number; // 0 to 100 (percentage)
  mitigationSteps: string[];
}

export interface DigitalRightsSettings {
  ghostMode: boolean;
  trustRadius: number; // radius in meters
  consentAutoShare: boolean;
  tempVisionDuration: number; // in mins
  anonymizedSignatureType: 'vector' | 'pixel-blur' | 'hash';
}
