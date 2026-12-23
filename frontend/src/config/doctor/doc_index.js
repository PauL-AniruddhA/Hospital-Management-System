// Adapter around the Doctor config files already imported by your original StaffHome.
// Keep your existing config files; this file only gathers them into one entity config.
import { DOC_NAVIGATION } from "./doc_navigation.config";
import { DOC_SECTION_MAP, DOC_ASIDE_MAP } from "./doc_sections.config";
import { ASIDE_QUICK_ACTIONS } from "./quickActions.config";
import { MESSAGES, NOTIFICATIONS } from "./activity.config";
import { MODAL_REGISTRY } from "./doc_modals.config";
import { DOCTOR_THEME } from "./doc_theme";
import doc from "../../assets/home/doc6.png";

export const DOCTOR_CONFIG = {
  entity: "doctor",
  navigation: DOC_NAVIGATION,
  sections: DOC_SECTION_MAP,
  asides: DOC_ASIDE_MAP,
  quickActions: ASIDE_QUICK_ACTIONS,
  activity: {
    enabled: true,
    actions: ["messages", "notifications"],
    messages: MESSAGES,
    notifications: NOTIFICATIONS,
  },
  modals: MODAL_REGISTRY,
  theme: DOCTOR_THEME,
  layout: {
    showTopbar: true,
    showSidebar: true,
    showAside: true,
    showCalendar: true,
    showQuickActions: true,
    showHelp: true,
    showFooter: true,
  },
  profile: {
    variant: "doctor",
    name: "Dr. Rajesh Sharma",
    role: "Cardiologist",
    avatar: doc,
  },
  brand: { show: true },
  sidebar: {
    footerLines: ["© AMS Hospital", "All rights reserved."],
    helpTitle: "Need Help?",
    helpSubtitle: "Contact IT Support",
  },
};
