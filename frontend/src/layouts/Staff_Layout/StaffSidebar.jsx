import React, { useState } from "react";
import { Headset } from "lucide-react";

import Staff_HelpSupportModal from "../../components/modals/Staff_HelpSupportModal";

export default function StaffSidebar({
  config = {},
  navigation = [],
  activeNavigation,
  activeTab,
  onTabChange,
}) {
  const [helpOpen, setHelpOpen] = useState(false);

  // ----------------------------------------------------------
  // CONFIGURATION
  // ----------------------------------------------------------

  const current = navigation.find(
    (item) => item.id === activeNavigation
  );

  const sidebarItems = Array.isArray(current?.items)
    ? current.items
    : [];

  const sidebarConfig = config.sidebar || {};
  const layout = config.layout || {};

  // ----------------------------------------------------------
  // NAVIGATION
  // ----------------------------------------------------------

  const handleItemClick = (item) => {
    if (!item?.id) return;

    onTabChange?.(item.defaultTab || item.id);
  };

  // ----------------------------------------------------------
  // RENDER
  // ----------------------------------------------------------

  return (
    <aside className="staff-sidebar">
      <section className="staff_sidebar-body">

        {/* NAVIGATION */}

        <div className="staff_sidebar__nav-items">
          <nav
            className="staff-sidebar_workspace"
            aria-label="Workspace sections"
          >
            {sidebarItems.length > 0 && (
              <div
                className={`staff_sidebar-section staff_sidebar-section--${
                  current.theme || "blue"
                }`}
              >
                {/* SECTION HEADER */}

                <div className="staff_sidebar-section__header">
                  <div className="staff_sidebar-section__line" />
                  <div className="staff_sidebar-section__dot" />

                  <span>{current.title}</span>

                  <div className="staff_sidebar-section__line" />
                </div>

                {/* NAVIGATION ITEMS */}

                <div className="staff_sidebar-section__body">
                  {sidebarItems.map((item) => {
                    const Icon = item.icon;

                    const destination =
                      item.defaultTab || item.id;

                    const isActive = activeTab === destination;

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleItemClick(item)}
                        className={`staff_sidebar-item${
                          isActive
                            ? " staff_sidebar-item--active"
                            : ""
                        }`}
                        aria-current={
                          isActive ? "page" : undefined
                        }
                      >
                        {Icon && (
                          <span className="staff_sidebar-item__icon">
                            <Icon size={18} strokeWidth={2} />
                          </span>
                        )}

                        <span className="staff_sidebar-item__label">
                          {item.label}
                        </span>

                        {item.count != null && (
                          <span className="staff_sidebar-item__badge">
                            {item.count}
                          </span>
                        )}

                        {item.tag && (
                          <span className="staff_sidebar-item__tag">
                            {item.tag}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </nav>
        </div>

        {/* BOTTOM AREA */}

        <div className="staff_sidebar__bottom">

          {/* HELP SUPPORT */}

          {layout.showHelp !== false && (
            <>
              <button
                type="button"
                className="staff_sidebar__help"
                onClick={() => setHelpOpen(true)}
              >
                <span className="staff_sidebar__help-icon">
                  <Headset size={18} strokeWidth={2} />
                </span>

                <span className="staff_sidebar__help-text">
                  <span className="staff_sidebar__help-title">
                    {sidebarConfig.helpTitle || "Need Help?"}
                  </span>

                  <span className="staff_sidebar__help-subtitle">
                    {sidebarConfig.helpSubtitle || "Contact IT Support"}
                  </span>
                </span>
              </button>

              <Staff_HelpSupportModal
                open={helpOpen}
                onClose={() => setHelpOpen(false)}
              />
            </>
          )}

          {/* FOOTER */}

          {layout.showFooter !== false && (
            <div className="staff_sidebar__footer">
              {(sidebarConfig.footerLines || []).map(
                (line, index) => (
                  <p key={index}>{line}</p>
                )
              )}
            </div>
          )}

        </div>
      </section>
    </aside>
  );
}
