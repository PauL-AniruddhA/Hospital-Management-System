import { lazy } from "react";

export const PATIENT_REGISTRATION_SECTION_MAP = {
  "registration-workspace": lazy(() => import("../../../pages/receptionist/registrationPages/RegistrationWorkspace")),
  "new-registration": lazy(() => import("../../../pages/receptionist/registrationPages/NewRegistration")),
  "existing-patients": lazy(() => import("../../../pages/receptionist/registrationPages/ExistingPatients")),
  "visit-management": lazy(() => import("../../../pages/receptionist/registrationPages/VisitManagement")),
  "registration-history": lazy(() => import("../../../pages/receptionist/registrationPages/RegistrationHistory")),
};

export const PATIENT_REGISTRATION_ASIDE_MAP = {};
