// Magnertia ERP - Communication Management Service & Models
// Models, KPIs, Master Data, and Controlled Reports

export interface EmailRecord {
  id: string;
  emailId: string;
  emailNumber: string;
  threadId: string;
  messageId: string;
  emailType: string;
  emailCategory: string;
  subject: string;
  from: string;
  to: string[];
  cc: string[];
  bcc: string[];
  replyTo: string;
  department: string;
  process: string;
  owner: string;
  status: "Draft" | "Review" | "Approved" | "Sent" | "Delivered" | "Failed";
  priority: "Low" | "Normal" | "High" | "Urgent" | "Critical";
  confidentiality: "Public" | "Internal" | "Confidential" | "Secret";
  createdDate: string;
  sentDate: string;
  content: string;
  module: string;
  submodule: string;
  transactionNumber: string;
  customer: string;
  project: string;
  relatedOpportunity: string;
  communicationDomain: string;
  businessFunction: string;
  tags: string[];
  scheduledDate?: string;
  scheduledTime?: string;
  followUpAction?: string;
  followUpAssignee?: string;
  followUpDueDate?: string;
  version: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  senderAvatar?: string;
  time: string;
  date: string;
  content: string;
  reactions?: { emoji: string; count: number }[];
  file?: {
    name: string;
    size: string;
    type: "pdf" | "xlsx" | "docx" | "zip";
  };
  isMe?: boolean;
}

export interface ChatConversation {
  id: string;
  title: string;
  type: "direct" | "group" | "channel";
  category: string;
  department: string;
  owner: string;
  project: string;
  priority: "Low" | "Normal" | "High" | "Urgent";
  confidentiality: "Internal" | "Confidential";
  status: "Active" | "Archived";
  lastMessage: string;
  lastMessageTime: string;
  unreadCount?: number;
  membersCount: number;
  participants: { name: string; role: string; online: boolean }[];
  messages: ChatMessage[];
  sharedFiles: { name: string; size: string; date: string; type: string }[];
  details?: {
    chatId: string;
    title: string;
    chatType: string;
    category: string;
    owner: string;
    department: string;
    relatedProject: string;
    priority: string;
    confidentiality: string;
    createdOn: string;
    lastActivity: string;
  };
}

export interface VideoMeetingRecord {
  id: string;
  meetingId: string;
  meetingNumber: string;
  title: string;
  type: string;
  category: string;
  organizer: string;
  host: string;
  date: string;
  time: string;
  duration: string;
  timeZone: string;
  meetingLink: string;
  passcode: string;
  status: "Scheduled" | "In Progress" | "Completed" | "Cancelled";
  priority: "Low" | "Normal" | "High" | "Urgent";
  confidentiality: "Internal" | "Confidential";
  relatedProject: string;
  relatedRecord: string;
  description: string;
  tags: string[];
  participants: { name: string; role: string; micOn: boolean; isSpeaking?: boolean }[];
  agenda: { id: string; topic: string; presenter: string; duration: string; done: boolean }[];
  actionItems: { id: string; action: string; owner: string; dueDate: string; status: "Open" | "In Progress" | "Completed" }[];
  documents: { name: string; size: string; type: string }[];
  chatMessages: { sender: string; time: string; text: string; file?: { name: string; size: string } }[];
}

export interface NotificationRecord {
  id: string;
  notificationId: string;
  code?: string;
  title: string;
  type: string;
  module: string;
  priority: "Low" | "Medium" | "High" | "Urgent";
  status: "Active" | "Delivered" | "Queued" | "Failed";
  createdOn: string;
  category: string;
  owner: string;
  effectiveFrom: string;
  effectiveTo: string;
  subject: string;
  subjectTemplate?: string;
  preview: string;
  messagePreview?: string;
  channels: { inApp: boolean; email: boolean; sms: boolean; whatsapp: boolean };
  recipientsCount: number;
  recipients?: { name: string; role: string; avatar: string }[];
}

export interface AnnouncementRecord {
  id: string;
  announcementNumber: string;
  title: string;
  type: string;
  category: string;
  priority: "Low" | "Normal" | "High" | "Urgent";
  severity: "Information" | "Advisory" | "Warning" | "Critical";
  businessFunction: string;
  module: string;
  process: string;
  owner: string;
  publisher: string;
  effectiveDate: string;
  expiryDate: string;
  status: "Draft" | "Review" | "Approved" | "Published" | "Expired";
  confidentiality: "Internal" | "Confidential";
  headline: string;
  summary: string;
  body: string;
  keyMessage: string;
  instructions: string;
  callToAction: string;
  recipientsCount: number;
  acknowledgementRequired: boolean;
  publishedChannels: string[];
  attachments: { name: string; size: string; type: string; uploadedBy: string }[];
}

export interface ControlledCommunicationReport {
  id: string;
  code: string;
  title: string;
  category: string;
  purpose: string;
  frequency: string;
  lastGenerated: string;
  recordCount: number;
  format: "PDF" | "XLSX" | "CSV";
  status: "Active" | "Archived";
}

// -------------------------------------------------------------
// PRIMARY MOCK RECORDS
// -------------------------------------------------------------

export const PRIMARY_EMAIL_RECORD: EmailRecord = {
  id: "",
  emailId: "",
  emailNumber: "",
  threadId: "",
  messageId: "",
  emailType: "",
  emailCategory: "",
  subject: "",
  from: "",
  to: [],
  cc: [],
  bcc: [],
  replyTo: "",
  department: "",
  process: "",
  owner: "",
  status: "Draft",
  priority: "Medium",
  confidentiality: "",
  createdDate: "",
  sentDate: "",
  content: "",
  module: "",
  submodule: "",
  transactionNumber: "",
  customer: "",
  project: "",
  relatedOpportunity: "",
  communicationDomain: "",
  businessFunction: "",
  tags: [],
  followUpAction: "",
  followUpAssignee: "",
  followUpDueDate: "",
  version: "1.0",
};

export const EMAIL_KPIS = {
  totalEmails: "",
  totalChange: 0,
  sentEmails: "",
  sentChange: 0,
  receivedEmails: "",
  receivedChange: 0,
  pendingResponses: "",
  pendingChange: 0,
  openThreads: "",
  threadsChange: 0,
  avgResponseTime: "",
  responseChange: 0,
};

export const CHAT_CONVERSATIONS: ChatConversation[] = [];

export const VIDEO_MEETING_RECORD: VideoMeetingRecord = {
  id: "",
  meetingId: "",
  meetingNumber: "",
  title: "",
  type: "",
  category: "",
  organizer: "",
  host: "",
  date: "",
  time: "",
  duration: "",
  timeZone: "",
  meetingLink: "",
  passcode: "",
  status: "",
  priority: "Medium",
  confidentiality: "",
  relatedProject: "",
  relatedRecord: "",
  description: "",
  tags: [],
  participants: [],
  agenda: [],
  actionItems: [],
  documents: [],
  chatMessages: [],
};

export const VIDEO_MEETING_KPIS = {
  totalMeetings: "",
  totalChange: 0,
  thisMonth: "",
  monthChange: 0,
  completed: "",
  completedChange: 0,
  inProgress: "",
  upcoming: "",
  attendanceRate: "",
  attendanceChange: 0,
};

export const NOTIFICATIONS_MASTER_LIST: NotificationRecord[] = [];

export const NOTIFICATIONS_KPIS = {
  totalNotifications: "",
  totalChange: 0,
  delivered: "",
  deliveredChange: 0,
  read: "",
  readChange: 0,
  pendingAction: "",
  pendingChange: 0,
  escalated: "",
  escalatedChange: 0,
  scheduled: "",
  scheduledChange: 0,
};

export const PRIMARY_ANNOUNCEMENT_RECORD: AnnouncementRecord = {
  id: "",
  announcementNumber: "",
  title: "",
  type: "",
  category: "",
  priority: "Medium",
  severity: "",
  businessFunction: "",
  module: "",
  process: "",
  owner: "",
  publisher: "",
  effectiveDate: "",
  expiryDate: "",
  status: "Draft",
  confidentiality: "",
  headline: "",
  summary: "",
  body: "",
  keyMessage: "",
  instructions: "",
  callToAction: "",
  recipientsCount: 0,
  acknowledgementRequired: false,
  publishedChannels: [],
  attachments: [],
};

export const ANNOUNCEMENT_KPIS = {
  totalAnnouncements: "",
  published: "",
  scheduled: "",
  awaitingApproval: "",
  expiringSoon: "",
  acknowledgementRate: "",
};

export const CONTROLLED_COMMUNICATION_REPORTS: ControlledCommunicationReport[] = [
  {
    id: "CR-1",
    code: "COMM-REP-01",
    title: "Email Communication Master Register",
    category: "Email",
    purpose: "Complete organizational outbound and inbound business email register with recipient audit.",
    frequency: "Daily",
    lastGenerated: "27-Sep-2026",
    recordCount: 1248,
    format: "PDF",
    status: "Active",
  },
  {
    id: "CR-2",
    code: "COMM-REP-02",
    title: "Email Delivery & SLA Latency Report",
    category: "Email",
    purpose: "SMTP delivery metrics, bounce statistics, queue delays, and response time compliance.",
    frequency: "Weekly",
    lastGenerated: "25-Sep-2026",
    recordCount: 940,
    format: "XLSX",
    status: "Active",
  },
  {
    id: "CR-3",
    code: "COMM-REP-03",
    title: "Chat Collaboration & Activity Ledger",
    category: "Chat",
    purpose: "Channel engagement metrics, message counts, file exchanges, and task conversion audit.",
    frequency: "Weekly",
    lastGenerated: "26-Sep-2026",
    recordCount: 18420,
    format: "XLSX",
    status: "Active",
  },
  {
    id: "CR-4",
    code: "COMM-REP-04",
    title: "Video Meetings & Attendance Audit",
    category: "Video Meetings",
    purpose: "Meeting minutes, attendance percentages, recording access history, and action item logs.",
    frequency: "Monthly",
    lastGenerated: "27-Sep-2026",
    recordCount: 342,
    format: "PDF",
    status: "Active",
  },
  {
    id: "CR-5",
    code: "COMM-REP-05",
    title: "Notification Delivery & Acknowledgement Report",
    category: "Notifications",
    purpose: "Omnichannel notification tracking across In-App, Email, SMS, Push, and WhatsApp.",
    frequency: "Daily",
    lastGenerated: "27-Sep-2026",
    recordCount: 248,
    format: "PDF",
    status: "Active",
  },
  {
    id: "CR-6",
    code: "COMM-REP-06",
    title: "Company Announcements & Compliance Log",
    category: "Announcements",
    purpose: "Enterprise announcement distribution, acknowledgement verification, and statutory alerts.",
    frequency: "Monthly",
    lastGenerated: "24-Sep-2026",
    recordCount: 186,
    format: "PDF",
    status: "Active",
  },
  {
    id: "CR-7",
    code: "COMM-REP-07",
    title: "Customer & Supplier Communication Ledger",
    category: "External Communication",
    purpose: "Cross-enterprise external touchpoints linked to CRM opportunities and purchase orders.",
    frequency: "Quarterly",
    lastGenerated: "20-Sep-2026",
    recordCount: 4620,
    format: "XLSX",
    status: "Active",
  },
  {
    id: "CR-8",
    code: "COMM-REP-08",
    title: "Communication Security & Audit Trail",
    category: "Audit & Governance",
    purpose: "Immutable audit log of all email sending, chat deletions, meeting recordings, and data export.",
    frequency: "Quarterly",
    lastGenerated: "27-Sep-2026",
    recordCount: 8910,
    format: "PDF",
    status: "Active",
  },
];

// ==========================================
// 7. Internal Social Network Models & Data
// ==========================================
export interface SocialProfile {
  name: string;
  role: string;
  department: string;
  bio: string;
  postsCount: number;
  followersCount: string;
  followingCount: number;
  avatarText: string;
}

export interface SocialCommunity {
  id: string;
  name: string;
  members: string;
  isPinned?: boolean;
  isJoined?: boolean;
  category: string;
}

export interface SocialFeedPost {
  id: string;
  author: string;
  authorRole: string;
  authorAvatar: string;
  timeAgo: string;
  content: string;
  tags: string[];
  metrics?: {
    efficiency?: string;
    power?: string;
  };
  hasImages?: boolean;
  bannerType?: "charging_station" | "prototype";
  likes: number;
  comments: number;
  shares: number;
  isLiked?: boolean;
  isSaved?: boolean;
}

export interface SocialEventItem {
  id: string;
  month: string;
  day: string;
  title: string;
  location: string;
  time: string;
  isRegistered?: boolean;
}

export const MOCK_SOCIAL_PROFILE: SocialProfile = {
  name: "",
  role: "",
  department: "",
  bio: "",
  postsCount: 0,
  followersCount: "",
  followingCount: 0,
  avatarText: "",
};

export const MOCK_MY_COMMUNITIES: SocialCommunity[] = [];

export const MOCK_SUGGESTED_COMMUNITIES: SocialCommunity[] = [];

export const MOCK_SOCIAL_POSTS: SocialFeedPost[] = [];

export const MOCK_SOCIAL_EVENTS: SocialEventItem[] = [];

export const MOCK_TRENDING_TOPICS: { tag: string; posts: string; change: string }[] = [];

export const MOCK_PEOPLE_TO_FOLLOW: { id: string; name: string; role: string; avatar: string; isFollowing: boolean }[] = [];

// ==========================================
// 8. Collaboration Workspace Models & Data
// ==========================================
export interface WorkspaceDetails {
  code: string;
  name: string;
  type: string;
  owner: string;
  department: string;
  priority: "High" | "Medium" | "Low";
  status: "Active" | "Completed" | "On Hold";
  startDate: string;
  targetDate: string;
  description: string;
  tags: string[];
  completionPercentage: number;
}

export const MOCK_WORKSPACE_DETAILS: WorkspaceDetails = {
  code: "",
  name: "",
  type: "",
  owner: "",
  department: "",
  priority: "Medium",
  status: "",
  startDate: "",
  targetDate: "",
  description: "",
  tags: [],
  completionPercentage: 0,
};

export const MOCK_WORKSPACE_TASKS: { id: string; title: string; priority: string; dueDate: string; assignee: string; completed: boolean }[] = [];

export const MOCK_WORKSPACE_DOCS: { id: string; name: string; size: string; time: string; author: string }[] = [];

export const MOCK_WORKSPACE_MEMBERS: { id: string; name: string; role: string; avatar: string; online: boolean }[] = [];

export const MOCK_WORKSPACE_MEETINGS: { id: string; title: string; time: string; attendees: number }[] = [];

// -------------------------------------------------------------
// COMMUNICATION OVERVIEW & SHARED EXPORTS
// -------------------------------------------------------------

export const MOCK_COMMUNICATION_KPIS = {
  totalEmails: 0,
  sentEmails: 0,
  receivedEmails: 0,
  totalMessages: 0,
  activeChats: 0,
  totalMeetings: 0,
  attendanceRate: 0,
  completedMeetings: 0,
  totalNotifications: 0,
  deliveryRate: 0,
  publishedAnnouncements: 0,
  acknowledgementRate: 0,
  avgResponseTime: "",
  pendingResponses: 0,
  overdueResponses: 0,
};

export const MOCK_COMMUNICATION_RECORDS: { id: string; refId: string; type: string; title: string; module: string; contextRecord: string; sender: string; recipient: string; priority: string; status: string; timestamp: string }[] = [];

// Reports definitions
export interface CommunicationReportDef {
  id: string;
  code: string;
  name: string;
  category: string;
  description: string;
  frequency: string;
  format: string;
  lastGenerated: string;
  status: string;
}

export const MOCK_COMMUNICATION_REPORTS: CommunicationReportDef[] = [
  {
    id: "rep-1",
    code: "REP-COMM-001",
    name: "Enterprise Communication Master Register",
    category: "Master Register",
    description: "Full audit trail of all emails, chats, video meetings, and announcements across enterprise units.",
    frequency: "Daily",
    format: "PDF, XLSX",
    lastGenerated: "Today, 06:00 AM",
    status: "Ready",
  },
  {
    id: "rep-2",
    code: "REP-COMM-002",
    name: "Customer Quotation SLA Adherence Report",
    category: "Performance",
    description: "Detailed compliance tracking against 4-hour sales email acknowledgement and delivery SLA.",
    frequency: "Weekly",
    format: "PDF, XLSX",
    lastGenerated: "Yesterday, 05:30 PM",
    status: "Ready",
  },
  {
    id: "rep-3",
    code: "REP-COMM-003",
    name: "Video Meeting Attendance & Action Item Log",
    category: "Governance",
    description: "Summary of enterprise video meetings, attendee participation rates, and open action item tracking.",
    frequency: "Weekly",
    format: "XLSX",
    lastGenerated: "20-Sep-2026",
    status: "Ready",
  },
  {
    id: "rep-4",
    code: "REP-COMM-004",
    name: "Multi-Channel Broadcast Delivery & Bounce Audit",
    category: "Technical",
    description: "Technical delivery audit across Email (SMTP), SMS gateway, In-App push, and WhatsApp Business API.",
    frequency: "Real-time",
    format: "CSV, XLSX",
    lastGenerated: "Today, 09:15 AM",
    status: "Ready",
  },
  {
    id: "rep-5",
    code: "REP-COMM-005",
    name: "Executive Mandatory Announcement Compliance Ledger",
    category: "Compliance",
    description: "Controlled signoff status and acknowledgement compliance by plant, business unit, and grade.",
    frequency: "Monthly",
    format: "PDF",
    lastGenerated: "18-Sep-2026",
    status: "Ready",
  },
];

// Aliases for Communication Submodules
export const INITIAL_EMAIL_RECORD = PRIMARY_EMAIL_RECORD;
export const MOCK_CHAT_CONVERSATIONS = CHAT_CONVERSATIONS;
export const MOCK_ACTIVE_CHAT = CHAT_CONVERSATIONS[0];
export const MOCK_MEETING_KPIS = VIDEO_MEETING_KPIS;
export const MOCK_ACTIVE_MEETING = VIDEO_MEETING_RECORD;
export const MOCK_NOTIFICATION_RECORDS = NOTIFICATIONS_MASTER_LIST;
export const MOCK_NOTIFICATION_KPIS = NOTIFICATIONS_KPIS;
export type NotificationMaster = NotificationRecord;
export const INITIAL_ANNOUNCEMENT_RECORD = PRIMARY_ANNOUNCEMENT_RECORD;
export const MOCK_AUDIENCE_RECIPIENTS: { id: string; type: string; name: string; count: number }[] = [];


