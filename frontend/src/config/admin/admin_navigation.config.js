
// import {
//   LayoutDashboard,
//   ChartNoAxesCombined,
//   FileBarChart,
//   CalendarDays,
//   Users,
//   Stethoscope,
//   UserRoundCog,
//   Building2,
//   ClipboardList,
//   Receipt,
//   CreditCard,
//   Wallet,
//   Package,
//   Wrench,
//   Hospital,
//   MessageSquare,
//   Bell,
//   Megaphone,
//   ShieldCheck,
//   KeyRound,
//   ScrollText,
//   Settings,
//   UserRound,
//   UserPlus,
//   Search,
//   Activity,
//   Clock,
//   CalendarCheck,
//   Bed,
//   LogIn,
//   LogOut,
//   FileText,
//   Plus,
//   RotateCcw,
//   ArrowLeftRight,
//   ChartPie,
//   Boxes,
//   Tags,
//   Microscope,
//   Pill,
//   ClipboardCheck,
//   UsersRound,
//   UserCheck,
//   UserCog,
//   Lock,
//   Shield,
//   History,
//   SlidersHorizontal,
//   CalendarClock,
//   BriefcaseBusiness,
//   Building,
//   Stethoscope as DoctorIcon,
// } from "lucide-react";

// /*
// |--------------------------------------------------------------------------
// | ADMIN NAVIGATION
// |--------------------------------------------------------------------------
// |
// | Structure:
// | Section
// |   └── Parent Item
// |         └── Children (optional)
// |
// | Parent with children:
// |   - defaultTab: destination when parent is clicked
// |   - children: expandable submenu items
// |
// | Child:
// |   - id: unique workspace destination
// |   - label: sidebar display name
// |   - icon: lucide icon component
// |
// */

// export const ADMIN_NAVIGATION = [

//   // ============================================================
//   // 1. OVERVIEW
//   // ============================================================

//   {
//     id: "overview",
//     label: "Overview",
//     defaultTab: "dashboard",
//     title: "OVERVIEW",
//     theme: "blue",

//     items: [
//       {
//         id: "dashboard",
//         label: "Dashboard",
//         icon: LayoutDashboard,
//       },

//       {
//         id: "analytics",
//         label: "Analytics",
//         icon: ChartNoAxesCombined,
//         defaultTab: "analytics",
//         count: 10,
//         children: [
//           {
//             id: "analytics-overview",
//             label: "Analytics Overview",
//             icon: ChartPie,
//           },
//           {
//             id: "patient-analytics",
//             label: "Patient Analytics",
//             icon: Users,
//           },
//           {
//             id: "financial-analytics",
//             label: "Financial Analytics",
//             icon: Wallet,
//           },
//           {
//             id: "operational-analytics",
//             label: "Operational Analytics",
//             icon: Activity,
//           },
//         ],
//       },

//       {
//         id: "reports",
//         label: "Reports",
//         icon: FileBarChart,
//         defaultTab: "reports-overview",
//         children: [
//           {
//             id: "reports-overview",
//             label: "Reports Overview",
//             icon: FileText,
//           },
//           {
//             id: "patient-reports",
//             label: "Patient Reports",
//             icon: Users,
//           },
//           {
//             id: "financial-reports",
//             label: "Financial Reports",
//             icon: Receipt,
//           },
//           {
//             id: "operational-reports",
//             label: "Operational Reports",
//             icon: ClipboardList,
//           },
//         ],
//       },
//     ],
//   },

//   // ============================================================
//   // 2. OPERATIONS
//   // ============================================================

//   {
//     id: "operations",
//     label: "Operations",
//     defaultTab: "appointments",
//     title: "OPERATIONS",
//     theme: "green",

//     items: [
//       {
//         id: "appointments",
//         label: "Appointments",
//         icon: CalendarDays,
//         defaultTab: "appointments-overview",
//         children: [
//           {
//             id: "appointments-overview",
//             label: "Appointment Overview",
//             icon: CalendarCheck,
//           },
//           {
//             id: "all-appointments",
//             label: "All Appointments",
//             icon: ClipboardList,
//           },
//           {
//             id: "appointment-requests",
//             label: "Appointment Requests",
//             icon: Clock,
//           },
//           {
//             id: "appointment-calendar",
//             label: "Appointment Calendar",
//             icon: CalendarClock,
//           },
//         ],
//       },

//       {
//         id: "patients",
//         label: "Patients",
//         icon: Users,
//         defaultTab: "patient-overview",
//         children: [
//           {
//             id: "patient-overview",
//             label: "Patient Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "patient-directory",
//             label: "Patient Directory",
//             icon: Search,
//           },
//           {
//             id: "patient-registration",
//             label: "Patient Registration",
//             icon: UserPlus,
//           },
//           {
//             id: "patient-records",
//             label: "Patient Records",
//             icon: FileText,
//           },
//           {
//             id: "patient-visits",
//             label: "Patient Visits",
//             icon: Activity,
//           },
//         ],
//       },

//       {
//         id: "doctors",
//         label: "Doctors",
//         icon: Stethoscope,
//         defaultTab: "doctor-overview",
//         children: [
//           {
//             id: "doctor-overview",
//             label: "Doctor Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "doctor-directory",
//             label: "Doctor Directory",
//             icon: Search,
//           },
//           {
//             id: "doctor-scheduling",
//             label: "Doctor Scheduling",
//             icon: CalendarDays,
//           },
//           {
//             id: "doctor-availability",
//             label: "Doctor Availability",
//             icon: Clock,
//           },
//           {
//             id: "doctor-credentials",
//             label: "Credentials",
//             icon: ShieldCheck,
//           },
//           {
//             id: "doctor-performance",
//             label: "Performance",
//             icon: ChartNoAxesCombined,
//           },
//         ],
//       },

//       {
//         id: "staff",
//         label: "Staff",
//         icon: UserRoundCog,
//         defaultTab: "staff-overview",
//         children: [
//           {
//             id: "staff-overview",
//             label: "Staff Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "staff-directory",
//             label: "Staff Directory",
//             icon: UsersRound,
//           },
//           {
//             id: "staff-attendance",
//             label: "Attendance",
//             icon: CalendarCheck,
//           },
//           {
//             id: "staff-shifts",
//             label: "Shift Management",
//             icon: Clock,
//           },
//           {
//             id: "staff-credentials",
//             label: "Staff Credentials",
//             icon: ShieldCheck,
//           },
//         ],
//       },

//       {
//         id: "departments",
//         label: "Departments",
//         icon: Building2,
//         defaultTab: "department-overview",
//         children: [
//           {
//             id: "department-overview",
//             label: "Department Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "department-directory",
//             label: "Department Directory",
//             icon: Building,
//           },
//           {
//             id: "department-heads",
//             label: "Department Heads",
//             icon: UserCheck,
//           },
//           {
//             id: "department-assignments",
//             label: "Department Assignments",
//             icon: ClipboardCheck,
//           },
//         ],
//       },

//       {
//         id: "scheduling",
//         label: "Scheduling",
//         icon: ClipboardList,
//         defaultTab: "scheduling-overview",
//         children: [
//           {
//             id: "scheduling-overview",
//             label: "Scheduling Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "patient-queue",
//             label: "Patient Queue",
//             icon: Users,
//           },
//           {
//             id: "admissions",
//             label: "Admissions",
//             icon: LogIn,
//           },
//           {
//             id: "discharges",
//             label: "Discharges",
//             icon: LogOut,
//           },
//           {
//             id: "bed-management",
//             label: "Bed Management",
//             icon: Bed,
//           },
//         ],
//       },
//     ],
//   },

//   // ============================================================
//   // 3. FINANCE
//   // ============================================================

//   {
//     id: "finance",
//     label: "Finance",
//     defaultTab: "billing-overview",
//     title: "FINANCE",
//     theme: "purple",

//     items: [
//       {
//         id: "billing",
//         label: "Billing",
//         icon: Receipt,
//         defaultTab: "billing-overview",
//         children: [
//           {
//             id: "billing-overview",
//             label: "Billing Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "all-bills",
//             label: "All Bills",
//             icon: FileText,
//           },
//           {
//             id: "create-invoice",
//             label: "Create Invoice",
//             icon: Plus,
//           },
//           {
//             id: "pending-bills",
//             label: "Pending Bills",
//             icon: Clock,
//           },
//           {
//             id: "refunds",
//             label: "Refunds",
//             icon: RotateCcw,
//           },
//         ],
//       },

//       {
//         id: "payments",
//         label: "Payments",
//         icon: CreditCard,
//         defaultTab: "payment-overview",
//         children: [
//           {
//             id: "payment-overview",
//             label: "Payment Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "transactions",
//             label: "Transactions",
//             icon: ArrowLeftRight,
//           },
//           {
//             id: "reconciliation",
//             label: "Reconciliation",
//             icon: ClipboardCheck,
//           },
//         ],
//       },

//       {
//         id: "expenses",
//         label: "Expenses",
//         icon: Wallet,
//         defaultTab: "expenses-overview",
//         children: [
//           {
//             id: "expenses-overview",
//             label: "Expense Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "all-expenses",
//             label: "All Expenses",
//             icon: Receipt,
//           },
//           {
//             id: "expense-categories",
//             label: "Expense Categories",
//             icon: Tags,
//           },
//         ],
//       },

//       {
//         id: "payroll",
//         label: "Payroll",
//         icon: BriefcaseBusiness,
//         defaultTab: "payroll-overview",
//         children: [
//           {
//             id: "payroll-overview",
//             label: "Payroll Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "salary-management",
//             label: "Salary Management",
//             icon: Wallet,
//           },
//           {
//             id: "payroll-history",
//             label: "Payroll History",
//             icon: History,
//           },
//         ],
//       },
//     ],
//   },

//   // ============================================================
//   // 4. RESOURCES
//   // ============================================================

//   {
//     id: "resources",
//     label: "Resources",
//     defaultTab: "inventory-overview",
//     title: "RESOURCES",
//     theme: "orange",

//     items: [
//       {
//         id: "inventory",
//         label: "Inventory",
//         icon: Package,
//         defaultTab: "inventory-overview",
//         children: [
//           {
//             id: "inventory-overview",
//             label: "Inventory Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "stock-management",
//             label: "Stock Management",
//             icon: Boxes,
//           },
//           {
//             id: "inventory-categories",
//             label: "Categories",
//             icon: Tags,
//           },
//           {
//             id: "stock-movement",
//             label: "Stock Movement",
//             icon: ArrowLeftRight,
//           },
//         ],
//       },

//       {
//         id: "laboratory",
//         label: "Laboratory",
//         icon: Microscope,
//         defaultTab: "laboratory-overview",
//         children: [
//           {
//             id: "laboratory-overview",
//             label: "Laboratory Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "lab-orders",
//             label: "Lab Orders",
//             icon: ClipboardList,
//           },
//           {
//             id: "lab-reports",
//             label: "Lab Reports",
//             icon: FileBarChart,
//           },
//         ],
//       },

//       {
//         id: "pharmacy",
//         label: "Pharmacy",
//         icon: Pill,
//         defaultTab: "pharmacy-overview",
//         children: [
//           {
//             id: "pharmacy-overview",
//             label: "Pharmacy Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "medicine-inventory",
//             label: "Medicine Inventory",
//             icon: Package,
//           },
//           {
//             id: "medicine-dispensing",
//             label: "Medicine Dispensing",
//             icon: ClipboardCheck,
//           },
//         ],
//       },

//       {
//         id: "equipment",
//         label: "Equipment",
//         icon: Wrench,
//         defaultTab: "equipment-overview",
//         children: [
//           {
//             id: "equipment-overview",
//             label: "Equipment Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "equipment-list",
//             label: "Equipment List",
//             icon: ClipboardList,
//           },
//           {
//             id: "equipment-maintenance",
//             label: "Maintenance",
//             icon: Wrench,
//           },
//         ],
//       },

//       {
//         id: "facilities",
//         label: "Facilities",
//         icon: Hospital,
//         defaultTab: "facilities-overview",
//         children: [
//           {
//             id: "facilities-overview",
//             label: "Facilities Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "facility-management",
//             label: "Facility Management",
//             icon: Building2,
//           },
//         ],
//       },
//     ],
//   },


//   // ============================================================
//   // 5. ADMINISTRATION
//   // ============================================================

//   {
//     id: "administration",
//     label: "Administration",
//     defaultTab: "user-management",
//     title: "ADMINISTRATION",
//     theme: "gray",

//     items: [
//       {
//         id: "users",
//         label: "User Management",
//         icon: UserRound,
//         defaultTab: "user-management",
//         children: [
//           {
//             id: "user-management",
//             label: "All Users",
//             icon: Users,
//           },
//           {
//             id: "active-users",
//             label: "Active Users",
//             icon: UserCheck,
//           },
//           {
//             id: "pending-users",
//             label: "Pending Users",
//             icon: Clock,
//           },
//           {
//             id: "user-creation",
//             label: "Create User",
//             icon: UserPlus,
//           },
//         ],
//       },

//       {
//         id: "roles-permissions",
//         label: "Roles & Permissions",
//         icon: ShieldCheck,
//         defaultTab: "roles-overview",
//         children: [
//           {
//             id: "roles-overview",
//             label: "Roles Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "roles",
//             label: "Roles",
//             icon: UsersRound,
//           },
//           {
//             id: "permissions",
//             label: "Permissions",
//             icon: KeyRound,
//           },
//           {
//             id: "role-assignments",
//             label: "Role Assignments",
//             icon: UserCog,
//           },
//         ],
//       },

//       {
//         id: "access-control",
//         label: "Access Control",
//         icon: Lock,
//         defaultTab: "access-control",
//       },

//       {
//         id: "audit-logs",
//         label: "Audit Logs",
//         icon: ScrollText,
//         defaultTab: "audit-logs",
//       },

//       {
//         id: "security",
//         label: "Security",
//         icon: Shield,
//         defaultTab: "security-overview",
//         children: [
//           {
//             id: "security-overview",
//             label: "Security Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "security-events",
//             label: "Security Events",
//             icon: Activity,
//           },
//           {
//             id: "login-history",
//             label: "Login History",
//             icon: History,
//           },
//         ],
//       },

//       {
//         id: "settings",
//         label: "Settings",
//         icon: Settings,
//         defaultTab: "general-settings",
//         children: [
//           {
//             id: "general-settings",
//             label: "General Settings",
//             icon: SlidersHorizontal,
//           },
//           {
//             id: "hospital-settings",
//             label: "Hospital Settings",
//             icon: Hospital,
//           },
//           {
//             id: "system-settings",
//             label: "System Settings",
//             icon: Settings,
//           },
//         ],
//       },
//     ],
//   },
//   // ============================================================
//   // 6. COMMUNICATION
//   // ============================================================

//   {
//     id: "communication",
//     label: "Communication",
//     defaultTab: "announcements",
//     title: "COMMUNICATION",
//     theme: "cyan",

//     items: [
//       {
//         id: "announcements",
//         label: "Announcements",
//         icon: Megaphone,
//         defaultTab: "announcements",
//         children: [
//           {
//             id: "all-announcements",
//             label: "All Announcements",
//             icon: FileText,
//           },
//           {
//             id: "create-announcement",
//             label: "Create Announcement",
//             icon: Plus,
//           },
//           {
//             id: "scheduled-announcements",
//             label: "Scheduled Announcements",
//             icon: CalendarClock,
//           },
//         ],
//       },

//       {
//         id: "events",
//         label: "Events & Meetings",
//         icon: CalendarDays,
//         defaultTab: "events-overview",
//         children: [
//           {
//             id: "events-overview",
//             label: "Events Overview",
//             icon: LayoutDashboard,
//           },
//           {
//             id: "hospital-events",
//             label: "Hospital Events",
//             icon: CalendarDays,
//           },
//           {
//             id: "meetings",
//             label: "Meetings",
//             icon: UsersRound,
//           },
//         ],
//       },
//     ],
//   },
// ];



// import {
//   Building,
//   LayoutDashboard,
//   ChartNoAxesCombined,
//   ChartPie,
//   FileBarChart,
//   TrendingUp,
//   Activity,
//   Users,
//   UsersRound,
//   UserRoundCog,
//   UserPlus,
//   UserCheck,
//   ContactRound,
//   Stethoscope,
//   Building2,
//   CalendarDays,
//   CalendarCheck,
//   CalendarClock,
//   Clock,
//   ClipboardList,
//   ClipboardCheck,
//   BriefcaseMedical,
//   FileText,
//   FileCheck2,
//   Pill,
//   FlaskConical,
//   Microscope,
//   Scan,
//   HeartPulse,
//   Bed,
//   Ambulance,
//   LogIn,
//   LogOut,
//   Receipt,
//   CreditCard,
//   Wallet,
//   Banknote,
//   Landmark,
//   Package,
//   Boxes,
//   ShoppingCart,
//   Truck,
//   Wrench,
//   Hospital,
//   MessageSquare,
//   MessagesSquare,
//   Bell,
//   Megaphone,
//   Headset,
//   ShieldCheck,
//   ShieldAlert,
//   KeyRound,
//   Lock,
//   Fingerprint,
//   ScrollText,
//   History,
//   Settings,
//   SlidersHorizontal,
//   Database,
//   Globe,
//   BookOpenCheck,
//   GraduationCap,
//   Star,
//   Search,
//   Tags,
//   Archive,
//   RotateCcw,
//   ArrowLeftRight,
//   FileClock,
//   HandCoins,
//   CircleDollarSign,
//   CalendarRange,
//   FileSpreadsheet,
//   HeartHandshake,
//   UserRoundCheck,
// } from "lucide-react";


// export const ADMIN_NAVIGATION = [

//   {
//     id: "overview",
//     label: "Overview",
//     defaultTab: "admin-dashboard",
//     title: "OVERVIEW",
//     theme: "blue",

//     items: [
//       { id: "admin-dashboard", label: "Dashboard", icon: LayoutDashboard },
//       { id: "hospital-performance", label: "Hospital Performance", icon: TrendingUp },
//       { id: "live-operations", label: "Live Operations", icon: Activity },

//       { id: "hospital-analytics", label: "Hospital Analytics", icon: ChartPie },
//       // { id: "patient-analytics", label: "Patient Analytics", icon: Users },
//       // { id: "workforce-analytics", label: "Workforce Analytics", icon: UsersRound },
//       // { id: "clinical-analytics", label: "Clinical Analytics", icon: HeartPulse },
//       // { id: "financial-analytics", label: "Financial Analytics", icon: Wallet },
//       // { id: "operational-analytics", label: "Operational Analytics", icon: ChartNoAxesCombined },
//       // { id: "resource-analytics", label: "Resource Analytics", icon: Package },

//       { id: "management-reports", label: "Management Reports", icon: FileBarChart },
//       // { id: "patient-reports", label: "Patient Reports", icon: FileText },
//       // { id: "clinical-reports", label: "Clinical Reports", icon: Stethoscope },
//       // { id: "workforce-reports", label: "Workforce Reports", icon: UsersRound },
//       // { id: "financial-reports", label: "Financial Reports", icon: Receipt },
//       // { id: "operational-reports", label: "Operational Reports", icon: ClipboardList },
//       // { id: "compliance-reports", label: "Compliance Reports", icon: ShieldCheck },
//     ],
//   },

//   {
//     id: "people",
//     label: "Employee",
//     defaultTab: "staff-management",
//     title: "STAFF MANAGEMENT",
//     theme: "teal",

//     items: [
//       { id: "staff-directory", label: "Staff Directory", icon: UsersRound },
//       { id: "staff-recruitment", label: "Staff Recruitment", icon: LayoutDashboard },
//       { id: "staff-salary", label: "Staff Payslip", icon: LayoutDashboard },
//       { id: "staff-leave", label: "Attendance & Leave", icon: CalendarRange },
//       { id: "staff-performance", label: "Performance Evaluation", icon: ChartNoAxesCombined },
      
//       // { id: "staff-management", label: "Staff Management", icon: LayoutDashboard },
//       // { id: "staff-overview", label: "Staff Overview", icon: LayoutDashboard },
//       // { id: "staff-attendance", label: "Attendance", icon: CalendarCheck },
//       // { id: "staff-registration", label: "Add Staff", icon: UserPlus },
//       // { id: "staff-registration", label: "Staff Registration", icon: UserPlus },
//       // { id: "staff-designations", label: "Designations", icon: ContactRound },
//       // { id: "staff-shifts", label: "Shift Management", icon: Clock },
//       // { id: "staff-credentials", label: "Staff Credentials", icon: ShieldCheck },
//       // { id: "staff-archives", label: "Archived Staff", icon: Archive },
      
//       // { id: "patient-overview", label: "Patient Overview", icon: LayoutDashboard },
//       // { id: "patient-directory", label: "Patient Directory", icon: Users },
//       // { id: "patient-registration", label: "Patient Registration", icon: UserPlus },
//       // { id: "patient-records", label: "Patient Records", icon: FileText },
//       // { id: "patient-visits", label: "Patient Visits", icon: Activity },
//       // { id: "patient-history", label: "Patient History", icon: History },
//       // { id: "patient-feedback", label: "Patient Feedback", icon: Star },
//       // { id: "patient-archives", label: "Archived Patients", icon: Archive },

//       // { id: "doctor-overview", label: "Doctor Overview", icon: LayoutDashboard },
//       // { id: "doctor-directory", label: "Doctor Directory", icon: Stethoscope },
//       // { id: "doctor-registration", label: "Add Doctor", icon: UserPlus },
//       // { id: "doctor-departments", label: "Doctor Assignments", icon: Building2 },
//       // { id: "doctor-scheduling", label: "Doctor Scheduling", icon: CalendarDays },
//       // { id: "doctor-availability", label: "Doctor Availability", icon: Clock },
//       // { id: "doctor-credentials", label: "Credentials & Licenses", icon: FileCheck2 },
//       // { id: "doctor-performance", label: "Doctor Performance", icon: ChartNoAxesCombined },
//       // { id: "doctor-archives", label: "Archived Doctors", icon: Archive },


//       // { id: "department-overview", label: "Department Overview", icon: LayoutDashboard },
//       // { id: "department-directory", label: "Department Directory", icon: Building2 },
//       // { id: "department-creation", label: "Add Department", icon: Building },
//       // { id: "department-heads", label: "Department Heads", icon: UserCheck },
//       // { id: "department-assignments", label: "Staff Assignments", icon: Users },
//       // { id: "department-performance", label: "Department Performance", icon: ChartNoAxesCombined },

//       // { id: "designation-management", label: "Designations & Grades", icon: ContactRound },
//       // { id: "employment-types", label: "Employment Types", icon: BriefcaseMedical },
//       // { id: "organizational-hierarchy", label: "Organizational Hierarchy", icon: Building2 },
//     ],
//   },

//   {
//     id: "operations",
//     label: "Operations",
//     defaultTab: "appointment-overview",
//     title: "HOSPITAL OPERATIONS",
//     theme: "green",

//     items: [
//       { id: "appointment-overview", label: "Appointment Overview", icon: LayoutDashboard },
//       { id: "all-appointments", label: "All Appointments", icon: CalendarDays },
//       { id: "appointment-requests", label: "Appointment Requests", icon: Clock },
//       { id: "appointment-calendar", label: "Appointment Calendar", icon: CalendarCheck },
//       { id: "appointment-rescheduling", label: "Rescheduling", icon: RotateCcw },
//       { id: "appointment-cancellations", label: "Cancellations", icon: FileClock },

//       { id: "queue-overview", label: "Queue Overview", icon: LayoutDashboard },
//       { id: "patient-queue", label: "Patient Queue", icon: Users },
//       { id: "doctor-queue", label: "Doctor Queue", icon: Stethoscope },
//       { id: "queue-allocation", label: "Queue Allocation", icon: ArrowLeftRight },
//       { id: "queue-monitoring", label: "Queue Monitoring", icon: Activity },

//       { id: "admission-overview", label: "Admission Overview", icon: LayoutDashboard },
//       { id: "patient-admissions", label: "Patient Admissions", icon: LogIn },
//       { id: "inpatient-management", label: "Inpatient Management", icon: Bed },
//       { id: "patient-transfers", label: "Patient Transfers", icon: ArrowLeftRight },
//       { id: "discharge-management", label: "Discharges", icon: LogOut },

//       { id: "bed-overview", label: "Bed Overview", icon: LayoutDashboard },
//       { id: "bed-directory", label: "Bed Directory", icon: Search },
//       { id: "ward-management", label: "Ward Management", icon: Building2 },
//       { id: "bed-allocation", label: "Bed Allocation", icon: ArrowLeftRight },
//       { id: "bed-availability", label: "Bed Availability", icon: Activity },

//       { id: "emergency-overview", label: "Emergency Overview", icon: LayoutDashboard },
//       { id: "emergency-cases", label: "Emergency Cases", icon: HeartPulse },
//       { id: "emergency-staff", label: "Emergency Staff", icon: Users },
//       { id: "emergency-resources", label: "Emergency Resources", icon: Package },

//       { id: "ot-overview", label: "OT Overview", icon: LayoutDashboard },
//       { id: "ot-scheduling", label: "OT Scheduling", icon: CalendarDays },
//       { id: "ot-availability", label: "OT Availability", icon: Clock },
//       { id: "ot-assignments", label: "OT Assignments", icon: Users },

//       { id: "service-overview", label: "Service Overview", icon: LayoutDashboard },
//       { id: "service-directory", label: "Service Directory", icon: ClipboardList },
//       { id: "service-categories", label: "Service Categories", icon: Tags },
//       { id: "service-pricing", label: "Service Pricing", icon: Receipt },
//     ],
//   },

//   {
//     id: "clinical",
//     label: "Clinical",
//     defaultTab: "clinical-overview",
//     title: "CLINICAL MANAGEMENT",
//     theme: "purple",

//     items: [
//       { id: "clinical-overview", label: "Clinical Overview", icon: LayoutDashboard },
//       { id: "medical-records", label: "Medical Records", icon: FileText },
//       { id: "clinical-documentation", label: "Clinical Documentation", icon: ClipboardList },
//       { id: "clinical-history", label: "Clinical History", icon: History },
//       { id: "clinical-certificates", label: "Medical Certificates", icon: FileCheck2 },

//       { id: "laboratory-overview", label: "Laboratory Overview", icon: LayoutDashboard },
//       { id: "lab-test-catalogue", label: "Test Catalogue", icon: Microscope },
//       { id: "lab-orders", label: "Lab Orders", icon: ClipboardList },
//       { id: "lab-processing", label: "Test Processing", icon: Activity },
//       { id: "lab-reports", label: "Lab Reports", icon: FileBarChart },
//       { id: "lab-equipment", label: "Lab Equipment", icon: Wrench },

//       { id: "radiology-overview", label: "Radiology Overview", icon: LayoutDashboard },
//       { id: "imaging-services", label: "Imaging Services", icon: Scan },
//       { id: "imaging-orders", label: "Imaging Orders", icon: ClipboardList },
//       { id: "imaging-reports", label: "Imaging Reports", icon: FileText },
//       { id: "radiology-equipment", label: "Imaging Equipment", icon: Wrench },

//       { id: "pharmacy-overview", label: "Pharmacy Overview", icon: LayoutDashboard },
//       { id: "medicine-catalogue", label: "Medicine Catalogue", icon: Search },
//       { id: "prescription-management", label: "Prescriptions", icon: FileText },
//       { id: "medicine-dispensing", label: "Medicine Dispensing", icon: ClipboardCheck },
//       { id: "pharmacy-reports", label: "Pharmacy Reports", icon: FileBarChart },

//       { id: "blood-bank-overview", label: "Blood Bank Overview", icon: LayoutDashboard },
//       { id: "blood-donors", label: "Donor Registry", icon: Users },
//       { id: "blood-inventory", label: "Blood Inventory", icon: Package },
//       { id: "blood-requests", label: "Blood Requests", icon: ClipboardList },
//       { id: "blood-transfusion", label: "Transfusion Records", icon: FileCheck2 },

//       { id: "quality-overview", label: "Quality Overview", icon: LayoutDashboard },
//       { id: "clinical-audits", label: "Clinical Audits", icon: ClipboardCheck },
//       { id: "incident-management", label: "Incident Management", icon: ShieldAlert },
//       { id: "infection-control", label: "Infection Control", icon: HeartPulse },
//       { id: "patient-safety", label: "Patient Safety", icon: ShieldCheck },
//     ],
//   },

//   {
//     id: "finance",
//     label: "Finance",
//     defaultTab: "billing-overview",
//     title: "FINANCIAL MANAGEMENT",
//     theme: "orange",

//     items: [
//       { id: "billing-overview", label: "Billing Overview", icon: LayoutDashboard },
//       { id: "all-bills", label: "All Bills", icon: Receipt },
//       { id: "invoice-management", label: "Invoice Management", icon: FileText },
//       { id: "pending-bills", label: "Pending Bills", icon: Clock },
//       { id: "refund-management", label: "Refund Management", icon: RotateCcw },
//       { id: "billing-categories", label: "Billing Categories", icon: Tags },

//       { id: "payment-overview", label: "Payment Overview", icon: LayoutDashboard },
//       { id: "all-transactions", label: "Transactions", icon: ArrowLeftRight },
//       { id: "payment-methods", label: "Payment Methods", icon: Wallet },
//       { id: "payment-reconciliation", label: "Reconciliation", icon: ClipboardCheck },
//       { id: "payment-settlements", label: "Settlements", icon: Landmark },

//       { id: "insurance-overview", label: "Insurance Overview", icon: LayoutDashboard },
//       { id: "insurance-providers", label: "Insurance Providers", icon: Building2 },
//       { id: "insurance-policies", label: "Policy Management", icon: FileText },
//       { id: "insurance-claims", label: "Claims Management", icon: ClipboardList },
//       { id: "claim-settlements", label: "Claim Settlements", icon: Banknote },

//       { id: "expense-overview", label: "Expense Overview", icon: LayoutDashboard },
//       { id: "all-expenses", label: "All Expenses", icon: Receipt },
//       { id: "expense-categories", label: "Expense Categories", icon: Tags },
//       { id: "expense-approvals", label: "Expense Approvals", icon: ClipboardCheck },

//       { id: "payroll-overview", label: "Payroll Overview", icon: LayoutDashboard },
//       { id: "salary-management", label: "Salary Management", icon: Wallet },
//       { id: "payroll-processing", label: "Payroll Processing", icon: Activity },
//       { id: "payroll-history", label: "Payroll History", icon: History },
//       { id: "salary-structures", label: "Salary Structures", icon: FileText },
//       { id: "payslips", label: "Payslips", icon: Receipt },

//       { id: "accounting-overview", label: "Accounting Overview", icon: LayoutDashboard },
//       { id: "chart-of-accounts", label: "Chart of Accounts", icon: FileSpreadsheet },
//       { id: "general-ledger", label: "General Ledger", icon: BookOpenCheck },
//       { id: "accounts-receivable", label: "Accounts Receivable", icon: HandCoins },
//       { id: "accounts-payable", label: "Accounts Payable", icon: Receipt },
//       { id: "financial-statements", label: "Financial Statements", icon: FileBarChart },
//     ],
//   },

//   {
//     id: "resources",
//     label: "Resources",
//     defaultTab: "inventory-overview",
//     title: "RESOURCE MANAGEMENT",
//     theme: "cyan",

//     items: [
//       { id: "inventory-overview", label: "Inventory Overview", icon: LayoutDashboard },
//       { id: "stock-management", label: "Stock Management", icon: Boxes },
//       { id: "inventory-categories", label: "Item Categories", icon: Tags },
//       { id: "stock-movement", label: "Stock Movement", icon: ArrowLeftRight },
//       { id: "stock-adjustments", label: "Stock Adjustments", icon: SlidersHorizontal },
//       { id: "low-stock", label: "Low Stock Alerts", icon: Bell },
//       { id: "inventory-audit", label: "Inventory Audit", icon: ClipboardCheck },

//       { id: "procurement-overview", label: "Procurement Overview", icon: LayoutDashboard },
//       { id: "purchase-requests", label: "Purchase Requests", icon: ClipboardList },
//       { id: "purchase-orders", label: "Purchase Orders", icon: FileText },
//       { id: "goods-receiving", label: "Goods Receiving", icon: Truck },
//       { id: "supplier-management", label: "Supplier Management", icon: Users },
//       { id: "purchase-approvals", label: "Purchase Approvals", icon: ClipboardCheck },

//       { id: "equipment-overview", label: "Equipment Overview", icon: LayoutDashboard },
//       { id: "equipment-directory", label: "Equipment Directory", icon: Search },
//       { id: "equipment-allocation", label: "Equipment Allocation", icon: ArrowLeftRight },
//       { id: "equipment-maintenance", label: "Maintenance", icon: Wrench },
//       { id: "equipment-service-history", label: "Service History", icon: History },

//       { id: "facility-overview", label: "Facility Overview", icon: LayoutDashboard },
//       { id: "facility-directory", label: "Facility Directory", icon: Building2 },
//       { id: "room-management", label: "Room Management", icon: Hospital },
//       { id: "maintenance-requests", label: "Maintenance Requests", icon: Wrench },
//       { id: "facility-assignments", label: "Facility Assignments", icon: ClipboardList },

//       { id: "vendor-overview", label: "Vendor Overview", icon: LayoutDashboard },
//       { id: "vendor-directory", label: "Vendor Directory", icon: Users },
//       { id: "vendor-contracts", label: "Contracts & Agreements", icon: FileText },
//       { id: "vendor-performance", label: "Vendor Performance", icon: ChartNoAxesCombined },

//       { id: "support-services-overview", label: "Services Overview", icon: LayoutDashboard },
//       { id: "housekeeping-management", label: "Housekeeping", icon: Building },
//       { id: "laundry-management", label: "Laundry Services", icon: ClipboardList },
//       { id: "dietary-management", label: "Dietary Services", icon: HeartPulse },
//       { id: "waste-management", label: "Waste Management", icon: Archive },
//       { id: "transport-management", label: "Transport Services", icon: Truck },
//     ],
//   },

//   {
//     id: "engagement",
//     label: "Engagement",
//     defaultTab: "communication-overview",
//     title: "COMMUNICATION & ENGAGEMENT",
//     theme: "pink",

//     items: [
//       { id: "communication-overview", label: "Communication Overview", icon: LayoutDashboard },
//       { id: "internal-messages", label: "Internal Messages", icon: MessageSquare },
//       { id: "message-center", label: "Message Center", icon: MessagesSquare },
//       { id: "notifications", label: "Notifications", icon: Bell },

//       { id: "announcement-overview", label: "Announcement Overview", icon: LayoutDashboard },
//       { id: "all-announcements", label: "All Announcements", icon: FileText },
//       { id: "create-announcement", label: "Create Announcement", icon: Megaphone },
//       { id: "scheduled-announcements", label: "Scheduled Announcements", icon: CalendarClock },
//       { id: "announcement-archives", label: "Announcement Archives", icon: Archive },

//       { id: "event-overview", label: "Events Overview", icon: LayoutDashboard },
//       { id: "hospital-events", label: "Hospital Events", icon: CalendarDays },
//       { id: "meetings", label: "Meetings", icon: Users },
//       { id: "event-calendar", label: "Event Calendar", icon: CalendarRange },

//       { id: "feedback-overview", label: "Feedback Overview", icon: LayoutDashboard },
//       { id: "patient-complaints", label: "Patient Complaints", icon: MessageSquare },
//       { id: "patient-satisfaction", label: "Patient Satisfaction", icon: Star },
//       { id: "support-tickets", label: "Support Tickets", icon: Headset },
//       { id: "support-requests", label: "Service Requests", icon: ClipboardList },
//     ],
//   },

//   {
//     id: "governance",
//     label: "Governance",
//     defaultTab: "user-management",
//     title: "ADMINISTRATION & GOVERNANCE",
//     theme: "gray",

//     items: [
//       { id: "user-management", label: "All Users", icon: Users },
//       { id: "active-users", label: "Active Users", icon: UserCheck },
//       { id: "pending-users", label: "Pending Users", icon: Clock },
//       { id: "user-creation", label: "Create User", icon: UserPlus },
//       { id: "user-approvals", label: "User Approvals", icon: ClipboardCheck },
//       { id: "user-archives", label: "Archived Users", icon: Archive },

//       { id: "roles-overview", label: "Roles Overview", icon: LayoutDashboard },
//       { id: "role-management", label: "Role Management", icon: UsersRound },
//       { id: "permission-management", label: "Permission Management", icon: KeyRound },
//       { id: "role-assignments", label: "Role Assignments", icon: UserRoundCheck },
//       { id: "access-control", label: "Access Control", icon: Lock },

//       { id: "security-overview", label: "Security Overview", icon: LayoutDashboard },
//       { id: "security-events", label: "Security Events", icon: ShieldAlert },
//       { id: "login-history", label: "Login History", icon: History },
//       { id: "audit-logs", label: "Audit Logs", icon: ScrollText },
//       { id: "activity-history", label: "Activity History", icon: Activity },
//       { id: "session-management", label: "Session Management", icon: Fingerprint },

//       { id: "compliance-overview", label: "Compliance Overview", icon: LayoutDashboard },
//       { id: "license-management", label: "Licenses & Registrations", icon: FileCheck2 },
//       { id: "accreditation-management", label: "Accreditations", icon: ShieldCheck },
//       { id: "policy-management", label: "Policies & SOPs", icon: BookOpenCheck },
//       { id: "document-management", label: "Official Documents", icon: FileText },
//       { id: "compliance-audits", label: "Compliance Audits", icon: ClipboardCheck },

//       { id: "hospital-profile", label: "Hospital Profile", icon: Hospital },
//       { id: "hospital-branches", label: "Branches & Locations", icon: Building },
//       { id: "hospital-departments", label: "Department Configuration", icon: Stethoscope },
//       { id: "hospital-working-hours", label: "Working Hours", icon: Clock },
//       { id: "hospital-calendar", label: "Hospital Calendar", icon: CalendarDays },
//       { id: "hospital-branding", label: "Branding & Identity", icon: SlidersHorizontal },

//       { id: "general-settings", label: "General Settings", icon: Settings },
//       { id: "system-settings", label: "System Settings", icon: SlidersHorizontal },
//       { id: "notification-settings", label: "Notification Settings", icon: Bell },
//       { id: "integration-management", label: "Integrations", icon: Globe },
//       { id: "data-management", label: "Data Management", icon: Database },
//       { id: "backup-management", label: "Backup & Recovery", icon: History },

//       { id: "master-data-overview", label: "Master Data Overview", icon: LayoutDashboard },
//       { id: "specialty-management", label: "Medical Specialties", icon: Stethoscope },
//       { id: "service-master", label: "Service Master", icon: ClipboardList },
//       { id: "diagnosis-master", label: "Diagnosis Master", icon: FileText },
//       { id: "medicine-master", label: "Medicine Master", icon: Pill },
//       { id: "location-master", label: "Location Master", icon: Building2 },
//       { id: "system-lookup-master", label: "Lookup Values", icon: Tags },
//     ],
//   },
// ];

import {
  LayoutDashboard, Activity, ClipboardCheck, ChartPie, FileBarChart, FileSpreadsheet,
  Megaphone, MessageSquare, CalendarDays, CalendarCheck, CalendarClock, CalendarRange,
  Headset, Star, Users, UsersRound, UserPlus, UserRoundCog, Stethoscope, Building2,
  Building, Clock, FileText, FileCheck2, Bed, HeartPulse, Ambulance, LogIn,
  FlaskConical, Scan, Pill, Droplets, ShieldAlert, ShieldCheck, ChartNoAxesCombined,
  GraduationCap, Receipt, CreditCard, Wallet, HandCoins, Banknote, RotateCcw, BookOpenCheck,
  Boxes, Bell, ShoppingCart, Truck, Wrench, Hospital, Archive, KeyRound, Lock,
  ScrollText, Fingerprint, Settings, Globe, Database, History, Tags, ClipboardList,
} from "lucide-react";

/*
|--------------------------------------------------------------------------
| ADMIN NAVIGATION  (flat, no children)
|--------------------------------------------------------------------------
| Module (topbar) -> items[] (sidebar) -> workspace (page)
|
| Module: { id, label, title, theme, defaultTab, items }
| Item:   { id, label, icon }   <- id is the unique workspace/route key
|
| Rules:
|  - Each sidebar item = ONE workspace page.
|  - Sub-areas (overview, list, create, archived, settings, reports)
|    live as TABS inside the page, not as sidebar items.
|  - "Create X" = button on the list page. "Archived X" = filter tab.
*/

export const ADMIN_NAVIGATION = [
  // ============================================================
  // 1. COMMAND CENTER
  // ============================================================
  {
    id: "command-center",
    label: "Command Center",
    title: "COMMAND CENTER",
    theme: "blue",
    defaultTab: "admin-dashboard",
    items: [
      { id: "admin-dashboard", label: "Dashboard", icon: LayoutDashboard },
      { id: "announcements", label: "Announcements", icon: Megaphone },
      { id: "messages-alerts", label: "Messages & Alerts", icon: MessageSquare },
      { id: "events-meetings", label: "Events & Meetings", icon: CalendarDays },
      { id: "hospital-analytics", label: "Analytics", icon: ChartPie },          // tabs: Performance | Patients | Financial | Workforce
      { id: "management-reports", label: "Reports", icon: FileBarChart },        // tabs: Management | Scheduled
      { id: "complaints-feedback", label: "Complaints & Feedback", icon: Star },
      { id: "support-tickets", label: "Support Tickets", icon: Headset },

      // { id: "live-operations", label: "Live Operations", icon: Activity },
      // { id: "approvals-queue", label: "Approvals Queue", icon: ClipboardCheck },
      // { id: "report-builder", label: "Report Builder", icon: FileSpreadsheet },
    ],
  },

  // ============================================================
  // 2. PEOPLE
  // ============================================================
  {
    id: "people",
    label: "Staff",
    title: "STAFF MANAGEMENT",
    theme: "teal",
    defaultTab: "staff-directory",
    items: [
      { id: "staff-directory", label: "Staff Directory", icon: UsersRound },
      // { id: "doctor-directory", label: "Doctors", icon: Stethoscope },
      { id: "department-management", label: "Departments", icon: Building2 },
      { id: "staff-salary", label: "Staff Payslip", icon: LayoutDashboard },
      { id: "staff-recruitment", label: "Recruitment", icon: UserPlus },
      { id: "attendance-leave", label: "Attendance & Leave", icon: CalendarRange },
      // { id: "shifts-roster", label: "Shifts & Roster", icon: CalendarClock },
      { id: "doctor-schedules", label: "Doctor Schedules", icon: CalendarDays },
      { id: "credentials-licenses", label: "Credentials & Licenses", icon: FileCheck2 },
      { id: "performance-evaluation", label: "Performance", icon: ChartNoAxesCombined },
      { id: "staff-training", label: "Training", icon: GraduationCap },
    ],
  },

  // ============================================================
  // 3. CLINICAL OPS
  // ============================================================
  {
    id: "clinical-ops",
    label: "Clinical Ops",
    title: "CLINICAL OPERATIONS",
    theme: "green",
    defaultTab: "patient-directory",
    items: [
      { id: "patient-directory", label: "Patients", icon: Users },              // tabs: Directory | Registration | Archived
      { id: "medical-records", label: "Medical Records", icon: FileText },
      // { id: "appointments", label: "Appointments", icon: CalendarDays },        // tabs: All | Requests | Reschedule/Cancel
      // { id: "appointment-calendar", label: "Appointment Calendar", icon: CalendarCheck },
      // { id: "patient-queue", label: "Live Queue", icon: Clock },
      { id: "admissions", label: "Admit & Discharges", icon: LogIn },      // tabs: Admissions | Transfers | Discharges
      { id: "bed-management", label: "Beds & Wards", icon: Bed },
      { id: "emergency-cases", label: "Emergency", icon: Ambulance },
      { id: "ot-scheduling", label: "Operation Theatre", icon: HeartPulse },
      { id: "laboratory", label: "Laboratory", icon: FlaskConical },            // tabs: Orders | Reports | Test Catalogue
      { id: "radiology", label: "Radiology", icon: Scan },
      { id: "pharmacy", label: "Pharmacy", icon: Pill },                        // tabs: Prescriptions | Dispensing | Reports
      { id: "blood-bank", label: "Blood Bank", icon: Droplets },
      // { id: "quality-safety", label: "Quality & Safety", icon: ShieldAlert },   // tabs: Incidents | Audits | Infection Control
    ],
  },


  // ============================================================
  // 4. FINANCE
  // ============================================================
  {
    id: "finance",
    label: "Finance",
    title: "FINANCIAL MANAGEMENT",
    theme: "orange",
    defaultTab: "billing-invoices",
    items: [
      { id: "billing-invoices", label: "Billing & Invoices", icon: Receipt },
      { id: "pending-dues", label: "Pending Dues", icon: Clock },
      { id: "refunds-waivers", label: "Refunds & Waivers", icon: RotateCcw },
      { id: "payments-transactions", label: "Payments", icon: CreditCard },      // tabs: Transactions | Methods | Reconciliation
      { id: "insurance-claims", label: "Insurance & Claims", icon: ShieldCheck },
      { id: "expenses", label: "Expenses", icon: HandCoins },                    // tabs: All | Approvals | Categories
      { id: "payroll", label: "Payroll", icon: Wallet },                         // tabs: Run | Payslips | History
      { id: "salary-structures", label: "Salary Structures", icon: Banknote },
      { id: "accounting-ledger", label: "Accounting", icon: BookOpenCheck },
      { id: "financial-statements", label: "Financial Statements", icon: FileBarChart },
    ],
  },

  // ============================================================
  // 5. RESOURCES
  // ============================================================
  {
    id: "resources",
    label: "Resources",
    title: "RESOURCE MANAGEMENT",
    theme: "cyan",
    defaultTab: "stock-management",
    items: [
      // { id: "stock-management", label: "Inventory", icon: Boxes },              // tabs: Stock | Movement | Audit | Categories
      { id: "stock-management", label: "Stock Management", icon: Boxes },
      // { id: "low-stock-alerts", label: "Low Stock & Expiry", icon: Bell },
      { id: "inventory-audit", label: "Inventory Audit", icon: ClipboardCheck },
      { id: "procurement", label: "Procurement", icon: ShoppingCart },          // tabs: Requests | Orders | GRN | Approvals
      { id: "vendor-management", label: "Vendors", icon: Truck },               // tabs: Directory | Contracts | Performance
      { id: "equipment-assets", label: "Equipment & Assets", icon: Wrench },
      { id: "maintenance-requests", label: "Maintenance Requests", icon: ClipboardList },
      { id: "facilities-rooms", label: "Facilities & Rooms", icon: Hospital },
      { id: "equipment-service-history", label: "Service History", icon: History },
      { id: "support-services", label: "Support Services", icon: Building },    // tabs: Housekeeping | Laundry | Dietary | Transport
      // { id: "waste-management", label: "Biomedical Waste", icon: Archive },
    ],
  },

  // ============================================================
  // 6. SYSTEM
  // ============================================================
  {
    id: "system",
    label: "System",
    title: "ADMINISTRATION & GOVERNANCE",
    theme: "gray",
    defaultTab: "user-management",
    items: [
      { id: "user-management", label: "Users", icon: UserRoundCog },            // tabs: All | Pending | Archived
      { id: "roles-permissions", label: "Roles & Permissions", icon: KeyRound }, // tabs: Roles | Permissions | Module Access | Approval Hierarchy
      { id: "audit-logs", label: "Audit Logs", icon: ScrollText },
      { id: "login-sessions", label: "Login & Sessions", icon: Fingerprint },
      { id: "security-policies", label: "Security & Privacy", icon: Lock },
      { id: "compliance", label: "Compliance", icon: ShieldCheck },            // tabs: Licenses | Accreditations | SOPs | Audits
      { id: "hospital-profile", label: "Hospital Profile", icon: Hospital },   // tabs: Profile | Branding | Working Hours | Calendar
      // { id: "hospital-branches", label: "Branches", icon: Building },
      { id: "services-tariffs", label: "Services & Tariffs", icon: Tags },
      { id: "master-data", label: "Master Data", icon: Database },             // tabs: Specialties | Diagnoses | Medicines | Lookups
      { id: "notification-settings", label: "Notification Templates", icon: Bell },
      { id: "integrations", label: "Integrations", icon: Globe },
      { id: "backup-recovery", label: "Backup & Recovery", icon: History },
      { id: "system-settings", label: "System Settings", icon: Settings },     // tabs: General | Feature Toggles | Health
    ],
  },
];

// export const ADMIN_NAVIGATION = [
//   // ============================================================
//   // 1. COMMAND CENTER
//   // ============================================================
//   {
//     id: "command-center",
//     label: "Command Center",
//     title: "COMMAND CENTER",
//     theme: "blue",
//     defaultTab: "admin-dashboard",
//     items: [
//       { id: "admin-dashboard", label: "Dashboard", icon: LayoutDashboard },
//       { id: "announcements", label: "Announcements", icon: Megaphone },                 // tabs: All | Drafts | Scheduled | Archived
//       { id: "messages-notifications", label: "Messages & Alerts", icon: MessageSquare }, // tabs: Inbox | Sent | Alerts
//       { id: "events-meetings", label: "Events & Meetings", icon: CalendarDays },         // tabs: Calendar | Events | Meetings
//       { id: "hospital-analytics", label: "Analytics", icon: ChartPie },          // tabs: Performance | Patients | Financial | Workforce
//       { id: "management-reports", label: "Reports", icon: FileBarChart },        // tabs: Management | Scheduled
//       { id: "complaints-feedback", label: "Complaints & Feedback", icon: Star }, // tabs: Complaints | Feedback | Resolved
//       { id: "support-tickets", label: "Support Tickets", icon: Headset },        // tabs: Open | In Progress | Closed

//       // { id: "live-operations", label: "Live Operations", icon: Activity },
//       // { id: "approvals-queue", label: "Approvals Queue", icon: ClipboardCheck },
//       // { id: "report-builder", label: "Report Builder", icon: FileSpreadsheet },
//     ],
//   },

//   // ============================================================
//   // 2. PEOPLE
//   // ============================================================
//   {
//     id: "people",
//     label: "Staff",
//     title: "STAFF MANAGEMENT",
//     theme: "teal",
//     defaultTab: "staff-directory",
//     items: [
//       { id: "staff-directory", label: "Staff Directory", icon: UsersRound },       // tabs: All Staff | Doctors | Nurses | Archived
//       // { id: "doctor-directory", label: "Doctors", icon: Stethoscope },
//       { id: "department-management", label: "Departments", icon: Building2 },      // tabs: Departments | Heads | Staff Mapping
//       { id: "staff-salary", label: "Staff Payslip", icon: LayoutDashboard },       // tabs: Current | History
//       { id: "staff-recruitment", label: "Recruitment", icon: UserPlus },           // tabs: Openings | Applicants | Interviews | Onboarding
//       { id: "attendance-leave", label: "Attendance & Leave", icon: CalendarRange }, // tabs: Attendance | Leave Requests | Holidays
//       { id: "shifts-roster", label: "Shifts & Roster", icon: CalendarClock },      // tabs: Roster | Shift Types | Swap Requests
//       { id: "doctor-schedules", label: "Doctor Schedules", icon: CalendarDays },   // tabs: Weekly Schedule | Leaves | Slots
//       { id: "credentials-licenses", label: "Credentials & Licenses", icon: FileCheck2 }, // tabs: Licenses | Certifications | Expiring
//       { id: "performance-evaluation", label: "Performance", icon: ChartNoAxesCombined }, // tabs: Reviews | KPIs | Goals
//       { id: "staff-training", label: "Training", icon: GraduationCap },            // tabs: Programs | Enrollments | Certifications
//     ],
//   },

//   // ============================================================
//   // 3. CLINICAL OPS
//   // ============================================================
//   {
//     id: "clinical-ops",
//     label: "Clinical Ops",
//     title: "CLINICAL OPERATIONS",
//     theme: "green",
//     defaultTab: "patient-directory",
//     items: [
//       { id: "patient-directory", label: "Patients", icon: Users },              // tabs: Directory | Registration | Archived
//       { id: "medical-records", label: "Medical Records", icon: FileText },      // tabs: Records | Documents | Access Log
//       // { id: "appointments", label: "Appointments", icon: CalendarDays },        // tabs: All | Requests | Reschedule/Cancel
//       // { id: "appointment-calendar", label: "Appointment Calendar", icon: CalendarCheck },
//       // { id: "patient-queue", label: "Live Queue", icon: Clock },
//       { id: "admissions", label: "Admit & Discharges", icon: LogIn },      // tabs: Admissions | Transfers | Discharges
//       { id: "bed-management", label: "Beds & Wards", icon: Bed },          // tabs: Beds | Wards | Occupancy
//       { id: "emergency-cases", label: "Emergency", icon: Ambulance },      // tabs: Active | Triage | History
//       { id: "ot-scheduling", label: "Operation Theatre", icon: HeartPulse }, // tabs: Schedule | Theatres | Surgeries
//       { id: "laboratory", label: "Laboratory", icon: FlaskConical },            // tabs: Orders | Reports | Test Catalogue
//       { id: "radiology", label: "Radiology", icon: Scan },                      // tabs: Orders | Reports | Modalities
//       { id: "pharmacy", label: "Pharmacy", icon: Pill },                        // tabs: Prescriptions | Dispensing | Reports
//       { id: "blood-bank", label: "Blood Bank", icon: Droplets },                // tabs: Inventory | Donors | Requests
//       // { id: "quality-safety", label: "Quality & Safety", icon: ShieldAlert },   // tabs: Incidents | Audits | Infection Control
//     ],
//   },


//   // ============================================================
//   // 4. FINANCE
//   // ============================================================
//   {
//     id: "finance",
//     label: "Finance",
//     title: "FINANCIAL MANAGEMENT",
//     theme: "orange",
//     defaultTab: "billing-invoices",
//     items: [
//       { id: "billing-invoices", label: "Billing & Invoices", icon: Receipt },   // tabs: Invoices | Create Bill | Drafts
//       { id: "pending-dues", label: "Pending Dues", icon: Clock },               // tabs: Outstanding | Overdue | Reminders
//       { id: "refunds-waivers", label: "Refunds & Waivers", icon: RotateCcw },   // tabs: Refunds | Waivers | Approvals
//       { id: "payments-transactions", label: "Payments", icon: CreditCard },      // tabs: Transactions | Methods | Reconciliation
//       { id: "insurance-claims", label: "Insurance & Claims", icon: ShieldCheck }, // tabs: Claims | Providers | Pre-Authorization
//       { id: "expenses", label: "Expenses", icon: HandCoins },                    // tabs: All | Approvals | Categories
//       { id: "payroll", label: "Payroll", icon: Wallet },                         // tabs: Run | Payslips | History
//       { id: "salary-structures", label: "Salary Structures", icon: Banknote },   // tabs: Structures | Components | Grades
//       { id: "accounting-ledger", label: "Accounting", icon: BookOpenCheck },     // tabs: Ledger | Journal Entries | Chart of Accounts
//       { id: "financial-statements", label: "Financial Statements", icon: FileBarChart }, // tabs: Balance Sheet | Profit & Loss | Cash Flow
//     ],
//   },

//   // ============================================================
//   // 5. RESOURCES
//   // ============================================================
//   {
//     id: "resources",
//     label: "Resources",
//     title: "RESOURCE MANAGEMENT",
//     theme: "cyan",
//     defaultTab: "stock-management",
//     items: [
//       // { id: "stock-management", label: "Inventory", icon: Boxes },              // tabs: Stock | Movement | Audit | Categories
//       { id: "stock-management", label: "Stock Management", icon: Boxes },         // tabs: Stock | Movement | Categories | Low Stock & Expiry
//       // { id: "low-stock-alerts", label: "Low Stock & Expiry", icon: Bell },
//       { id: "inventory-audit", label: "Inventory Audit", icon: ClipboardCheck },  // tabs: Audits | Discrepancies | History
//       { id: "procurement", label: "Procurement", icon: ShoppingCart },          // tabs: Requests | Orders | GRN | Approvals
//       { id: "vendor-management", label: "Vendors", icon: Truck },               // tabs: Directory | Contracts | Performance
//       { id: "equipment-assets", label: "Equipment & Assets", icon: Wrench },     // tabs: Assets | Allocation | Depreciation
//       { id: "maintenance-requests", label: "Maintenance Requests", icon: ClipboardList }, // tabs: Open | In Progress | Completed
//       { id: "facilities-rooms", label: "Facilities & Rooms", icon: Hospital },    // tabs: Rooms | Facilities | Booking
//       { id: "equipment-service-history", label: "Service History", icon: History }, // tabs: Service Logs | AMC | Calibration
//       { id: "support-services", label: "Support Services", icon: Building },    // tabs: Housekeeping | Laundry | Dietary | Transport
//       // { id: "waste-management", label: "Biomedical Waste", icon: Archive },
//     ],
//   },

//   // ============================================================
//   // 6. SYSTEM
//   // ============================================================
//   {
//     id: "system",
//     label: "System",
//     title: "ADMINISTRATION & GOVERNANCE",
//     theme: "gray",
//     defaultTab: "user-management",
//     items: [
//       { id: "user-management", label: "Users", icon: UserRoundCog },            // tabs: All | Pending | Archived
//       { id: "roles-permissions", label: "Roles & Permissions", icon: KeyRound }, // tabs: Roles | Permissions | Module Access | Approval Hierarchy
//       { id: "audit-logs", label: "Audit Logs", icon: ScrollText },              // tabs: Activity | Data Changes | Export
//       { id: "login-sessions", label: "Login & Sessions", icon: Fingerprint },   // tabs: Active Sessions | Login History | Failed Attempts
//       { id: "security-policies", label: "Security & Privacy", icon: Lock },     // tabs: Security | Privacy | Password Policy
//       { id: "compliance", label: "Compliance", icon: ShieldCheck },            // tabs: Licenses | Accreditations | SOPs | Audits
//       { id: "hospital-profile", label: "Hospital Profile", icon: Hospital },   // tabs: Profile | Branding | Working Hours | Calendar
//       // { id: "hospital-branches", label: "Branches", icon: Building },
//       { id: "services-tariffs", label: "Services & Tariffs", icon: Tags },      // tabs: Services | Tariffs | Packages
//       { id: "master-data", label: "Master Data", icon: Database },             // tabs: Specialties | Diagnoses | Medicines | Lookups
//       { id: "notification-settings", label: "Notification Templates", icon: Bell }, // tabs: Email | SMS | In-App
//       { id: "integrations", label: "Integrations", icon: Globe },               // tabs: Active | Available | API Keys
//       { id: "backup-recovery", label: "Backup & Recovery", icon: History },     // tabs: Backups | Restore | Schedule
//       { id: "system-settings", label: "System Settings", icon: Settings },     // tabs: General | Feature Toggles | Health
//     ],
//   },
// ];
