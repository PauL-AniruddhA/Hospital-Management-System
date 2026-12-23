
import React, { useEffect, useRef, useState } from "react";
import { Bell, MessageCircle } from "lucide-react";

import Messages from "../../components/ui/Messages";
import Notifications from "../../components/ui/Notifications";

export default function StaffActivityCenter({
  actions = [],
  messages = [],
  notifications = [],
  onViewAllMessages,
  onViewAllNotifications,
}) {
  const [activePopup, setActivePopup] = useState(null);
  const activityRef = useRef(null);

  const showMessages = actions.includes("messages");
  const showNotifications = actions.includes("notifications");

  const unreadMessages = messages.filter(
    (item) => item.unread
  ).length;

  const unreadNotifications = notifications.filter(
    (item) => item.unread
  ).length;

  // Close popup when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        activityRef.current &&
        !activityRef.current.contains(event.target)
      ) {
        setActivePopup(null);
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  // Toggle active popup
  const togglePopup = (name) => {
    setActivePopup((current) =>
      current === name ? null : name
    );
  };

  const closePopup = () => setActivePopup(null);

  // Nothing to render
  if (!showMessages && !showNotifications) {
    return null;
  }

  return (
    <>
      {/* Background click area */}

      {activePopup && (
        <button
          type="button"
          className="staff_topbar-popup-backdrop"
          aria-label="Close activity popup"
          onClick={closePopup}
        />
      )}

      <div
        className="staff_topbar__activity"
        ref={activityRef}
      >

        {/* MESSAGES */}

        {showMessages && (
          <>
            <button
              type="button"
              className={`staff_topbar__activity__icon-btn${
                activePopup === "messages"
                  ? " staff_topbar__activity__icon-btn--active"
                  : ""
              }`}
              aria-label="Messages"
              aria-expanded={activePopup === "messages"}
              onClick={() => togglePopup("messages")}
            >
              <MessageCircle size={15} strokeWidth={3} />

              {unreadMessages > 0 && (
                <span className="staff_notif__icon-badge">
                  {unreadMessages}
                </span>
              )}
            </button>

            {activePopup === "messages" && (
              <Messages
                messages={messages}
                onViewAll={() => {
                  closePopup();
                  onViewAllMessages?.();
                }}
              />
            )}
          </>
        )}

        {/* NOTIFICATIONS */}

        {showNotifications && (
          <>
            <button
              type="button"
              className={`staff_topbar__activity__icon-btn${
                activePopup === "notifications"
                  ? " staff_topbar__activity__icon-btn--active"
                  : ""
              }`}
              aria-label="Notifications"
              aria-expanded={
                activePopup === "notifications"
              }
              onClick={() => togglePopup("notifications")}
            >
              <Bell size={15} strokeWidth={3} />

              {unreadNotifications > 0 && (
                <span className="staff_notif__icon-badge">
                  {unreadNotifications}
                </span>
              )}
            </button>

            {activePopup === "notifications" && (
              <Notifications
                notifications={notifications}
                onViewAll={() => {
                  closePopup();
                  onViewAllNotifications?.();
                }}
              />
            )}
          </>
        )}

      </div>
    </>
  );
}
