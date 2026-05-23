export enum IncidentType {
  HARASSMENT = 'Harassment',
  STALKING = 'Stalking',
  SPOOFING = 'Call Spoofing',
  THREAT = 'Threats',
  FRAUD = 'Fraud/Scam',
  OTHER = 'Other'
}

export interface Incident {
  id: string;
  date: string;
  time: string;
  type: IncidentType;
  description: string;
  evidence?: string; // e.g., phone number involved, IP address
}

export interface SearchResult {
  source: string;
  title: string;
  snippet: string;
  url?: string;
}

export interface ReportData {
  incidents: Incident[];
  victimName: string;
  summary: string;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  SEARCH = 'SEARCH',
  LOG_INCIDENT = 'LOG_INCIDENT',
  GENERATE_REPORT = 'GENERATE_REPORT',
  IP_TOOLS = 'IP_TOOLS'
}