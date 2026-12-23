// import {
//   CalendarClock,
//   UserPlus,
//   CreditCard,
//   PackageAlert,
//   ShieldAlert,
//   MessageCircle,
// } from "lucide-react";

// // Temporary UI seed data. Replace with API data when backend integration begins.
// export const ADMIN_MESSAGES = [
//   {
//     id: 1,
//     name: "Dr. Priya Mehta",
//     message: "The cardiology department schedule needs approval.",
//     time: "8 min",
//     unread: true,
//   },
//   {
//     id: 2,
//     name: "Reception Desk",
//     message: "New patient registrations are ready for review.",
//     time: "24 min",
//     unread: true,
//   },
//   {
//     id: 3,
//     name: "Accounts Department",
//     message: "Monthly billing summary has been generated.",
//     time: "1 hr",
//     unread: false,
//   },
//   {
//     id: 4,
//     name: "IT Support",
//     message: "The access-control update is complete.",
//     time: "3 hr",
//     unread: false,
//   },
// ];

// export const ADMIN_NOTIFICATIONS = [
//   {
//     id: 1,
//     type: "appointment",
//     icon: CalendarClock,
//     title: "Appointment capacity alert",
//     message: "OPD schedule is nearing capacity",
//     time: "6 min",
//     unread: true,
//   },
//   {
//     id: 2,
//     type: "registration",
//     icon: UserPlus,
//     title: "New staff registration",
//     message: "A staff account is awaiting approval",
//     time: "20 min",
//     unread: true,
//   },
//   {
//     id: 3,
//     type: "finance",
//     icon: CreditCard,
//     title: "Pending payments",
//     message: "There are bills awaiting reconciliation",
//     time: "45 min",
//     unread: false,
//   },
//   {
//     id: 4,
//     type: "inventory",
//     icon: PackageAlert,
//     title: "Inventory threshold reached",
//     message: "Review low-stock items",
//     time: "1 hr",
//     unread: false,
//   },
//   {
//     id: 5,
//     type: "security",
//     icon: ShieldAlert,
//     title: "Security review",
//     message: "Review recent privileged account activity",
//     time: "2 hr",
//     unread: false,
//   },
//   {
//     id: 6,
//     type: "message",
//     icon: MessageCircle,
//     title: "New department message",
//     message: "A department head sent an update",
//     time: "3 hr",
//     unread: false,
//   },
// ];


import { CalendarClock, FileText, MessageCircle, ClipboardCheck } from "lucide-react";

export const ADMIN_MESSAGES = [
  { id: 1, name: "Dr. Sonia Mehta", message: "Can you review the patient report?", time: "10 min", unread: true },
  { id: 2, name: "Dr. Arjun Rao", message: "The case discussion is scheduled for 4 PM.", time: "32 min", unread: true },
  { id: 3, name: "Nursing Desk", message: "Patient PT1024 has arrived.", time: "1 hr", unread: false },
  { id: 4, name: "Dr. Neha Shah", message: "Thanks for the update.", time: "2 hr", unread: false },
];

export const ADMIN_NOTIFICATIONS = [
  { id: 1, type: "appointment", icon: CalendarClock, title: "Appointment starting soon", message: "Rahul Sharma · 10:30 AM", time: "5 min", unread: true },
  { id: 2, type: "report", icon: FileText, title: "Lab report available", message: "Patient PT1187", time: "18 min", unread: true },
  { id: 3, type: "message", icon: MessageCircle, title: "New message received", message: "Dr. Priya Mehta", time: "42 min", unread: false },
  { id: 4, type: "task", icon: ClipboardCheck, title: "Task due today", message: "Complete patient review", time: "1 hr", unread: false },
];
