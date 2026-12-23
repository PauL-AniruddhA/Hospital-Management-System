import {
  FileText, NotebookPen, FileCheck2, Bell, FlaskConical, CheckSquare,
} from "lucide-react";

export const ASIDE_QUICK_ACTIONS = [
  { id: "new-patient", icon: FileText, label: "New Patient", cls: "aside-qa-item--blue" },
  { id: "write-note", icon: NotebookPen, label: "Write Note", cls: "aside-qa-item--orange" },
  { id: "add-prescription", icon: FileCheck2, label: "Add Prescription", cls: "aside-qa-item--green" },
  { id: "reminders", icon: Bell, label: "Reminders", cls: "aside-qa-item--green" },
  { id: "order-lab", icon: FlaskConical, label: "Order Lab Test", cls: "aside-qa-item--purple" },
  { id: "create-task", icon: CheckSquare, label: "Create Task", cls: "aside-qa-item--red" },
];
