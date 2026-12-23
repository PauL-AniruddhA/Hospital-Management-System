
import React from "react";
import { Bell } from "lucide-react";
import "../../styles/Components/ui/Notifications.css"

export default function Notifications({
  notifications = [],
  onViewAll,
}) {
  const unread = notifications.filter(
    (item) => item.unread
  ).length;

  return (
    <div className="notifications-popup">
      <div className="notifications-popup__header">
        <div>
          <h3>Notifications</h3>
          <span>
            {unread
              ? `${unread} unread`
              : "You're all caught up"}
          </span>
        </div>
      </div>

      <div className="notifications-popup__body">
        {notifications.length === 0 ? (
          <div className="notifications-popup__empty">
            <Bell size={22} />
            <span>No notifications</span>
          </div>
        ) : (
          notifications.map((item) => {
            const Icon = item.icon || Bell;

            return (
              <div
                key={item.id}
                className={`notification-row ${
                  item.unread
                    ? "notification-row--unread"
                    : ""
                }`}
              >
                <div className="notification-row__icon">
                  <Icon size={16} strokeWidth={2} />
                </div>

                <div className="notification-row__content">
                  <div className="notification-row__top">
                    <span className="notification-row__title">
                      {item.title}
                    </span>

                    <span className="notification-row__time">
                      {item.time}
                    </span>
                  </div>

                  <p>{item.message}</p>
                </div>

                {item.unread && (
                  <span className="notifications-row__unread-dot" />
                )}
              </div>
            );
          })
        )}
      </div>

      <div className="notifications-popup__footer">
        <button type="button" onClick={onViewAll}>
          View all notifications <span>→</span>
        </button>
      </div>
    </div>
  );
}
