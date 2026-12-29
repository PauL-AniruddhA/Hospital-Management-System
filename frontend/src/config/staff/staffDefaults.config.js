export const STAFF_DEFAULT_CONFIG = {
  entity: "staff",
  navigation: [],
  sections: {},
  quickActions: [],
  activity: {
    enabled: false,
    actions: [],
  },
  modals: {},
  workspaceSwitcher: {
    enabled: false,
    workspaces: [],
  },
  theme: {
    colors: {
      primary: "#2563eb",
      background: "#f4f7fb",
      surface: "#ffffff",
      text: "#1e293b",
      muted: "#64748b",
      border: "#e2e8f0",
      button: "#2563eb",
    },
    layout: {
      sidebarWidth: "250px",
      asideWidth: "280px",
      topbarHeight: "72px",
    },
  },
  layout: {
    showTopbar: true,
    showSidebar: true,
    showAside: false,
    showCalendar: false,
    showQuickActions: false,
    showHelp: false,
    showFooter: true,
  },
  profile: {
    variant: "staff",
    avatar: null,
    name: "Staff Member",
    role: "Staff",
  },
  brand: {
    show: true,
  },
  sidebar: {
    footerLines: ["© AMS Hospital", "All rights reserved."],
    helpTitle: "Need Help?",
    helpSubtitle: "Contact IT Support",
  },
};
