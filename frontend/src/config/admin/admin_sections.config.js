import { lazy } from "react";

export const ADMIN_SECTION_MAP = {

  // ========== COMMAND CENTER ==========
  "admin-dashboard": lazy(() => import("../../pages/admin/Command_Center/AdminDashboard")),
  "announcements": lazy(() => import("../../pages/admin/Command_Center/AdminAnnouncements")),
  "messages-alerts": lazy(() => import("../../pages/admin/Command_Center/AdminMessagesAlerts")),
  "events-meetings": lazy(() => import("../../pages/admin/Command_Center/AdminEvents")),
  "hospital-analytics": lazy(() => import("../../pages/admin/Command_Center/AdminAnalytics")),
  "management-reports": lazy(() => import("../../pages/admin/Command_Center/AdminReports")),
  "complaints-feedback": lazy(() => import("../../pages/admin/Command_Center/AdminComplaintFeedback")),
  "support-tickets": lazy(() => import("../../pages/admin/Command_Center/AdminSupportTickets")),

  // ========== STAFF ==========
  "staff-directory": lazy(() => import("../../pages/admin/Staff/AdminStaffDirectory")),
  "department-management": lazy(() => import("../../pages/admin/Staff/AdminDepartments")),
  "staff-salary": lazy(() => import("../../pages/admin/Staff/AdminStaffPayslip")),
  "staff-recruitment": lazy(() => import("../../pages/admin/Staff/AdminStaffRecruitment")),
  "attendance-leave": lazy(() => import("../../pages/admin/Staff/AdminAttendanceLeave")),
  "credentials-licenses": lazy(() => import("../../pages/admin/Staff/AdminCredentialsLicenses")),
  "performance-evaluation": lazy(() => import("../../pages/admin/Staff/AdminPerformance")),
  "staff-training": lazy(() => import("../../pages/admin/Staff/AdminStaffTraining")),

  //   "shifts-roster": lazy(() => import("../../pages/admin/Staff/AdminShiftsRoster")),
  //   "doctor-schedules": lazy(() => import("../../pages/admin/Staff/AdminDoctorSchedules")),


  // ========== CLINICAL OPS ==========

  "patient-directory": lazy(() => import("../../pages/admin/Clinical_Ops/AdminPatients")),
  "admissions": lazy(() => import("../../pages/admin/Clinical_Ops/AdminAdmissionsDischarges")),
  "medical-records": lazy(() => import("../../pages/admin/Clinical_Ops/AdminMedicalRecords")),
  //   // "appointments": lazy(() => import("../../pages/admin/Clinical_Ops/AdminAppointments")),
  //   // "appointment-calendar": lazy(() => import("../../pages/admin/Clinical_Ops/AdminAppointmentCalendar")),
  //   // "patient-queue": lazy(() => import("../../pages/admin/Clinical_Ops/AdminLiveQueue")),
  //   "bed-management": lazy(() => import("../../pages/admin/Clinical_Ops/AdminBedsWards")),

    "emergency-cases": lazy(() => import("../../pages/admin/Clinical_Ops/AdminEmergency")),
  //   "ot-scheduling": lazy(() => import("../../pages/admin/Clinical_Ops/AdminOperationTheatre")),
  //   "laboratory": lazy(() => import("../../pages/admin/Clinical_Ops/AdminLaboratory")),
  //   "radiology": lazy(() => import("../../pages/admin/Clinical_Ops/AdminRadiology")),
  //   "pharmacy": lazy(() => import("../../pages/admin/Clinical_Ops/AdminPharmacy")),
  //   "blood-bank": lazy(() => import("../../pages/admin/Clinical_Ops/AdminBloodBank")),
  //   // "quality-safety": lazy(() => import("../../pages/admin/Clinical_Ops/AdminQualitySafety")),


  //   // ========== FINANCE ==========
  "billing-invoices": lazy(() => import("../../pages/admin/Finance/AdminBillingInvoices")),
  "pending-dues": lazy(() => import("../../pages/admin/Finance/AdminPendingDues")),
  "insurance-claims": lazy(() => import("../../pages/admin/Finance/AdminInsuranceClaims")),
  "expenses": lazy(() => import("../../pages/admin/Finance/AdminExpenses")),
  "payroll": lazy(() => import("../../pages/admin/Finance/AdminPayroll")),
  "financial-statements": lazy(() => import("../../pages/admin/Finance/AdminFinancialStatements")),

  //   "refunds-waivers": lazy(() => import("../../pages/admin/Finance/AdminRefundsWaivers")),
    "payments-transactions": lazy(() => import("../../pages/admin/Finance/AdminPayments")),
  //   "salary-structures": lazy(() => import("../../pages/admin/Finance/AdminSalaryStructures")),
  // "accounting-ledger": lazy(() => import("../../pages/admin/Finance/AdminAccounting")),


  //   // ========== RESOURCES ==========
  "stock-management": lazy(() => import("../../pages/admin/Resources/AdminStockManagement")),
  "vendor-management": lazy(() => import("../../pages/admin/Resources/AdminVendors")),
  "equipment-assets": lazy(() => import("../../pages/admin/Resources/AdminEquipmentAssets")),
  "maintenance-requests": lazy(() => import("../../pages/admin/Resources/AdminMaintenanceRequests")),
  "equipment-service-history": lazy(() => import("../../pages/admin/Resources/AdminServiceHistory")),

  //   // "low-stock-alerts": lazy(() => import("../../pages/admin/Resources/AdminLowStockExpiry")),
  //   "inventory-audit": lazy(() => import("../../pages/admin/Resources/AdminInventoryAudit")),
  //   "procurement": lazy(() => import("../../pages/admin/Resources/AdminProcurement")),
  //   "facilities-rooms": lazy(() => import("../../pages/admin/Resources/AdminFacilitiesRooms")),
  //   "support-services": lazy(() => import("../../pages/admin/Resources/AdminSupportServices")),
  //   // "waste-management": lazy(() => import("../../pages/admin/Resources/AdminBiomedicalWaste")),

  
  //   // ========== SYSTEM ==========
  "user-management": lazy(() => import("../../pages/admin/System/AdminUsers")),
  "roles-permissions": lazy(() => import("../../pages/admin/System/AdminRolesPermissions")),
  "audit-logs": lazy(() => import("../../pages/admin/System/AdminAuditLogs")),
  "login-sessions": lazy(() => import("../../pages/admin/System/AdminLoginSessions")),
  "security-policies": lazy(() => import("../../pages/admin/System/AdminSecurityPrivacy")),
  "compliance": lazy(() => import("../../pages/admin/System/AdminCompliance")),
  "hospital-profile": lazy(() => import("../../pages/admin/System/AdminHospitalPublicProfile")),
  //   // "hospital-branches": lazy(() => import("../../pages/admin/System/AdminBranches")),
  //   "services-tariffs": lazy(() => import("../../pages/admin/System/AdminServicesTariffs")),
  //   "master-data": lazy(() => import("../../pages/admin/System/AdminMasterData")),
  //   "notification-settings": lazy(() => import("../../pages/admin/System/AdminNotificationTemplates")),
  //   "integrations": lazy(() => import("../../pages/admin/System/AdminIntegrations")),
  "backup-recovery": lazy(() => import("../../pages/admin/System/AdminBackupRecovery")),
  "system-settings": lazy(() => import("../../pages/admin/System/AdminSystemSettings")),
  // };

};

// Dynamic page-specific Aside registry.
// Each referenced page should export the corresponding named Aside component.
// Until a page/Aside is implemented, remove its entry or point it to a shared fallback.

