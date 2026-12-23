import {
  LayoutDashboard, CalendarDays, Stethoscope, ListChecks, ClipboardCheck,
  BriefcaseMedical, ClipboardList, Pill, FlaskConical, FileCheck2, Users,
  Send, MessageSquare, Video, Building2, ContactRound, LibraryBig,
  BookOpenCheck, Megaphone, Activity, Wallet, ChartNoAxesCombined, BadgeCheck,
} from "lucide-react";

export const DOC_NAVIGATION = [
  {
    id: "overview", label: "Overview", defaultTab: "dashboard",
    title: "OVERVIEW", theme: "blue",
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
      { id: "schedule", label: "Schedule", icon: CalendarDays },
      { id: "patient-records", label: "My Patients", icon: Stethoscope },
      { id: "patient-queue", label: "Queue", icon: ListChecks, count: 10 },
      { id: "visits", label: "Visits", icon: ClipboardCheck },
    ],
  },
  {
    id: "care", label: "Clinical", defaultTab: "workspace",
    title: "CARE", theme: "green",
    items: [
      { id: "workspace", label: "Workspace", icon: BriefcaseMedical },
      { id: "notes", label: "Notes", icon: ClipboardList },
      { id: "prescriptions", label: "Prescriptions", icon: Pill },
      { id: "lab-orders", label: "Lab Orders", icon: FlaskConical },
      { id: "certificates", label: "Certificates", icon: FileCheck2 },
    ],
  },
  {
    id: "connect", label: "Connect", defaultTab: "doctor-hub",
    title: "CONNECT", theme: "purple",
    items: [
      { id: "doctor-hub", label: "Doctor Hub", icon: Users, tag: "NEW" },
      { id: "referrals", label: "Referrals", icon: Send },
      { id: "case-reviews", label: "Case Reviews", icon: MessageSquare },
      { id: "MDT", label: "Meetings", icon: Video },
      { id: "research", label: "Research", icon: FlaskConical },
    ],
  },
  {
    id: "hospital", label: "Hospital", defaultTab: "faculty",
    title: "HOSPITAL", theme: "orange",
    items: [
      { id: "faculty", label: "Departments", icon: Building2 },
      { id: "directory", label: "Directory", icon: ContactRound },
      { id: "med-library", label: "Library", icon: LibraryBig },
      { id: "guidelines", label: "Guidelines", icon: BookOpenCheck },
      { id: "notices", label: "Notices", icon: Megaphone },
    ],
  },
  {
    id: "personal", label: "Personal", defaultTab: "salary",
    title: "PERSONAL", theme: "gray",
    items: [
      { id: "development", label: "Development", icon: Activity },
      { id: "salary", label: "Payroll", icon: Wallet },
      { id: "appraisals", label: "Appraisals", icon: ChartNoAxesCombined },
      { id: "credentials", label: "Credentials", icon: BadgeCheck },
    ],
  },
];
