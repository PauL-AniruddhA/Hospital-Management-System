import {
  LayoutDashboard, CalendarDays, Stethoscope, ListChecks, ClipboardCheck,
  BriefcaseMedical, ClipboardList, Pill, FlaskConical, FileCheck2, Users,
  Send, MessageSquare, Video, Building2, ContactRound, LibraryBig,
  BookOpenCheck, Megaphone, Activity, Wallet, ChartNoAxesCombined, BadgeCheck,
} from "lucide-react";

export const RECEPTIONIST_NAVIGATION = [
  {
    id: "overview", label: "Overview", defaultTab: "dashboard",
    title: "OVERVIEW", theme: "blue",

  },
  {
    id: "care", label: "Clinical", defaultTab: "workspace",
    title: "CARE", theme: "green",
  },
  {
    id: "connect", label: "Connect", defaultTab: "doctor-hub",
    title: "CONNECT", theme: "purple",
  },
  {
    id: "hospital", label: "Hospital", defaultTab: "faculty",
    title: "HOSPITAL", theme: "orange",
  },
  {
    id: "personal", label: "Personal", defaultTab: "salary",
    title: "PERSONAL", theme: "gray",
  },
];
