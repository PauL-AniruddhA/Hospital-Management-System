
import React from "react";
import { MessageCircle } from "lucide-react";
import "../../styles/Components/ui/Messages.css"

export default function Messages({ messages = [], onViewAll }) {
  const unread = messages.filter(
    (item) => item.unread
  ).length;

  return (
    <div className="messages-popup">
      <div className="messages-popup__header">
        <div>
          <h3>Messages</h3>
          <span>
            {unread ? `${unread} unread` : "All caught up"}
          </span>
        </div>
      </div>

      <div className="messages-popup__body">
        {messages.length === 0 ? (
          <div className="messages-popup__empty">
            <MessageCircle size={22} />
            <span>No messages</span>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`message-row ${
                message.unread
                  ? "message-row--unread"
                  : ""
              }`}
            >
              <div className="message-row__avatar">
                {(message.name || "U")
                  .split(" ")
                  .map((word) => word[0])
                  .slice(0, 2)
                  .join("")}
              </div>

              <div className="message-row__content">
                <div className="message-row__top">
                  <span className="message-row__title">
                    {message.name}
                  </span>

                  <span className="message-row__time">
                    {message.time}
                  </span>
                </div>

                <p>{message.message}</p>
              </div>

              {message.unread && (
                <span className="message-row__unread-dot" />
              )}
            </div>
          ))
        )}
      </div>

      <div className="messages-popup__footer">
        <button type="button" onClick={onViewAll}>
          View all messages <span>→</span>
        </button>
      </div>
    </div>
  );
}
