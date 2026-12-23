// INTEGRATION TEMPLATE:
// Replace these empty values with your existing Receptionist config imports.

import { RECEPTIONIST_NAVIGATION } from "./receptionist_navigation.config";
import { RECEPTIONIST_THEME } from "./receptionist_theme";

// Connect the Receptionist's actual navigation and page components.
RECEPTIONIST_THEME

export const RECEPTIONIST_CONFIG = {
  entity: "receptionist",
  navigation: RECEPTIONIST_NAVIGATION,
  sections: {},
  quickActions: [],
  activity: { messages: [], notifications: [] },
  modals: {},
  theme:RECEPTIONIST_THEME,
  // theme: {
  //   colors: {
  //     primary: "#087e8b",
  //     background: "#f3f8f9",
  //     surface: "#ffffff",
  //     // sidebar: "#ffffff",
  //     // topbar: "#ffffff",
  //     text: "#17343a",
  //     muted: "#61777c",
  //     border: "#dce8e9",
  //     button: "#087e8b",
  //   },
  //   layout: {
  //     sidebarWidth: "205px",
  //     asideWidth: "20%",
  //     topbarHeight: "82px",
  //   },
  // },
  layout: {
    showTopbar: true,
    showSidebar: false,
    showAside: true,
    showCalendar: true,
    showQuickActions: false,
    showHelp: false,
    showFooter: false,
  },
  profile: {
    variant: "receptionist",
    name: "Receptionist",
    role: "Front Desk",
  },
  brand: { show: true },
  sidebar: {
    footerLines: ["© AMS Hospital", "All rights reserved."],
    helpTitle: "Need Help?",
    helpSubtitle: "Contact IT Support",
  },
};
