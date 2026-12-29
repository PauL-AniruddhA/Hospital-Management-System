import { lazy } from "react";

export const RECEPTIONIST_SECTION_MAP = {
    "dashboard": lazy(() => import("../../pages/receptionist/ReceptionistDashboard")),
    "workspace": lazy(() => import("../../pages/receptionist/PatientList")),
    "doctor-hub": lazy(() => import("../../pages/receptionist/ReceptionistDashboard")),
    "faculty": lazy(() => import("../../pages/receptionist/ReceptionistDashboard")),
    "salary": lazy(() => import("../../components/personal/Salary")),
};
export const RECEPTIONIST_ASIDE_MAP = {
  "dashboard": lazy(() =>
    import("../../pages/receptionist/ReceptionistDashboard").then((module) => ({
      default: module.ReceptionistDashboardAside,
    }))
  ),
  "workspace": lazy(() =>
    import("../../pages/receptionist/PatientList").then((module) => ({
      default: module.WorkspaceAside,
    }))
  ),
  "dashboard": lazy(() =>
    import("../../pages/receptionist/ReceptionistDashboard").then((module) => ({
      default: module.ReceptionistDashboardAside,
    }))
  ),
  "dashboard": lazy(() =>
    import("../../pages/receptionist/ReceptionistDashboard").then((module) => ({
      default: module.ReceptionistDashboardAside,
    }))
  ),
  "salary": lazy(() =>
    import("../../components/personal/Salary").then((module) => ({
      default: module.SalaryAside,
    }))
  ),
};