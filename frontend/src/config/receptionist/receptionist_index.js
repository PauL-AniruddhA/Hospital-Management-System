// INTEGRATION TEMPLATE:
// Replace these empty values with your existing Receptionist config imports.

import { MESSAGES, NOTIFICATIONS } from "../doctor/activity.config";
import { RECEPTIONIST_NAVIGATION } from "./receptionist_navigation.config";
import { RECEPTIONIST_ASIDE_MAP, RECEPTIONIST_SECTION_MAP } from "./receptionist_sections.config";
import { RECEPTIONIST_THEME } from "./receptionist_theme";

// Connect the Receptionist's actual navigation and page components.
RECEPTIONIST_THEME

export const RECEPTIONIST_CONFIG = {
  entity: "receptionist",
  navigation: RECEPTIONIST_NAVIGATION,
  sections: RECEPTIONIST_SECTION_MAP,
  asides: RECEPTIONIST_ASIDE_MAP,
  quickActions: [],
  activity: {
    enabled: true,
    actions: ["messages", "notifications"],
    messages: MESSAGES,
    notifications: NOTIFICATIONS,
  },
  modals: {},
  // workspaceSwitcher: {
  //   enabled: true,

  //   workspaces: [
  //     {
  //       id: "receptionist",
  //       label: "Dashboard",
  //       path: "/receptionist",
  //     },
  //     {
  //       id: "registration",
  //       label: "Workspace",
  //       path: "/reception-registration",
  //     },
  //   ],
  // },
  
workspaceSwitcher: {
  enabled: true,

  workspaces: [
    {
      id: "receptionist",
      label: "Dashboard",
      path: "/receptionist",
      icon: "monitor",

      brandTheme: {
        background:"linear-gradient(110deg, #0B477B, #1769AA 55%, #3B91D1)",
        iconBackground: "rgba(255,255,255,0.18)",
        iconColor: "#FFFFFF",
        textColor: "#F1F8FF",
        
        name: "AMS",
        // tagline: "PATIENT REGISTRATION",
      },
    },
    
    {
      id: "registration",
      label: "Workspace",
      path: "/reception-registration",
      icon: "clipboard-plus",
      
      brandTheme: {
        background: "linear-gradient(110deg, #8E4B27, #C46A2D 55%, #E69A52)",
        iconBackground: "rgba(255,255,255,0.18)",
        iconColor: "#FFFFFF",
        textColor: "#FFF8F1",
  
        name: "AMS",
        tagline: "HOSPITAL",
      },
    },
  ],
},

  theme: RECEPTIONIST_THEME,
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
    showQuickActions: true,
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
