import {
  LayoutDashboard, UserPlus, Users, ClipboardList, History,
} from "lucide-react";

// Independent navigation for the Patient Registration Portal.
export const PATIENT_REGISTRATION_NAVIGATION = [
  { id: "workspace", label: "Workspace", defaultTab: "registration-workspace", title: "WORKSPACE", theme: "blue", icon: LayoutDashboard },
  { id: "new-registration", label: "Registration", defaultTab: "new-registration", title: "NEW REGISTRATION", theme: "green", icon: UserPlus },
  { id: "existing-patients", label: "Appointments", defaultTab: "existing-patients", title: "EXISTING PATIENTS", theme: "purple", icon: Users },
  { id: "visit-management", label: "OPD/IPD", defaultTab: "visit-management", title: "VISIT MANAGEMENT", theme: "orange", icon: ClipboardList },
  { id: "registration-history", label: "Billing/Payment", defaultTab: "registration-history", title: "REGISTRATION HISTORY", theme: "gray", icon: History },
];
