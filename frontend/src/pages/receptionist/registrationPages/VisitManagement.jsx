import React from "react";
// import "../../../styles/Receptionist/RegistrationPortal.css";

export default function VisitManagement() {
  return (
    <main className="registration-portal">
      <header className="registration-portal__heading">
        <div>
          <span className="registration-portal__eyebrow">PATIENT REGISTRATION</span>
          <h1>Visit Management</h1>
          <p>Review and manage patient visits created through reception.</p>
        </div>
      </header>
      <section className="registration-portal__notice">
        <div><strong>Workspace foundation created</strong><p>This section is intentionally separated from the existing Receptionist Dashboard. Its workflow and data integration will be implemented in the next stage.</p></div>
      </section>
    </main>
  );
}
