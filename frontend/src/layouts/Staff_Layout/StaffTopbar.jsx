
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import Hospital_Brand from "../../components/common/Hospital_Brand";
import ProfileMenu from "../../components/ui/ProfileMenu";

import StaffActivityCenter from "./StaffActivityCenter";
import {
  Layers,
  LayoutDashboard,
  Monitor,
  ClipboardPlus,
  ArrowLeftRight,
} from "lucide-react";

const WORKSPACE_ICONS = {
  monitor: Monitor,
  "clipboard-plus": ClipboardPlus,
  dashboard: LayoutDashboard,
};

const DEFAULT_BRAND_THEME = {
  background: "linear-gradient(180deg, #dcdcdc 0%, #b0f3ca 100%)",
  iconBackground: "rgba(255,255,255,0.16)",
  iconColor: "#ffffff",
  textColor: "#eaf6ff",
  name: "AMS",
  tagline: "HOSPITAL",
};

function getBrandStyle(theme = {}) {
  return {
    "--brand-background": theme.background || DEFAULT_BRAND_THEME.background,
    "--brand-icon-background": theme.iconBackground || DEFAULT_BRAND_THEME.iconBackground,
    "--brand-icon-color": theme.iconColor || DEFAULT_BRAND_THEME.iconColor,
    "--brand-text-color": theme.textColor || DEFAULT_BRAND_THEME.textColor,
  };
}

function BrandLayer({ theme, animated = false }) {
  const resolvedTheme = theme || DEFAULT_BRAND_THEME;

  return (
    <div
      className={`staff-logo__layer${animated ? " staff-logo__layer--reveal" : ""}`}
      style={getBrandStyle(resolvedTheme)}
      aria-hidden={animated ? "true" : undefined}
    >
      <Hospital_Brand
        name={resolvedTheme.name || DEFAULT_BRAND_THEME.name}
        tagline={resolvedTheme.tagline || DEFAULT_BRAND_THEME.tagline}
      />
    </div>
  );
}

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

  const navigate = useNavigate();
  const location = useLocation();

  // Workspace switcher configuration
  const workspaceSwitcher = config.workspaceSwitcher || {};
  const workspaces = workspaceSwitcher.workspaces || [];

  // Identify active workspace
  const activeWorkspace = workspaces.find(
    (workspace) =>
      location.pathname === workspace.path ||
      location.pathname.startsWith(`${workspace.path}/`)
  );

  const [brandTransition, setBrandTransition] = useState(
    () => location.state?.brandTransition || null
  );

  useEffect(() => {
    if (!brandTransition) return undefined;

    const timeout = window.setTimeout(() => {
      setBrandTransition(null);
      navigate(location.pathname, { replace: true, state: null });
    }, 920);

    return () => window.clearTimeout(timeout);
  }, [brandTransition, location.pathname, navigate]);

  useEffect(() => {
    const nextTransition = location.state?.brandTransition;

    if (nextTransition) {
      setBrandTransition(nextTransition);
    }
  }, [location.key, location.state]);

  const activeBrandTheme = activeWorkspace?.brandTheme || DEFAULT_BRAND_THEME;
  const transitionFrom = brandTransition?.from || DEFAULT_BRAND_THEME;
  const transitionTo = brandTransition?.to || activeBrandTheme;

  return (

    <header
      className={`staff-topbar ${workspaceSwitcher.enabled === true && workspaces.length > 0
        ? "has-workspace-switcher"
        : "no-workspace-switcher"
        }`}
    >

      {/* UNIFIED HOSPITAL BRAND + WORKSPACE SWITCHER */}

      <div
        className={`staff-brand-section ${workspaceSwitcher.enabled === true && workspaces.length > 0
          ? "staff-brand-section--has-workspace"
          : "staff-brand-section--no-workspace"
          }`}
      >

        {config.brand?.show !== false && (
          <div className="staff_logo">
            {brandTransition ? (
              <>
                <BrandLayer theme={transitionFrom} />
                <BrandLayer theme={transitionTo} animated />
              </>
            ) : (
              <BrandLayer theme={activeBrandTheme} />
            )}
          </div>
        )}

        {workspaceSwitcher.enabled === true && workspaces.length > 0 && (
          <>
            {/* <div className="staff-workspace-switcher"> */}

              {/* WORKSPACE SWITCHER ANIMATION  */}
              <div className="staff-workspace-switcher" style={getBrandStyle(activeBrandTheme)}>
              {brandTransition && (
                <>
                  <span
                    className="staff-workspace-switcher__bg"
                    style={getBrandStyle(transitionFrom)}
                    aria-hidden="true"
                  />
                  <span
                    className="staff-workspace-switcher__bg staff-workspace-switcher__bg--reveal"
                    style={getBrandStyle(transitionTo)}
                    aria-hidden="true"
                  />
                </>
              )}
              <div className="staff-workspace-switcher__heading">
                <span>
                  {activeWorkspace?.label || "WORKSPACE"}
                </span>
              </div>

              <div className="staff-workspace-switcher__list">

                {workspaces.map((workspace, index) => {
                  const isActive = activeWorkspace?.id === workspace.id;

                  const WorkspaceIcon = WORKSPACE_ICONS[workspace.icon] || LayoutDashboard;

                  return (
                    <React.Fragment key={workspace.id}>

                      <button
                        type="button"
                        className={`staff-workspace-switcher__option ${isActive ? "is-active" : ""
                          }`}
                        aria-current={isActive ? "page" : undefined}
                        aria-label={workspace.label}
                        title={workspace.label}
                        onClick={() => {
                          if (!isActive) {
                            navigate(workspace.path, {
                              state: {
                                brandTransition: {
                                  from: activeBrandTheme,
                                  to: workspace.brandTheme || DEFAULT_BRAND_THEME,
                                },
                              },
                            });
                          }
                        }}
                      >
                        <WorkspaceIcon size={15} strokeWidth={2} />

                        <span className="staff-workspace-switcher__tooltip">
                          {workspace.label}
                        </span>
                      </button>

                      {index < workspaces.length - 1 && (
                        <span className="staff-workspace-switcher__separator">
                          <ArrowLeftRight size={18} />
                        </span>
                      )}

                    </React.Fragment>
                  );
                })}

              </div>
            </div>
          </>
        )}

      </div>

      {/* HOSPITAL BRAND + WORKSPACE SWITCHER */}
      {/* <div className="staff-brand-section">

        {config.brand?.show !== false && (
          <div className="staff_logo">
            <Hospital_Brand />
          </div>
        )}

        {workspaceSwitcher.enabled === true && workspaces.length > 0 && (
          <div className="staff-workspace-switcher">

            <div className="staff-workspace-switcher__heading">
              <Layers size={13} />
              <span>WORKSPACES</span>
            </div>

            <div className="staff-workspace-switcher__list">
              {workspaces.map((workspace, index) => {
                const isActive = activeWorkspace?.id === workspace.id;

                const WorkspaceIcon =
                  WORKSPACE_ICONS[workspace.icon] || LayoutDashboard;

                return (
                  <React.Fragment key={workspace.id}>

                    <button
                      type="button"
                      className={`staff-workspace-switcher__option ${isActive ? "is-active" : ""
                        }`}
                      aria-current={isActive ? "page" : undefined}
                      aria-label={workspace.label}
                      title={workspace.label}
                      onClick={() => {
                        if (!isActive) navigate(workspace.path);
                      }}
                    >
                      <span className="staff-workspace-switcher__icon">
                        <WorkspaceIcon size={17} strokeWidth={2} />
                      </span>

                      <span className="staff-workspace-switcher__label">
                        {workspace.label}
                      </span>
                    </button>

                    {index < workspaces.length - 1 && (
                      <span className="staff-workspace-switcher__separator">
                        <ArrowLeftRight size={11} />
                      </span>
                    )}

                  </React.Fragment>
                );
              })}
            </div>
          </div>
        )}

      </div> */}

      {/* {config.brand?.show !== false && (
        <div className="staff_logo">
          <Hospital_Brand />
        </div>
      )}
      {workspaceSwitcher.enabled === true && workspaces.length > 0 && (
        <div className="staff-workspace-switcher">

          {workspaces.map((workspace) => {
            const isActive =
              activeWorkspace?.id === workspace.id;

            return (
              <button
                key={workspace.id}
                type="button"
                className={`staff-workspace-switcher__option ${isActive ? "is-active" : ""
                  }`}
                aria-current={isActive ? "page" : undefined}
                onClick={() => {
                  if (!isActive) {
                    navigate(workspace.path);
                  }
                }}
              >
                {workspace.label}
              </button>
            );
          })}

        </div>
      )} */}

      {/* STAFF NAVIGATION */}

      <div className="staff_topbar__navigation">


        <nav
          className="staff_nav-header__menu"
          aria-label="Staff navigation"
        >
          {navigation.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`staff_nav-header__item${activeNavigation === item.id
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

        {/* ACTIVITY CENTER */}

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
