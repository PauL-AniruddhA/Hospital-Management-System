import Profile from "../../components/modals/staff_Account_Sections/My_Profile";
import SettingsSection from "../../components/modals/staff_Account_Sections/SettingsSection";
import Privacy from "../../components/modals/staff_Account_Sections/Privacy";
import Sessions from "../../components/modals/staff_Account_Sections/Sessions";
import Security from "../../components/modals/staff_Account_Sections/Security";
import Language from "../../components/modals/staff_Account_Sections/Language";

export const MODAL_REGISTRY = {
  profile: { component: Profile, title: "My Profile", className: "profile-modal" },
  settings: { component: SettingsSection, title: "Settings", className: "settings-modal" },
  privacy: { component: Privacy, title: "Privacy", className: "privacy-modal" },
  security: { component: Security, title: "Security", className: "security-modal" },
  sessions: { component: Sessions, title: "Sessions", className: "sessions-modal" },
  language: { component: Language, title: "Language", className: "language-modal" },
};
