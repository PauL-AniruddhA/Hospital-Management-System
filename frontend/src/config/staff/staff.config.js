
import { STAFF_DEFAULT_CONFIG } from "./staffDefaults.config";

import { DOCTOR_CONFIG } from "../doctor/doc_index";
import { ADMIN_CONFIG } from "../admin/admin_index";
import { RECEPTIONIST_CONFIG } from "../receptionist/receptionist_index";
import { PATIENT_REGISTRATION_CONFIG } from "../receptionist/Registration/pat_registration_index";


// Add this import when the configuration is available.
// import { LAB_TECHNICIAN_CONFIG } from "../lab-technician/lab_index";

const ENTITY_CONFIGS = {
  doctor: DOCTOR_CONFIG,
  admin: ADMIN_CONFIG,
  receptionist: RECEPTIONIST_CONFIG,
  patient_registration :PATIENT_REGISTRATION_CONFIG


  // labTechnician: LAB_TECHNICIAN_CONFIG,
};

const mergeConfig = (base, override = {}) => ({
  ...base,
  ...override,

  navigation:
    override.navigation ?? base.navigation,

  sections: {
    ...base.sections,
    ...override.sections,
  },

  quickActions:
    override.quickActions ?? base.quickActions,

  modals: {
    ...base.modals,
    ...override.modals,
  },

  theme: {
    ...base.theme,
    ...override.theme,

    colors: {
      ...base.theme?.colors,
      ...override.theme?.colors,
    },

    layout: {
      ...base.theme?.layout,
      ...override.theme?.layout,
    },
  },

  layout: {
    ...base.layout,
    ...override.layout,
  },

  activity: {
    ...base.activity,
    ...override.activity,
  },

  profile: {
    ...base.profile,
    ...override.profile,
  },

  brand: {
    ...base.brand,
    ...override.brand,
  },

  sidebar: {
    ...base.sidebar,
    ...override.sidebar,
  },
});

export function getStaffConfig(entity) {
  const key = String(entity || "").trim().toLowerCase();

  const selected = ENTITY_CONFIGS[key] || {};

  return mergeConfig(STAFF_DEFAULT_CONFIG, selected);
}
