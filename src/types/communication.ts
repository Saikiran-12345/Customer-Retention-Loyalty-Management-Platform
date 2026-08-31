/**
 * Customer Communication & Interaction History Domain Models
 */

export type CommunicationChannelType = 'email' | 'phone' | 'sms' | 'in_person' | 'app_chat' | 'video_call';
export type CommunicationDirection = 'inbound' | 'outbound';
export type CallDisposition = 'answered' | 'voicemail' | 'busy' | 'wrong_number' | 'callback_scheduled';

export interface CommunicationLogFilter {
  channel?: CommunicationChannelType;
  direction?: CommunicationDirection;
  agentName?: string;
  startDate?: string;
  endDate?: string;
  searchQuery?: string;
}

export interface AgentPerformanceStats {
  agentName: string;
  totalCalls: number;
  totalEmails: number;
  averageCallDurationMinutes: number;
  csatSatisfactionScore: number;
}
