import React from "react";
// import "../../../styles/Receptionist/RegistrationPortal.css";

export default function ExistingPatients() {
  return (
    <main className="registration-portal">
      <header className="registration-portal__heading">
        <div>
          <span className="registration-portal__eyebrow">PATIENT REGISTRATION</span>
          <h1>Existing Patient Search</h1>
          <p>Search and select an existing patient before creating a new visit.</p>
        </div>
      </header>
      <section className="registration-portal__notice">
        <div><strong>Workspace foundation created</strong><p>This section is intentionally separated from the existing Receptionist Dashboard. Its workflow and data integration will be implemented in the next stage.</p></div>
      </section>
    </main>
  );
}
