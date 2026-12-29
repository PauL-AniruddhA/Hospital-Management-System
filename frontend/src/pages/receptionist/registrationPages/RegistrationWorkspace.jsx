import React from "react";
import { UserPlus, UserRoundSearch, ClipboardList, Clock3 } from "lucide-react";
import "../../../styles/Receptionist/registrationPages/Patient-Register.css";

const actions = [
  { title: "New Patient", description: "Create a patient profile and register the first visit.", icon: UserPlus, tab: "new-registration" },
  { title: "Existing Patient", description: "Find a registered patient and create a new visit.", icon: UserRoundSearch, tab: "existing-patients" },
  { title: "Visit Management", description: "Review and manage active registration visits.", icon: ClipboardList, tab: "visit-management" },
  { title: "Registration History", description: "Review previous patient registration activity.", icon: Clock3, tab: "registration-history" },
];

export default function RegistrationWorkspace() {
  return (
    <main className="registration-portal">
      <header className="registration-portal__heading">
        <div>
          <span className="registration-portal__eyebrow">RECEPTION · PATIENT SERVICES</span>
          <h1>Patient Registration Workspace</h1>
          <p>Register new patients, create visits and review registration activity.</p>
        </div>
        <span className="registration-portal__status">Registration Portal</span>
      </header>

      <section className="registration-portal__search">
        <div>
          <h2>Find an existing patient</h2>
          <p>Search by Patient ID, full name or mobile number before creating a new record.</p>
        </div>
        <label className="registration-portal__searchbox">
          <UserRoundSearch size={19} />
          <input type="search" placeholder="Enter Patient ID, name or mobile number" aria-label="Search patient" />
          <button type="button">Search</button>
        </label>
      </section>

      <section className="registration-portal__section">
        <div className="registration-portal__section-title">
          <div><h2>Registration operations</h2><p>Choose the task you want to perform.</p></div>
        </div>
        <div className="registration-portal__action-grid">
          {actions.map(({ title, description, icon: Icon }) => (
            <article className="registration-portal__action" key={title}>
              <span className="registration-portal__action-icon"><Icon size={22} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="registration-portal__action-link">Open workspace <span aria-hidden="true">→</span></span>
            </article>
          ))}
        </div>
      </section>

      <section className="registration-portal__notice">
        <div><strong>Registration workflow</strong><p>Patient identity verification should be completed before creating a new patient record. Existing patients should be searched first to reduce duplicate records.</p></div>
      </section>
    </main>
  );
}
