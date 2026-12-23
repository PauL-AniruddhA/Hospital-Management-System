
  // theme: {
  //   colors: {
  //     primary: "#3157a4",
  //     background: "#f4f6fb",
  //     surface: "#ffffff",
  //     sidebar: "#ffffff",
  //     topbar: "#ffffff",
  //     text: "#17243b",
  //     muted: "#64748b",
  //     border: "#dfe5ef",
  //     button: "#3157a4",
  //   },
  //   layout: {
  //     sidebarWidth: "250px",
  //     asideWidth: "280px",
  //     topbarHeight: "72px",
  //   },
  // },
  // layout: {
  //   showTopbar: true,
  //   showSidebar: true,
  //   showAside: false,
  //   showCalendar: false,
  //   showQuickActions: false,
  //   showHelp: true,
  //   showFooter: true,
  // },


// Keep the shared Staff Layout generic; pass this config into it.
import { ADMIN_NAVIGATION } from "./admin_navigation.config";
import { ADMIN_SECTION_MAP } from "./admin_sections.config";
import { ADMIN_MESSAGES, ADMIN_NOTIFICATIONS } from "./admin_activity.config";
import { ADMIN_MODAL_REGISTRY } from "./admin_modals.config";
import { ADMIN_THEME } from "./admin_theme";
// import { ADMIN_QUICK_ACTIONS } from "./admin_quickActions.config";

export const ADMIN_CONFIG = {
  entity: "admin",
  navigation: ADMIN_NAVIGATION,
  sections: ADMIN_SECTION_MAP,
  // asides: ADMIN_ASIDE_MAP,
  // quickActions: ADMIN_QUICK_ACTIONS,
  activity: {
    enabled: true,
    actions: ["messages", "notifications"],
    messages: ADMIN_MESSAGES,
    notifications: ADMIN_NOTIFICATIONS,
  },

  modals: ADMIN_MODAL_REGISTRY,
  theme: ADMIN_THEME,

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
    variant: "admin",
    name: "Mr. Golu Panday",
    role: "Admin",
    avatar: null,
  },

  brand: {
    show: true,
  },

  sidebar: {
    footerLines: ["© AMS Hospital", "All rights reserved."],
    helpTitle: "Need Assistance?",
    helpSubtitle: "Contact IT Support",
  },
};

