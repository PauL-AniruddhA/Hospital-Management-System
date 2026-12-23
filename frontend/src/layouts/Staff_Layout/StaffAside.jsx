import React, { Suspense } from "react";
import CalendarCard from "../../components/ui/CalendarCard";

export default function StaffAside({
  config = {},
  quickActions = [],
  ActiveAside,
  onQuickAction,
  calendar: CalendarComponent,
}) {
  const layout = config.layout || {};
  const showQuickActions = layout.showQuickActions !== false && quickActions.length > 0;
  const showCalendar = layout.showCalendar !== false;
  const Widgets = config.aside?.widgets || [];

  return (
    <section className="staff-aside">
      <aside className="staff_aside-rail">
        <div className="staff_aside-top-area">
          {ActiveAside ? (
            <Suspense fallback={null}>
              <ActiveAside />
            </Suspense>
          ) : (
            showQuickActions && (
              <div className="panel--quick-actions">
                <div className="aside-qa-grid">
                  {quickActions.map((action) => {
                    const Icon = action.icon;

                    return (
                      <button
                        type="button"
                        className={`aside-qa-item ${action.cls || ""}`}
                        key={action.id || action.label}
                        onClick={() => onQuickAction?.(action.id)}
                      >
                        {Icon && (
                          <span className="aside-qa-icon">
                            <Icon size={16} strokeWidth={2} />
                          </span>
                        )}

                        <span className="aside-qa-label">
                          {action.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )
          )}

        </div>

        {showCalendar && (
          <div className="staff_aside-bottom-area">
            {CalendarComponent ? <CalendarComponent /> : <CalendarCard />}
          </div>
        )}

        {Widgets.map((Widget, index) => {
          const Component = Widget.component;
          return Component ? <Component key={Widget.id || index} /> : null;
        })}
      </aside>
    </section>
  );
}


