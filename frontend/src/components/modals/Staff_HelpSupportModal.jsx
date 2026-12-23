import React, { useState } from "react";
import { createPortal } from "react-dom";
import { Headset, X, Phone, CheckCircle2 } from "lucide-react";
import "../../styles/Components/modals/Staff_HelpSupportModal.css"
export default function Staff_HelpSupportModal({ open, onClose }) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [ticketId, setTicketId] = useState(null);

  if (!open) return null;

  const close = () => {
    onClose();
    setTicketId(null);
    setSubject("");
    setMessage("");
    setPriority("Medium");
  };

  return createPortal(
    <div className="help-modal-overlay" onClick={close}>
      <div className="help-modal" onClick={(event) => event.stopPropagation()}>
        <div className="help-modal__header">
          <div className="help-modal__title-group">
            <span className="help-modal__icon"><Headset size={18} strokeWidth={2}/></span>
            <span className="help-modal__title">IT Support</span>
          </div>
          <button type="button" className="help-modal__close" aria-label="Close" onClick={close}><X size={16}/></button>
        </div>
        {ticketId ? (
          <div className="help-modal__confirm">
            <span className="help-modal__confirm-icon"><CheckCircle2 size={32}/></span>
            <p className="help-modal__confirm-title">Ticket Raised</p>
            <p className="help-modal__confirm-id">#{ticketId}</p>
            <p className="help-modal__confirm-text">Your request has been added to the support queue. The team will get back to you shortly.</p>
            <button type="button" className="help-modal__submit-btn" onClick={close}>Done</button>
          </div>
        ) : (
          <>
            <a href="tel:18000000000" className="help-modal__quick-item help-modal__quick-item--solo">
              <Phone size={15}/><span>Urgent? Call 1800-000-0000</span>
            </a>
            <p className="help-modal__subtitle">Or raise a ticket with the support team.</p>
            <div className="help-modal__form">
              <div className="help-modal__field">
                <label htmlFor="help-subject">Subject</label>
                <input id="help-subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Login issue on patient records"/>
              </div>
              <div className="help-modal__field">
                <label htmlFor="help-priority">Priority</label>
                <div className="help-modal__priority-group" id="help-priority">
                  {["Low", "Medium", "Urgent"].map((value) => (
                    <button key={value} type="button"
                      className={`help-modal__priority-btn${priority === value ? ` help-modal__priority-btn--active-${value.toLowerCase()}` : ""}`}
                      onClick={() => setPriority(value)}>{value}</button>
                  ))}
                </div>
              </div>
              <div className="help-modal__field">
                <label htmlFor="help-message">Message</label>
                <textarea id="help-message" rows={3} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Describe the issue"/>
              </div>
            </div>
            <button type="button" className="help-modal__submit-btn" disabled={!subject.trim() || !message.trim()}
              onClick={() => {
                const id = `IT-${Math.floor(1000 + Math.random() * 9000)}`;
                setTicketId(id);
                setSubject("");
                setMessage("");
                setPriority("Medium");
              }}>Raise Ticket</button>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}
