import { lazy } from "react";

export const DOC_SECTION_MAP = {
  dashboard: lazy(() => import("../../pages/doctor/DocDashboard")),
  schedule: lazy(() => import("../../pages/doctor/DocSchedule")),
  "patient-records": lazy(() => import("../../components/common/PatientRecords")),
  "patient-queue": lazy(() => import("../../pages/doctor/DocQueue")),
  workspace: lazy(() => import("../../pages/doctor/DocWorkspace")),
  prescriptions: lazy(() => import("../../pages/doctor/Prescriptions")),
  referrals: lazy(() => import("../../pages/doctor/DocReferral")),
  "doctor-hub": lazy(() => import("../../components/common/DoctorsHub")),
  MDT: lazy(() => import("../../components/common/MDT_Meetings")),
  faculty: lazy(() => import("../../components/common/Hospital_Faculty")),
  "med-library": lazy(() => import("../../components/common/Medical_Library")),
  notices: lazy(() => import("../../components/common/Hospital_Notice")),
  performance: lazy(() => import("../../pages/doctor/DocPerformance")),
  salary: lazy(() => import("../../components/personal/Salary")),
  credentials: lazy(() => import("../../components/personal/Credentials")),
  appraisals: lazy(() => import("../../components/common/Appraisals")),
};

// New dynamic aside registry
export const DOC_ASIDE_MAP = {
  dashboard: lazy(() =>
    import("../../pages/doctor/DocDashboard").then((module) => ({
      default: module.DashboardAside,
    }))
  ),
  schedule: lazy(() => 
    import("../../pages/doctor/DocSchedule").then((module) => ({
      default: module.DocScheduleAside,
    }))
  ),
  "patient-records": lazy(() => 
    import("../../components/common/PatientRecords").then((module) => ({
      default: module.PatientRecordsAside,
    }))
  ),
  "patient-queue": lazy(() =>
    import("../../pages/doctor/DocQueue").then((module) => ({
      default: module.DocQueueAside,
    }))
  ),
  workspace: lazy(() => 
    import("../../pages/doctor/DocWorkspace").then((module) => ({
      default: module.DocWorkspaceAside,
    }))
  ),
  prescriptions: lazy(() => 
    import("../../pages/doctor/Prescriptions").then((module) => ({
      default: module.PrescriptionsAside,
    }))
  ),
  referrals: lazy(() =>
    import("../../pages/doctor/DocReferral").then((module) => ({
      default: module.DocReferralAside,
    }))
  ),
  "doctor-hub": lazy(() => 
    import("../../components/common/DoctorsHub").then((module) => ({
      default: module.DoctorsHubAside,
    }))
  ),
  MDT: lazy(() => 
    import("../../components/common/MDT_Meetings").then((module) => ({
      default: module.MDT_MeetingsAside,
    }))
  ),
  faculty: lazy(() => 
    import("../../components/common/Hospital_Faculty").then((module) => ({
      default: module.Hospital_FacultyAside,
    }))
  ),
  "med-library": lazy(() => 
    import("../../components/common/Medical_Library").then((module) => ({
      default: module.Medical_LibraryAside,
    }))
  ),
  notices: lazy(() => 
    import("../../components/common/Hospital_Notice").then((module) => ({
      default: module.Hospital_NoticeAside,
    }))
  ),
  performance: lazy(() => 
    import("../../pages/doctor/DocPerformance").then((module) => ({
      default: module.DocPerformanceAside,
    }))
  ),
  salary: lazy(() => 
    import("../../components/personal/Salary").then((module) => ({
      default: module.SalaryAside,
    }))
  ),
  credentials: lazy(() => 
    import("../../components/personal/Credentials").then((module) => ({
      default: module.CredentialsAside,
    }))
  ),
  appraisals: lazy(() => 
    import("../../components/common/Appraisals").then((module) => ({
      default: module.AppraisalsAside,
    }))
  ),

};
