export type Channel = "website" | "telegram" | "whatsapp" | "email";
export type Sentiment = "positive" | "neutral" | "negative";
export type Priority = "urgent" | "high" | "normal" | "low";
export type LeadCategory = "sales" | "support" | "high_value" | "urgent" | "spam";

export interface Message {
  id: string;
  role: "customer" | "staff" | "ai_draft";
  content: string;
  time: string;
}

export interface Conversation {
  id: string;
  customer: string;
  company: string | null;
  channel: Channel;
  preview: string;
  sentiment: Sentiment;
  priority: Priority;
  category: LeadCategory;
  lead_score: number;
  unread: boolean;
  updated_at: string;
  ai_summary: string;
  messages: Message[];
}

export interface CustomerProfile {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  lead_score: number;
  tags: string[];
  notes: string;
  ai_summary: string;
  total_conversations: number;
  last_contact: string;
}

export interface Workflow {
  id: string;
  name: string;
  trigger: string;
  action: string;
  enabled: boolean;
  runs: number;
}

export interface Integration {
  id: string;
  name: string;
  status: "connected" | "simulated" | "disconnected";
  description: string;
}

export interface KnowledgeDoc {
  id: string;
  name: string;
  type: string;
  size: string;
  status: "indexed" | "processing";
  uploaded_at: string;
}
