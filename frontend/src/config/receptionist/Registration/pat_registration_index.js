import { PATIENT_REGISTRATION_NAVIGATION } from "./pat_registration_navigation.config";
import { PATIENT_REGISTRATION_SECTION_MAP, PATIENT_REGISTRATION_ASIDE_MAP } from "./pat_registration_sections";
import { PATIENT_REGISTRATION_THEME } from "./pat_registration_theme";

// Independent portal configuration. It intentionally does not modify the
// existing RECEPTIONIST_CONFIG; both can later be connected by a switcher.
export const PATIENT_REGISTRATION_CONFIG = {
  entity: "registration",
  navigation: PATIENT_REGISTRATION_NAVIGATION,
  sections: PATIENT_REGISTRATION_SECTION_MAP,
  asides: PATIENT_REGISTRATION_ASIDE_MAP,
  quickActions: [],
  activity: { enabled: true, actions: ["notifications"], messages: [], notifications: [] },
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
        background:"linear-gradient(110deg, #8E4B27, #C46A2D 55%, #E69A52)",
        iconBackground: "rgba(255,255,255,0.18)",
        iconColor: "#FFFFFF",
        textColor: "#FFF8F1",
  
        name: "AMS",
        // tagline: "HOSPITAL",
      },
    },
  ],
},

  theme: PATIENT_REGISTRATION_THEME,
  layout: {
    showTopbar: true,
    showSidebar: false,
    showAside: false,
    showCalendar: false,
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
    footerLines: ["© AMS Hospital", "Patient Registration"],
    helpTitle: "Need Help?",
    helpSubtitle: "Contact IT Support",
  },
};
