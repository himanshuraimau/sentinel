// Core security types for SENTINEL

export interface MCPServer {
  id: string;
  name: string;
  status: 'active' | 'inactive' | 'vulnerable';
  version: string;
  lastChecked: Date;
}

export interface Vulnerability {
  id: string;
  cveId?: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  title: string;
  description: string;
  mcpServerId: string;
  detectedAt: Date;
  status: 'detected' | 'patching' | 'resolved';
}

export interface Patch {
  id: string;
  vulnerabilityId: string;
  code: string;
  status: 'pending' | 'approved' | 'deployed';
  generatedAt: Date;
}

export interface ThreatIntelFeed {
  lastUpdated: Date;
  cveCount: number;
  latestThreats: string[];
}

export interface Attack {
  id: string;
  type: 'prompt_injection' | 'command_injection' | 'tool_poisoning';
  blocked: boolean;
  detectedAt: Date;
  details: string;
}

export interface SecurityState {
  mcpServers: MCPServer[];
  vulnerabilities: Vulnerability[];
  patches: Patch[];
  threatIntel: ThreatIntelFeed;
  injectionAttempts: Attack[];
  userApproval?: boolean;
}

export type AgentType = 'scanner' | 'threat_intel' | 'injection_detector' | 'remediation' | 'reporting';

export interface AgentMessage {
  agentType: AgentType;
  action: string;
  data: any;
  timestamp: Date;
}
