import React, { useRef, useState, useEffect, useMemo, useCallback } from 'react';
import "../../styles/Receptionist/Receptionist-Dashboard.css";
import {
  LayoutDashboard,
  UserRoundPlus,
  UsersRound,
  CalendarDays,
  BedDouble,
  CreditCard,
  ChartNoAxesCombined,
  Hospital,
  MessageCircle,
  Hand,
  Clock3,
  Bell,
  ChevronDown,
  UserRound,
  UserRoundSearch,
  Printer,
  Zap,
  CircleDollarSign,
  RefreshCw,
  FileText,
  Info,
  ExternalLink,
  CalendarPlus,
  Activity,
} from 'lucide-react';

const OPD_DATA = {
  tokens: 0,
  waiting: 0,
  checkedIn: 0,
  consultation: 0,
  completed: 0,
  averageWait: 0,

  walkIns: 0,
  followUps: 0,
  emergency: 0,
  noShows: 0,
  cancelled: 0,
  peakHour: "—",
};

const ADMISSION_DATA = {
  inpatientCensus: 0,
  admissionPipeline: 0,
  dischargeStarted: 0,

  availableBeds: 0,
  occupiedBeds: 0,
  reservedBeds: 1,

  occupancy: 0,
  dirtyBeds: 0,
  activeBeds: 1,
};

const FINANCIAL_DATA = {
  collections: 0,
  netCollections: 0,
  openInvoices: 0,
  payments: 0,
  receipts: 0,
  invoicesCreated: 0,
  refunds: 0,
  counterStatus: "Open",
};

const PERFORMANCE_DATA = {
  avgRegistration: 0,
  avgCheckIn: 0,
  avgWaiting: 0,
  newPatients: 0,
  returning: 0,
  followUpsDue: 20,
};

export function ReceptionistDashboardAside() {
  return (
    <div className="coming-soon">
      <FileText size={40} strokeWidth={1.5} />
      <h2 className="coming-soon__title">Receptionist Home Aside</h2>
      <p className="coming-soon__desc">This section is under construction.</p>
    </div>
  );
}

export default function ReceptionistDashboard(
  activeNav = "Dashboard",
  onNavigate,
  receptionistName = "Receptionist",
  opd = OPD_DATA,
  admission = ADMISSION_DATA,
  financial = FINANCIAL_DATA,
  performance = PERFORMANCE_DATA,) {
  return (
    <div className="reception-dashboard">

      {/* ========== SIDEBAR ========== */}

      {/* <aside className="reception-sidebar">

        <div className="reception-brand">
          <div className="reception-brand-logo">
            <Hospital size={34} />
          </div>

          <div>
            <h2>AMS Hospital</h2>
            <p>Care • Compassion • Excellence</p>
          </div>
        </div>

        <nav className="reception-navigation">

          {NAVIGATION.map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.label}
                className={`reception-nav-item ${activeNav === item.label ? "active" : ""
                  }`}
                onClick={() => handleNavigation(item)}
              >
                <Icon size={21} />
                <span>{item.label}</span>
              </button>
            );
          })}

        </nav>

        <div className="reception-sidebar-footer">
          <div className="reception-sidebar-hospital">
            <Hospital size={22} />
            <span>AMS Hospital</span>
          </div>
        </div>

      </aside> */}

      {/* ========== MAIN AREA ========== */}

      <main className="reception-main">

        {/* TOP WELCOME HEADER */}

        <header className="reception-topbar">

          <div className="reception-welcome">

            <div className="reception-wave">
              <Hand size={32} />
            </div>

            <div>
              <h1>Good Evening, {receptionistName}</h1>
              <p>Welcome to AMS Hospital Reception Desk</p>
            </div>

          </div>

          <div className="reception-topbar-info">

            <div className="reception-date-time">
              <div>
                <CalendarDays size={16} />
                <span>Wed, 24 Dec 2026</span>
              </div>

              <div>
                <Clock3 size={16} />
                <span>06:18 PM</span>
              </div>
            </div>

            <button
              type="button"
              className="reception-icon-button"
              aria-label="Notifications"
            >
              <Bell size={22} />
              <span className="reception-notification-dot" />
            </button>

            <button
              type="button"
              className="reception-profile"
              aria-label="Profile"
            >
              <div className="reception-avatar">
                <UserRound size={21} />
              </div>
              <ChevronDown size={16} />
            </button>

          </div>

        </header>

        {/* DASHBOARD CONTENT */}

        <div className="reception-dashboard-grid">

          {/* ========== LEFT CONTENT ========== */}

          <div className="reception-left-content">

            {/* PATIENT FLOW */}

            <section className="reception-card reception-patient-flow">

              <div className="reception-flow-heading">

                <div>
                  <span className="reception-eyebrow">
                    OPD RIGHT NOW
                  </span>

                  <h2>Patient flow</h2>

                  <p>
                    Today's token flow and current queue pressure
                    from the existing control tower.
                  </p>
                </div>

                <span className="reception-status success">
                  <span />
                  {opd.averageWait} min avg wait
                </span>

              </div>

              <div className="reception-primary-metrics">

                <MetricCell
                  label="OPD tokens today"
                  value={opd.tokens}
                  description="Hospital day total"
                />

                <MetricCell
                  label="Waiting"
                  value={opd.waiting}
                  description="Current queue"
                />

                <MetricCell
                  label="Checked in now"
                  value={opd.checkedIn}
                  description="Awaiting consultation"
                />

                <MetricCell
                  label="In consultation"
                  value={opd.consultation}
                  description="Being served"
                />

                <MetricCell
                  label="Completed"
                  value={opd.completed}
                  description="Finished today"
                />

                <MetricCell
                  label="Average wait"
                  value={opd.averageWait}
                  description="minutes now"
                />

              </div>

              <div className="reception-secondary-grid">

                <SecondaryStat label="Walk-ins" value={opd.walkIns} />
                <SecondaryStat label="Follow-ups" value={opd.followUps} />
                <SecondaryStat label="Emergency" value={opd.emergency} />
                <SecondaryStat label="No-shows" value={opd.noShows} />
                <SecondaryStat label="Cancelled" value={opd.cancelled} />
                <SecondaryStat label="Peak hour" value={opd.peakHour} />

              </div>

            </section>

            {/* ADMISSION + FINANCIAL */}

            <div className="reception-middle-grid">

              {/* ADMISSION CAPACITY */}

              <section className="reception-card reception-admission">

                <SectionHeader
                  icon={BedDouble}
                  title="Admission capacity"
                  status={`${admission.availableBeds} available`}
                  statusType="danger"
                />

                <div className="reception-admission-grid">

                  <MetricCell
                    label="Inpatient census"
                    value={admission.inpatientCensus}
                  />

                  <MetricCell
                    label="Admission pipeline"
                    value={admission.admissionPipeline}
                  />

                  <MetricCell
                    label="Discharge started"
                    value={admission.dischargeStarted}
                  />

                  <MetricCell
                    label="Available beds"
                    value={admission.availableBeds}
                  />

                  <MetricCell
                    label="Occupied beds"
                    value={admission.occupiedBeds}
                  />

                  <MetricCell
                    label="Reserved beds"
                    value={admission.reservedBeds}
                  />

                </div>

                <div className="reception-admission-summary">

                  <SecondaryStat
                    label="bed occupancy"
                    value={`${admission.occupancy}%`}
                  />

                  <SecondaryStat
                    label="dirty / cleaning"
                    value={admission.dirtyBeds}
                  />

                  <SecondaryStat
                    label="active beds loaded"
                    value={admission.activeBeds}
                  />

                </div>

                <div className="reception-information-strip">
                  <Info size={17} />

                  <span>
                    <strong>
                      {admission.admissionPipeline} open IPD cases
                    </strong>
                    {" "}across the active admission pipeline and inpatient census.
                  </span>
                </div>

                <button
                  type="button"
                  className="reception-outline-button"
                  onClick={() => navigate("/reception/admission")}
                >
                  Open IPD status <ExternalLink size={15} />
                </button>

              </section>

              {/* COLLECTIONS */}

              {/* <section className="reception-card reception-financial">

                <SectionHeader
                  icon={CircleDollarSign}
                  title="Collections & counter"
                  status="Counter open"
                />

                <div className="reception-collection-highlight">

                  <div>
                    <span>Collections</span>
                    <strong>₹{financial.collections}</strong>
                  </div>

                  <div>
                    <span>Net collections</span>
                    <strong>₹{financial.netCollections}</strong>
                  </div>

                </div>

                <div className="reception-financial-grid">

                  <MetricCell
                    label="Today's open invoices"
                    value={financial.openInvoices}
                  />

                  <MetricCell
                    label="Payments"
                    value={financial.payments}
                  />

                  <MetricCell
                    label="Receipts"
                    value={financial.receipts}
                  />

                  <MetricCell
                    label="Invoices created today"
                    value={financial.invoicesCreated}
                  />

                  <MetricCell
                    label="Refunds"
                    value={`₹${financial.refunds}`}
                  />

                  <MetricCell
                    label="My counter"
                    value={financial.counterStatus}
                  />

                </div>

                <button
                  type="button"
                  className="reception-outline-button"
                  onClick={() => navigate("/reception/billing")}
                >
                  Open Financial <ExternalLink size={15} />
                </button>

              </section> */}

              {/* RECEPTION PERFORMANCE */}
              <section className="reception-card reception-performance">

                <SectionHeader
                  icon={ChartNoAxesCombined}
                  title="Reception Performance"
                  status="Within SLA"
                />

                <h3 className="reception-performance-subtitle">
                  Today at the desk
                </h3>

                <div className="reception-performance-grid">

                  <MetricCell
                    label="Avg registration"
                    value={`${performance.avgRegistration} min`}
                  />

                  <MetricCell
                    label="Avg check-in"
                    value={`${performance.avgCheckIn} min`}
                  />

                  <MetricCell
                    label="Avg waiting"
                    value={`${performance.avgWaiting} min`}
                  />

                  <MetricCell
                    label="New patients"
                    value={performance.newPatients}
                  />

                  <MetricCell
                    label="Returning"
                    value={performance.returning}
                  />

                  <MetricCell
                    label="Follow-ups due"
                    value={performance.followUpsDue}
                  />

                </div>

                <div className="reception-information-strip">
                  <Info size={17} />

                  <span>
                    <strong>{performance.followUpsDue} follow-ups due:</strong>
                    {" "}reception may need to contact or coordinate these
                    patients today.
                  </span>

                </div>

              </section>

            </div>

          </div>

          {/* ========== RIGHT CONTENT ========== */}

          <aside className="reception-right-content">

            <section className="reception-card reception-quick-actions">

              <SectionHeader
                icon={Zap}
                title="Quick Actions"
              />

              <div className="reception-actions-grid">

                {QUICK_ACTIONS.map((action) => {
                  const Icon = action.icon;

                  return (
                    <button
                      type="button"
                      key={action.label}
                      className={`reception-action-tile ${action.color}`}
                      onClick={() => navigate(action.path)}
                    >
                      <div className="reception-action-icon">
                        <Icon size={24} />
                      </div>

                      <span>{action.label}</span>

                    </button>
                  );
                })}

              </div>

            </section>




          </aside>

        </div>

      </main>

    </div>
  );
}



/* =========================================
   2. NAVIGATION
========================================= */

const NAVIGATION = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/reception/dashboard" },
  { label: "Patient Registration", icon: UserRoundPlus, path: "/reception/registration" },
  { label: "Patient Management", icon: UsersRound, path: "/reception/patients" },
  { label: "Appointments", icon: CalendarDays, path: "/reception/appointments" },
  { label: "IPD / Admission", icon: BedDouble, path: "/reception/admission" },
  { label: "Billing & Payments", icon: CreditCard, path: "/reception/billing" },
  { label: "Reports", icon: ChartNoAxesCombined, path: "/reception/reports" },
  { label: "Hospital Services", icon: Hospital, path: "/reception/services" },
  { label: "Communication", icon: MessageCircle, path: "/reception/communication" },
];

/* =========================================
   3. QUICK ACTIONS
========================================= */

const QUICK_ACTIONS = [
  {
    label: "New Patient Registration",
    icon: UserRoundPlus,
    color: "blue",
    path: "/reception/registration",
  },
  {
    label: "Manage Appointments",
    icon: CalendarPlus,
    color: "purple",
    path: "/reception/appointments",
  },
  {
    label: "Admit to IPD",
    icon: BedDouble,
    color: "green",
    path: "/reception/admission",
  },
  {
    label: "Collect Payment",
    icon: CreditCard,
    color: "orange",
    path: "/reception/billing",
  },
  {
    label: "Print Documents",
    icon: Printer,
    color: "blue",
    path: "/reception/documents",
  },
  {
    label: "Patient Search",
    icon: UserRoundSearch,
    color: "purple",
    path: "/reception/patients",
  },
];

/* =========================================
   4. REUSABLE COMPONENTS
========================================= */

const MetricCell = ({ label, value, description }) => (
  <div className="reception-metric-cell">
    <span className="reception-metric-label">{label}</span>
    <strong>{value}</strong>
    {description && (
      <small>{description}</small>
    )}
  </div>
);

const SectionHeader = ({
  icon: Icon,
  title,
  status,
  statusType = "success",
}) => (
  <div className="reception-section-header">
    <div className="reception-section-title">
      <Icon size={23} strokeWidth={2.5} />
      <h3>{title}</h3>
    </div>

    {status && (
      <span className={`reception-status ${statusType}`}>
        <span />
        {status}
      </span>
    )}
  </div>
);

const SecondaryStat = ({ label, value }) => (
  <div className="reception-secondary-stat">
    <span>{label}</span>
    <strong>{value}</strong>
  </div>
);

/* =========================================
   5. MAIN DASHBOARD
========================================= */

// const ReceptionistDashboard = ({
//   activeNav = "Dashboard",
//   onNavigate,
//   receptionistName = "Receptionist",
//   opd = OPD_DATA,
//   admission = ADMISSION_DATA,
//   financial = FINANCIAL_DATA,
//   performance = PERFORMANCE_DATA,
// }) => {

// const navigate = (path) => {
//   if (onNavigate) {
//     onNavigate(path);
//   }
// };

// const handleNavigation = (item) => {
//   navigate(item.path);
// };


