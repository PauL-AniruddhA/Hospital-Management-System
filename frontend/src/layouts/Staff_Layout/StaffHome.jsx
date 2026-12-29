
import React, { useEffect, useMemo, useState } from "react";

import StaffTopbar from "../../layouts/Staff_Layout/StaffTopbar";
import StaffSidebar from "../../layouts/Staff_Layout/StaffSidebar";
import StaffWorkspace from "../../layouts/Staff_Layout/StaffWorkspace";
import StaffAside from "../../layouts/Staff_Layout/StaffAside";
import StaffModalManager from "../../layouts/Staff_Layout/StaffModalManager";

import { getStaffConfig } from "../../config/staff/staff.config";

import "../../styles/Layouts/Staff-Home.css";

// ============================================================
// THEME VARIABLES
// ============================================================

function getThemeVariables(config) {
  const colors = config.theme?.colors || {};
  const layout = config.theme?.layout || {};

  return {
    "--staff-primary": colors.primary || "#2563eb",
    "--staff-background": colors.background || "#f4f7fb",
    "--staff-surface": colors.surface || "#ffffff",
    "--staff-sidebar-background": colors.sidebar || "transparent",
    "--staff-topbar-background": colors.topbar || "transparent",
    "--staff-aside-background": colors.aside || "transparent",
    "--staff-text": colors.text || "#1e293b",
    "--staff-muted": colors.muted || "#64748b",
    "--staff-border": colors.border || "#e2e8f0",
    "--staff-button-background": colors.button || colors.primary || "#2563eb",
    "--staff-sidebar-width": layout.sidebarWidth || "208px",
    "--staff-aside-width": layout.asideWidth || "20%",
    "--staff-topbar-height": layout.topbarHeight || "80px",
  };
}

// ============================================================
// NAVIGATION HELPERS
// ============================================================

// Resolves a section's destination to an actual workspace page.
//
// Supports:
// 1. Direct navigation items.
// 2. Parent items with children.
// 3. Child page IDs.
// 4. Existing flat navigation configurations.

// function resolveNavigationTab(section, requestedTab, sections = {}) {
//   const items = section?.items || [];
//   if (requestedTab) {
//     const parent = items.find(
//       (item) => item.id === requestedTab
//     );

//     if (parent) {
//       return (
//         parent.defaultTab ||
//         parent.children?.[0]?.id ||
//         parent.id
//       );
//     }
//     const child = items
//       .flatMap((item) => item.children || [])
//       .find((item) => item.id === requestedTab);

//     if (child) {
//       return child.id;
//     }

//     if (sections[requestedTab]) {
//       return requestedTab;
//     }
//   }

//   if (section?.defaultTab) {
//     const parent = items.find(
//       (item) => item.id === section.defaultTab
//     );

//     if (parent) {
//       return (
//         parent.defaultTab ||
//         parent.children?.[0]?.id ||
//         parent.id
//       );
//     }

//     const child = items
//       .flatMap((item) => item.children || [])
//       .find((item) => item.id === section.defaultTab);

//     if (child) {
//       return child.id;
//     }

//     if (sections[section.defaultTab]) {
//       return section.defaultTab;
//     }
//   }

//   const firstItem = items[0];

//   if (firstItem) {
//     return (
//       firstItem.defaultTab ||
//       firstItem.children?.[0]?.id ||
//       firstItem.id
//     );
//   }
//   return Object.keys(sections)[0] || null;
// }


// function resolveNavigationTab(section, requestedTab, sections = {}) {
//   const items = section?.items || [];

//   if (requestedTab) {
//     const item = items.find((item) => item.id === requestedTab);

//     if (item) return item.id;

//     if (sections[requestedTab]) return requestedTab;
//   }

//   if (section?.defaultTab) {
//     const defaultItem = items.find(
//       (item) => item.id === section.defaultTab
//     );

//     if (defaultItem) return defaultItem.id;

//     if (sections[section.defaultTab]) {
//       return section.defaultTab;
//     }
//   }

//   if (items.length > 0) {
//     return items[0].id;
//   }

//   return Object.keys(sections)[0] || null;
// }


// ============================================================
// STAFF HOME
// ============================================================


function resolveNavigationTab(section, requestedTab, sections = {}) {
  const items = Array.isArray(section?.items)
    ? section.items
    : [];

  // Direct navigation: no sidebar items
  if (items.length === 0) {
    const directTab = requestedTab || section?.defaultTab;

    if (directTab && sections[directTab]) {
      return directTab;
    }

    return directTab || Object.keys(sections)[0] || null;
  }

  // Sidebar navigation
  if (requestedTab) {
    const matchingItem = items.find(
      (item) => item.id === requestedTab
    );

    if (matchingItem) {
      return matchingItem.defaultTab || matchingItem.id;
    }

    if (sections[requestedTab]) {
      return requestedTab;
    }
  }

  if (section?.defaultTab) {
    const matchingItem = items.find(
      (item) => item.id === section.defaultTab
    );

    if (matchingItem) {
      return matchingItem.defaultTab || matchingItem.id;
    }

    if (sections[section.defaultTab]) {
      return section.defaultTab;
    }
  }

  return items[0]?.defaultTab || items[0]?.id ||
    Object.keys(sections)[0] || null;
}

export default function StaffHome({ entity, user, onQuickAction, onViewAllMessages, onViewAllNotifications }) {

  const config = useMemo(() => getStaffConfig(entity), [entity]);
  const navigation = config.navigation || [];
  const sections = config.sections || {};
  const firstNavigation = navigation[0] || null;
  const firstTab = resolveNavigationTab(firstNavigation, firstNavigation?.defaultTab, sections);

  const [activeNavigation, setActiveNavigation] = useState(
    firstNavigation?.id || null
  );

  const activeNavigationItem = navigation.find(
    (item) => item.id === activeNavigation
  );

  const hasSidebarItems =
    Array.isArray(activeNavigationItem?.items) &&
    activeNavigationItem.items.length > 0;

  const [activeTab, setActiveTab] = useState(firstTab);
  const [activeModal, setActiveModal] = useState(null);

  useEffect(() => {
    const first = navigation[0] || null;

    setActiveNavigation(first?.id || null);

    setActiveTab(
      resolveNavigationTab(
        first,
        first?.defaultTab,
        sections
      )
    );

    setActiveModal(null);
  }, [config]);


  const handleNavigationChange = (navigationId, defaultTab) => {
    const selectedSection = navigation.find(
      (item) => item.id === navigationId
    );

    if (!selectedSection) return;

    setActiveNavigation(navigationId);

    setActiveTab(
      resolveNavigationTab(
        selectedSection,
        defaultTab,
        sections
      )
    );
  };


  const handleTabChange = (tabId) => {
    if (!tabId) return;

    setActiveTab(tabId);
  };

  const profile = {
    ...config.profile,
    ...(user || {}),

    name:
      user?.name ||
      user?.fullName ||
      config.profile?.name,

    role:
      user?.designation ||
      user?.roleLabel ||
      config.profile?.role,

    avatar:
      user?.avatar ||
      user?.profileImage ||
      config.profile?.avatar,
  };

  const layout = config.layout || {};
  const ActiveAside = config.asides?.[activeTab] || null;

  return (
    <div
      className={[
        "staff-home",
        hasSidebarItems ? "staff-home--sidebar" : "",
        layout.showAside ? "staff-home--aside" : "",
        `staff-home--${config.entity || "staff"}`,
      ]
        .filter(Boolean)
        .join(" ")}

      data-entity={config.entity || "staff"}

      style={getThemeVariables(config)}
    >

      {layout.showTopbar !== false && (
        <StaffTopbar
          config={config}
          navigation={navigation}
          activeNavigation={activeNavigation}
          onNavigationChange={handleNavigationChange}
          onModalNavigate={setActiveModal}
          profile={profile}
          onViewAllMessages={onViewAllMessages}
          onViewAllNotifications={onViewAllNotifications}
          workspaceSwitcher={config.workspaceSwitcher}
        />
      )}

      {layout.showSidebar !== false && hasSidebarItems && (
        <StaffSidebar
          config={config}
          navigation={navigation}
          activeNavigation={activeNavigation}
          activeTab={activeTab}
          onTabChange={handleTabChange}
        />
      )}

      <StaffWorkspace
        sections={sections}
        activeTab={activeTab}
        entity={config.entity}
      />

      {layout.showAside && (
        <StaffAside
          config={config}
          quickActions={config.quickActions || []}
          ActiveAside={ActiveAside}
          onQuickAction={onQuickAction}
        />
      )}

      <StaffModalManager
        registry={config.modals || {}}
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
      />

    </div>
  );
}
