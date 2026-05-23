import type {
  Conversation,
  CustomerProfile,
  Integration,
  KnowledgeDoc,
  Workflow,
} from "./types";

export const stats: {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
}[] = [
  { label: "Active conversations", value: "47", change: "+12%", trend: "up" },
  { label: "AI handled today", value: "68%", change: "+5%", trend: "up" },
  { label: "Avg response time", value: "2.4m", change: "-18%", trend: "up" },
  { label: "Qualified leads", value: "23", change: "+8", trend: "up" },
];

export const leadVolume = [
  { day: "Mon", leads: 12, qualified: 8 },
  { day: "Tue", leads: 18, qualified: 11 },
  { day: "Wed", leads: 15, qualified: 9 },
  { day: "Thu", leads: 22, qualified: 14 },
  { day: "Fri", leads: 28, qualified: 19 },
  { day: "Sat", leads: 14, qualified: 7 },
  { day: "Sun", leads: 9, qualified: 5 },
];

export const sentimentData = [
  { name: "Positive", value: 62, fill: "#22c55e" },
  { name: "Neutral", value: 28, fill: "#71717a" },
  { name: "Negative", value: 10, fill: "#ef4444" },
];

export const conversations: Conversation[] = [
  {
    id: "1",
    customer: "Sarah Mitchell",
    company: "Bright Smile Dental",
    channel: "website",
    preview: "Hi, I need pricing for teeth whitening for 2 people...",
    sentiment: "positive",
    priority: "high",
    category: "sales",
    lead_score: 87,
    unread: true,
    updated_at: "2m ago",
    ai_summary:
      "High-intent pricing inquiry for couples package. Recommend sending price sheet + booking link.",
    messages: [
      {
        id: "m1",
        role: "customer",
        content:
          "Hi, I need pricing for teeth whitening for 2 people. Do you have a couples package?",
        time: "10:42 AM",
      },
      {
        id: "m2",
        role: "ai_draft",
        content:
          "Hello Sarah! Yes — we offer a Couples Whitening package at $449 (save $80 vs two singles). I can email our PDF price guide or book a free consult. Which works best?",
        time: "10:42 AM",
      },
    ],
  },
  {
    id: "2",
    customer: "James Chen",
    company: null,
    channel: "telegram",
    preview: "Payment failed again on my subscription",
    sentiment: "negative",
    priority: "urgent",
    category: "support",
    lead_score: 45,
    unread: true,
    updated_at: "8m ago",
    ai_summary:
      "Billing issue, frustrated tone. Escalate to human; notify admin via Telegram.",
    messages: [
      {
        id: "m1",
        role: "customer",
        content:
          "Payment failed again on my subscription. This is the third time.",
        time: "10:35 AM",
      },
      {
        id: "m2",
        role: "ai_draft",
        content:
          "I'm sorry for the trouble, James. I'm flagging this as urgent and connecting you with billing now. Can you confirm the email on your account?",
        time: "10:35 AM",
      },
    ],
  },
  {
    id: "3",
    customer: "Emma Rodriguez",
    company: "LaunchPad Agency",
    channel: "whatsapp",
    preview: "Looking for someone to automate our client onboarding",
    sentiment: "positive",
    priority: "high",
    category: "high_value",
    lead_score: 92,
    unread: false,
    updated_at: "1h ago",
    ai_summary:
      "Agency seeking automation partner. High value — schedule discovery call.",
    messages: [
      {
        id: "m1",
        role: "customer",
        content:
          "Looking for someone to automate our client onboarding — forms, emails, CRM updates.",
        time: "9:20 AM",
      },
      {
        id: "m2",
        role: "staff",
        content: "Thanks Emma! Sending our automation case study PDF now.",
        time: "9:45 AM",
      },
    ],
  },
  {
    id: "4",
    customer: "Marcus Webb",
    company: "Webb Legal",
    channel: "email",
    preview: "Can your system integrate with our intake forms?",
    sentiment: "neutral",
    priority: "normal",
    category: "sales",
    lead_score: 74,
    unread: true,
    updated_at: "2h ago",
    ai_summary: "B2B integration question. Send technical overview + book demo.",
    messages: [
      {
        id: "m1",
        role: "customer",
        content: "Can your system integrate with our intake forms and Clio?",
        time: "8:15 AM",
      },
      {
        id: "m2",
        role: "ai_draft",
        content:
          "Hi Marcus — yes, we integrate via API and Zapier with most legal CRMs including Clio. I'll attach our integration one-pager. Would a 20-min technical call help?",
        time: "8:15 AM",
      },
    ],
  },
  {
    id: "5",
    customer: "Unknown",
    company: null,
    channel: "email",
    preview: "CLICK HERE FOR FREE CRYPTO!!!",
    sentiment: "neutral",
    priority: "low",
    category: "spam",
    lead_score: 2,
    unread: false,
    updated_at: "3h ago",
    ai_summary: "Spam detected. Auto-archive recommended.",
    messages: [
      {
        id: "m1",
        role: "customer",
        content: "CLICK HERE FOR FREE CRYPTO!!!",
        time: "7:00 AM",
      },
    ],
  },
];

export const customers: CustomerProfile[] = [
  {
    id: "1",
    name: "Sarah Mitchell",
    company: "Bright Smile Dental",
    email: "sarah@brightsmile.demo",
    phone: "+1 555-0142",
    lead_score: 87,
    tags: ["Sales", "Pricing", "High intent"],
    notes: "Interested in couples whitening package. Follow up Thursday.",
    ai_summary: "Dental clinic owner, repeat inquiry pattern, strong conversion likelihood.",
    total_conversations: 4,
    last_contact: "2m ago",
  },
  {
    id: "2",
    name: "Emma Rodriguez",
    company: "LaunchPad Agency",
    email: "emma@launchpad.demo",
    phone: "+1 555-0198",
    lead_score: 92,
    tags: ["Agency", "Automation", "High value"],
    notes: "Discovery call booked for Friday 2pm.",
    ai_summary: "Decision-maker at mid-size agency. Budget signals in conversation.",
    total_conversations: 7,
    last_contact: "1h ago",
  },
  {
    id: "3",
    name: "James Chen",
    company: null,
    email: "j.chen@email.demo",
    phone: null,
    lead_score: 45,
    tags: ["Support", "Billing", "At risk"],
    notes: "Escalated to billing team. Monitor churn risk.",
    ai_summary: "Recurring payment failures. Sentiment trending negative.",
    total_conversations: 12,
    last_contact: "8m ago",
  },
];

export const workflows: Workflow[] = [
  {
    id: "1",
    name: "Pricing inquiry → Send PDF",
    trigger: 'Message contains "pricing" or "cost"',
    action: "Send pricing PDF + tag as Sales",
    enabled: true,
    runs: 156,
  },
  {
    id: "2",
    name: "High lead score → Telegram alert",
    trigger: "Lead score > 80",
    action: "Notify @sales_team on Telegram",
    enabled: true,
    runs: 34,
  },
  {
    id: "3",
    name: "Negative sentiment → Escalate",
    trigger: "Sentiment = negative",
    action: "Assign to human + priority urgent",
    enabled: true,
    runs: 12,
  },
  {
    id: "4",
    name: "After hours auto-reply",
    trigger: "Outside business hours",
    action: "AI acknowledgment + next-day follow-up",
    enabled: false,
    runs: 0,
  },
];

export const integrations: Integration[] = [
  {
    id: "openai",
    name: "OpenAI",
    status: "connected",
    description: "GPT-4o for drafts, classification, summaries",
  },
  {
    id: "telegram",
    name: "Telegram",
    status: "connected",
    description: "Lead alerts & escalation notifications",
  },
  {
    id: "stripe",
    name: "Stripe",
    status: "connected",
    description: "Payment events & failed charge alerts",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Business",
    status: "simulated",
    description: "Demo channel — connect API for production",
  },
  {
    id: "email",
    name: "Email (SMTP)",
    status: "simulated",
    description: "Inbound support@ routing",
  },
];

export const knowledgeDocs: KnowledgeDoc[] = [
  {
    id: "1",
    name: "Pricing Guide 2025.pdf",
    type: "PDF",
    size: "2.4 MB",
    status: "indexed",
    uploaded_at: "May 18, 2025",
  },
  {
    id: "2",
    name: "FAQ - Customer Support.docx",
    type: "DOCX",
    size: "890 KB",
    status: "indexed",
    uploaded_at: "May 12, 2025",
  },
  {
    id: "3",
    name: "Automation Case Study.pdf",
    type: "PDF",
    size: "1.1 MB",
    status: "processing",
    uploaded_at: "May 22, 2025",
  },
];

export const telegramAlerts = [
  { id: "1", type: "lead", message: "New high-value lead: Emma Rodriguez (score 92)", time: "1h ago" },
  { id: "2", type: "urgent", message: "Urgent: James Chen — payment failure", time: "8m ago" },
  { id: "3", type: "workflow", message: 'Workflow ran: "Pricing inquiry → Send PDF"', time: "12m ago" },
];

export const navItems = [
  { href: "/dashboard", label: "Overview", icon: "LayoutDashboard" },
  { href: "/dashboard/inbox", label: "AI Inbox", icon: "Inbox", badge: 3 },
  { href: "/dashboard/leads", label: "Leads", icon: "Target" },
  { href: "/dashboard/workflows", label: "Workflows", icon: "Workflow" },
  { href: "/dashboard/customers", label: "Customers", icon: "Users" },
  { href: "/dashboard/knowledge", label: "Knowledge Base", icon: "BookOpen" },
  { href: "/dashboard/integrations", label: "Integrations", icon: "Plug" },
];
