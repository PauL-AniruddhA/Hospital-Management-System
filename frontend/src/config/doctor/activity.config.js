import { CalendarClock, FileText, MessageCircle, ClipboardCheck } from "lucide-react";

export const MESSAGES = [
  { id: 1, name: "Dr. Priya Mehta", message: "Can you review the patient report?", time: "10 min", unread: true },
  { id: 2, name: "Dr. Arjun Rao", message: "The case discussion is scheduled for 4 PM.", time: "32 min", unread: true },
  { id: 3, name: "Nursing Desk", message: "Patient PT1024 has arrived.", time: "1 hr", unread: false },
  { id: 4, name: "Dr. Neha Shah", message: "Thanks for the update.", time: "2 hr", unread: false },
];

export const NOTIFICATIONS = [
  { id: 1, type: "appointment", icon: CalendarClock, title: "Appointment starting soon", message: "Rahul Sharma · 10:30 AM", time: "5 min", unread: true },
  { id: 2, type: "report", icon: FileText, title: "Lab report available", message: "Patient PT1187", time: "18 min", unread: true },
  { id: 3, type: "message", icon: MessageCircle, title: "New message received", message: "Dr. Priya Mehta", time: "42 min", unread: false },
  { id: 4, type: "task", icon: ClipboardCheck, title: "Task due today", message: "Complete patient review", time: "1 hr", unread: false },
];
