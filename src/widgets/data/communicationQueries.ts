import { queryOptions } from "@tanstack/react-query";

export type CommunicationOverviewData = {
  kpis: {
    totalEmails: { value: string; delta: string; isPositive: boolean; subtext: string };
    realtimeMessages: { value: string; delta: string; isPositive: boolean; subtext: string };
    videoMeetings: { value: string; badge: string; isPositive: boolean; subtext: string };
    notifications: { value: string; badge: string; isPositive: boolean; subtext: string };
    announcements: { value: string; badge: string; isPositive: boolean; subtext: string };
    responseSla: { value: string; delta: string; isPositive: boolean; subtext: string };
    activeChannels: { value: string; caption: string };
    deliveryRate: { value: string; caption: string };
    slaAdherence: { value: string; caption: string };
    aiAssistantActions: { value: string; caption: string };
  };
  volumeTrendData: Array<{
    month: string;
    emails: number;
    chats: number;
  }>;
  domainDistribution: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  slaPerformance: Array<{
    dept: string;
    onTime: number;
    breached: number;
  }>;
  operationsLedger: Array<{
    id: string;
    refId: string;
    type: "Email" | "Chat" | "Video Meeting" | "Notification" | "Announcement";
    title: string;
    module: string;
    contextRecord: string;
    sender: string;
    recipient: string;
    priority: "Low" | "Normal" | "High" | "Urgent" | "Critical";
    status: "Delivered" | "Active" | "Completed" | "Published" | "Scheduled";
    timestamp: string;
  }>;
  aiAssistant: {
    status: "ACTIVE";
    subtitle: "Autonomous extraction & governance";
    insights: Array<{
      id: string;
      title: string;
      detail: string;
      category: string;
      priority: "high" | "medium" | "low";
      actionLabel?: string;
    }>;
  };
  channelGateways: Array<{
    name: string;
    protocol: string;
    uptime: string;
    latency: string;
    status: "Operational" | "Degraded" | "Offline";
  }>;
};

export const MOCK_COMMUNICATION_OVERVIEW: CommunicationOverviewData = {
  kpis: {
    totalEmails: {
      value: "",
      delta: "",
      isPositive: false,
      subtext: "",
    },
    realtimeMessages: {
      value: "",
      delta: "",
      isPositive: false,
      subtext: "",
    },
    videoMeetings: {
      value: "",
      badge: "",
      isPositive: false,
      subtext: "",
    },
    notifications: {
      value: "",
      badge: "",
      isPositive: false,
      subtext: "",
    },
    announcements: {
      value: "",
      badge: "",
      isPositive: false,
      subtext: "",
    },
    responseSla: {
      value: "",
      delta: "",
      isPositive: false,
      subtext: "",
    },
    activeChannels: {
      value: "",
      caption: "",
    },
    deliveryRate: {
      value: "",
      caption: "",
    },
    slaAdherence: {
      value: "",
      caption: "",
    },
    aiAssistantActions: {
      value: "",
      caption: "",
    },
  },
  volumeTrendData: [],
  domainDistribution: [],
  slaPerformance: [],
  operationsLedger: [],
  aiAssistant: {
    status: "",
    subtitle: "",
    insights: [],
  },
  channelGateways: [],
};

export const communicationOverviewOptions = queryOptions({
  queryKey: ["communication-overview"],
  queryFn: async () => MOCK_COMMUNICATION_OVERVIEW,
});
