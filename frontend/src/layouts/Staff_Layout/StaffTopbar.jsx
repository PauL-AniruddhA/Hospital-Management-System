
import React from "react";

import Hospital_Brand from "../../components/common/Hospital_Brand";
import ProfileMenu from "../../components/ui/ProfileMenu";

import StaffActivityCenter from "./StaffActivityCenter";

export default function StaffTopbar({
  config = {},
  navigation = [],
  activeNavigation,
  onNavigationChange,
  onModalNavigate,
  profile = {},

  onViewAllMessages,
  onViewAllNotifications,
}) {
  const activity = config.activity || {};

  return (
    <header className="staff-topbar">

      {/* BRAND */}

      {config.brand?.show !== false && (
        <div className="staff_logo">
          <Hospital_Brand />
        </div>
      )}

      <div className="staff_topbar__navigation">

        {/* NAVIGATION */}

        <nav
          className="staff_nav-header__menu"
          aria-label="Staff navigation"
        >
          {navigation.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`staff_nav-header__item${
                activeNavigation === item.id
                  ? " staff_nav-header__item--active"
                  : ""
              }`}
              onClick={() => {
                onNavigationChange?.(
                  item.id,
                  item.defaultTab
                );
              }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* OPTIONAL ACTIVITY CENTER */}

        {activity.enabled === true && (
          <StaffActivityCenter
            actions={activity.actions || []}
            messages={activity.messages || []}
            notifications={activity.notifications || []}
            onViewAllMessages={onViewAllMessages}
            onViewAllNotifications={onViewAllNotifications}
          />
        )}

      </div>

      {/* PROFILE */}

      <div className="staff_topbar__actions">
        <ProfileMenu
          variant={
            profile.variant ||
            config.profile?.variant ||
            "staff"
          }
          avatar={profile.avatar}
          name={profile.name || "Staff Member"}
          role={profile.role || "Staff"}
          onNavigate={onModalNavigate}
        />
      </div>

    </header>
  );
}
