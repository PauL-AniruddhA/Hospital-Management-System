
import React from "react";
import "../../../styles/Admin/Command_Center/Admin-Dashboard.css";
import {
  Activity,
  Users,
  UserPlus,
  BedDouble,
  IndianRupee,
  ClipboardCheck,
  CalendarDays,
  Download,
  ChevronRight,
  AlertTriangle,
  Package,
  Wallet,
  Stethoscope,
  TrendingUp,
  UserRoundCheck,
  RefreshCw,
  FileText,
  UserCheck,
  UserMinus,
  HeartPulse,
  FlaskConical,
  Wrench,
  CalendarCheck, Ambulance, Pill, Receipt, ClipboardList, Siren, Droplets, Clock, Star, Syringe,
} from "lucide-react";


// ======================================================
// DASHBOARD DATA
// ======================================================


// const KPI_DATA = [
//   { label: "Total Patients", value: "1,284", description: "Registered this month", change: "+12.4%", trend: "positive", icon: Users, color: "blue" },
//   { label: "New Admissions", value: "86", description: "Admitted in last 7 days", change: "+8.1%", trend: "positive", icon: UserPlus, color: "green" },
//   { label: "Appointments Today", value: "142", description: "Scheduled across departments", change: "+5.2%", trend: "positive", icon: CalendarCheck, color: "purple" },
//   { label: "Active Doctors", value: "48", description: "Currently on duty", change: "+3", trend: "positive", icon: Stethoscope, color: "teal" },
//   { label: "Bed Occupancy", value: "78%", description: "Of 220 total beds", change: "+4.0%", trend: "warning", icon: BedDouble, color: "orange" },
//   { label: "Emergency Cases", value: "23", description: "Handled in last 24 hrs", change: "High", trend: "warning", icon: Ambulance, color: "red" },
//   { label: "Pharmacy Orders", value: "312", description: "Prescriptions dispensed today", change: "+9.6%", trend: "positive", icon: Pill, color: "green" },
//   { label: "Lab Tests Pending", value: "37", description: "Awaiting results", change: "-6.3%", trend: "positive", icon: FlaskConical, color: "purple" },
//   { label: "Revenue Today", value: "₹4.2L", description: "Collected across all counters", change: "+14.8%", trend: "positive", icon: IndianRupee, color: "blue" },
//   { label: "Pending Bills", value: "58", description: "Invoices awaiting payment", change: "Review", trend: "warning", icon: Receipt, color: "orange" },
//   { label: "Insurance Claims", value: "64", description: "Claims under processing", change: "+7.0%", trend: "positive", icon: ClipboardList, color: "teal" },
//   { label: "Maintenance Alerts", value: "04", description: "Equipment requiring attention", change: "Alert", trend: "warning", icon: Wrench, color: "orange" },
//   { label: "ICU Patients", value: "18", description: "Currently in critical care", change: "Critical", trend: "warning", icon: HeartPulse, color: "red" },
//   { label: "Emergency Alerts", value: "02", description: "Active code alerts", change: "Urgent", trend: "warning", icon: Siren, color: "red" },
//   { label: "Blood Bank Stock", value: "142", description: "Units available", change: "-3.5%", trend: "warning", icon: Droplets, color: "red" },
//   { label: "Avg. Wait Time", value: "18m", description: "OPD patient waiting time", change: "-2.4%", trend: "positive", icon: Clock, color: "blue" },
//   { label: "Patient Satisfaction", value: "4.6", description: "Average rating this month", change: "+0.3", trend: "positive", icon: Star, color: "green" },
//   { label: "Vaccinations Given", value: "97", description: "Administered this week", change: "+11.2%", trend: "positive", icon: Syringe, color: "teal" },
// ];

const KPI_DATA = [
  {
    id: "patient-care",
    title: "01. Patient & Care Activity",
    items: [
      {
        label: "Total Patients",
        value: "1,284",
        description: "Registered this month",
        change: "+12.4%",
        trend: "positive",
        icon: Users,
        color: "blue",
      },
      {
        label: "New Admissions",
        value: "86",
        description: "Admitted in last 7 days",
        change: "+8.1%",
        trend: "positive",
        icon: UserPlus,
        color: "green",
      },
      {
        label: "Appointments Today",
        value: "142",
        description: "Scheduled across departments",
        change: "+5.2%",
        trend: "positive",
        icon: CalendarCheck,
        color: "purple",
      },
      {
        label: "Emergency Cases",
        value: "23",
        description: "Handled in last 24 hrs",
        change: "High",
        trend: "warning",
        icon: Ambulance,
        color: "red",
      },
      {
        label: "ICU Patients",
        value: "18",
        description: "Currently in critical care",
        change: "Critical",
        trend: "warning",
        icon: HeartPulse,
        color: "red",
      },
      {
        label: "Avg. Wait Time",
        value: "18m",
        description: "OPD patient waiting time",
        change: "-2.4%",
        trend: "positive",
        icon: Clock,
        color: "blue",
      },
    ],
  },

  {
    id: "clinical-resources",
    title: "02. Clinical Operations & Resources",
    items: [
      {
        label: "Active Doctors",
        value: "48",
        description: "Currently on duty",
        change: "+3",
        trend: "positive",
        icon: Stethoscope,
        color: "teal",
      },
      {
        label: "Bed Occupancy",
        value: "78%",
        description: "Of 220 total beds",
        change: "+4.0%",
        trend: "warning",
        icon: BedDouble,
        color: "orange",
      },
      {
        label: "Pharmacy Orders",
        value: "312",
        description: "Prescriptions dispensed today",
        change: "+9.6%",
        trend: "positive",
        icon: Pill,
        color: "green",
      },
      {
        label: "Lab Tests Pending",
        value: "37",
        description: "Awaiting results",
        change: "-6.3%",
        trend: "positive",
        icon: FlaskConical,
        color: "purple",
      },
      {
        label: "Blood Bank Stock",
        value: "142",
        description: "Units available",
        change: "-3.5%",
        trend: "warning",
        icon: Droplets,
        color: "red",
      },
      {
        label: "Vaccinations Given",
        value: "97",
        description: "Administered this week",
        change: "+11.2%",
        trend: "positive",
        icon: Syringe,
        color: "teal",
      },
    ],
  },

  {
    id: "administration",
    title: "03. Finance, Administration & Quality",
    items: [
      {
        label: "Revenue Today",
        value: "₹4.2L",
        description: "Collected across all counters",
        change: "+14.8%",
        trend: "positive",
        icon: IndianRupee,
        color: "blue",
      },
      {
        label: "Pending Bills",
        value: "58",
        description: "Invoices awaiting payment",
        change: "Review",
        trend: "warning",
        icon: Receipt,
        color: "orange",
      },
      {
        label: "Insurance Claims",
        value: "64",
        description: "Claims under processing",
        change: "+7.0%",
        trend: "positive",
        icon: ClipboardList,
        color: "teal",
      },
      {
        label: "Maintenance Alerts",
        value: "04",
        description: "Equipment requiring attention",
        change: "Alert",
        trend: "warning",
        icon: Wrench,
        color: "orange",
      },
      {
        label: "Emergency Alerts",
        value: "02",
        description: "Active code alerts",
        change: "Urgent",
        trend: "warning",
        icon: Siren,
        color: "red",
      },
      {
        label: "Patient Satisfaction",
        value: "4.6",
        description: "Average rating this month",
        change: "+0.3",
        trend: "positive",
        icon: Star,
        color: "green",
      },
    ],
  },
];


// const PATIENT_FLOW = [
//   { day: "Mon", admissions: 32, discharges: 25 },
//   { day: "Tue", admissions: 40, discharges: 29 },
//   { day: "Wed", admissions: 35, discharges: 28 },
//   { day: "Thu", admissions: 47, discharges: 33 },
//   { day: "Fri", admissions: 42, discharges: 38 },
//   { day: "Sat", admissions: 50, discharges: 37 },
//   { day: "Sun", admissions: 47, discharges: 40 },
// ];

// const PENDING_ACTIONS = [
//   {
//     title: "Purchase approvals",
//     description: "3 purchase requests waiting",
//     count: "03",
//     icon: Package,
//     color: "blue",
//     route: "procurement",
//   },
//   {
//     title: "Staff registrations",
//     description: "5 new staff applications",
//     count: "05",
//     icon: Users,
//     color: "purple",
//     route: "staff-directory",
//   },
//   {
//     title: "Refund requests",
//     description: "4 patient refund requests",
//     count: "04",
//     icon: RefreshCw,
//     color: "orange",
//     route: "refunds-waivers",
//   },
//   {
//     title: "Low stock alerts",
//     description: "6 items below minimum level",
//     count: "06",
//     icon: AlertTriangle,
//     color: "red",
//     route: "stock-management",
//   },
// ];

// const DEPARTMENTS = [
//   { name: "General Medicine", patients: 128, utilization: 88 },
//   { name: "Cardiology", patients: 96, utilization: 74 },
//   { name: "Orthopedics", patients: 84, utilization: 62 },
//   { name: "Pediatrics", patients: 72, utilization: 55 },
//   { name: "Neurology", patients: 48, utilization: 38 },
// ];

// const FINANCIAL_DATA = [
//   { month: "Jun", revenue: 48, expenses: 32 },
//   { month: "Jul", revenue: 56, expenses: 35 },
//   { month: "Aug", revenue: 52, expenses: 34 },
//   { month: "Sep", revenue: 65, expenses: 42 },
//   { month: "Oct", revenue: 61, expenses: 40 },
//   { month: "Nov", revenue: 72, expenses: 48 },
// ];

// ======================================================
// MAIN ADMIN DASHBOARD
// ======================================================

export default function AdminDashboard() {
  const currentDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <main className="admin-dashboard">

      {/* ==============================================
          PAGE HEADER
      ============================================== */}

      {/* <header className="admin-dash-page-header">
        <div>
          <h1>Admin Dashboard</h1>
          <p>
            Hospital command center — operations,
            performance and key insights.
          </p>
        </div>

        <div className="admin-dash-page-actions">
          <div className="admin-dash-date-filter">
            <CalendarDays size={16} />
            Last 30 Days
          </div>

          <button className="admin-dash-export">
            <Download size={16} />
            Export
          </button>
        </div>
      </header> */}

      {/* ==============================================
          WELCOME BANNER
      ============================================== */}
      <section className="admin-dash-welcome">

        <div className="admin-dash-welcome-brand">
          <div className="admin-dash-hospital-symbol">
            <Activity size={35} />
          </div>

          <span>AMS HOSPITAL</span>
          <small>Care • Compassion • Excellence</small>
        </div>

        <div className="admin-dash-welcome-message">
          <h2>Welcome back, Administrator 👋</h2>

          <p>
            Here's what's happening across AMS Hospital today.
          </p>

          <span>
            <CalendarDays size={15} />
            {currentDate}
          </span>
        </div>

        <div className="admin-dash-hospital-status">
          <div className="admin-dash-status-icon">
            <Activity size={24} />
          </div>

          <div>
            <span>Hospital Status</span>
            <strong>Operational</strong>
            <small>All systems running normally</small>
          </div>
        </div>

        <div className="admin-dash-welcome-stats">
          <div>
            <BedDouble size={20} />
            <strong>400</strong>
            <span>Total Beds</span>
          </div>

          <div>
            <Users size={20} />
            <strong>286</strong>
            <span>Total Staff</span>
          </div>
        </div>

      </section>

      {/* ==============================================
          KPI CARDS
          ============================================== */}
      {/* <section className="admin-dash-kpi-grid">

          {KPI_DATA.map((item) => (
            <article className="admin-dash-kpi" key={item.label}>

              <div className="admin-dash-kpi-top">
                <div className={`admin-dash-kpi-icon ${item.color}`}>
                  <item.icon size={19} />
                </div>

                <span className="admin-dash-kpi-indicator">
                  <TrendingUp size={17} />
                </span>
              </div>

              <span className="admin-dash-kpi-label">
                {item.label}
              </span>

              <h3>{item.value}</h3>

              <div className="admin-dash-kpi-bottom">
                <strong className={item.color === "red" ? "warning" : "positive"}>
                  {item.change}
                </strong>

                <span>{item.description}</span>
              </div>

            </article>
          ))}

        </section> */}


      <section className="admin-dash-kpi-sections">

        {KPI_DATA.map((section) => (
          <fieldset
            className="admin-dash-kpi-section"
            key={section.id}
          >
            <legend>{section.title}</legend>

            <div className="admin-dash-kpi-grid">

              {section.items.map((item) => (
                <article className="admin-dash-kpi" key={item.label}>

                  <div className="admin-dash-kpi-top">
                    <div className={`admin-dash-kpi-icon ${item.color}`}>
                      <item.icon size={15} />
                    </div>

                    <span className="admin-dash-kpi-indicator">
                      <TrendingUp size={17} />
                    </span>
                  </div>

                  <span className="admin-dash-kpi-label">
                    {item.label}
                  </span>

                  <h3>{item.value}</h3>

                  <div className="admin-dash-kpi-bottom">
                    <strong className={
                      item.trend === "warning" ? "warning" : "positive"
                    }>
                      {item.change}
                    </strong>

                    <span>{item.description}</span>
                  </div>

                </article>
              ))}

            </div>
          </fieldset>
        ))}

      </section>


      {/* <section className="admin-dash-operations-grid">


        <section className="admin-dash-aside">
          <div className="admin-dash-panel">

            <div className="admin-dash-section-title">
              <div>
                <h3>Financial Overview</h3>
                <p>Hospital revenue and expenditure</p>
              </div>
            </div>

            <div className="admin-dash-finance-content">

              <div className="admin-dash-finance-chart">

                <div className="admin-dash-finance-scale">
                  {[10, 8, 6, 4, 2, 0].map((value) => (
                    <span key={value}>{value}.0L</span>
                  ))}
                </div>

                <div className="admin-dash-finance-bars">

                  {FINANCIAL_DATA.map((item) => (
                    <div className="admin-dash-finance-group" key={item.month}>

                      <div className="admin-dash-finance-pair">
                        <div
                          className="revenue"
                          style={{ height: `${item.revenue}%` }}
                        />

                        <div
                          className="expense"
                          style={{ height: `${item.expenses}%` }}
                        />
                      </div>

                      <span>{item.month}</span>

                    </div>
                  ))}

                </div>

              </div>

              <div className="admin-dash-finance-summary">

                <div>
                  <IndianRupee size={18} />
                  <span>
                    Total Revenue
                    <strong>₹48.25L</strong>
                  </span>
                  <small className="positive">+10.5%</small>
                </div>

                <div>
                  <Wallet size={18} />
                  <span>
                    Total Expenses
                    <strong>₹18.40L</strong>
                  </span>
                  <small className="warning">+6.2%</small>
                </div>

                <div>
                  <FileText size={18} />
                  <span>
                    Outstanding Dues
                    <strong>₹6.25L</strong>
                  </span>
                </div>

                <div>
                  <RefreshCw size={18} />
                  <span>
                    Refunds
                    <strong>₹0.68L</strong>
                  </span>
                </div>

              </div>

            </div>

            <div className="admin-dash-finance-legend">
              <span><i className="blue-dot" /> Revenue</span>
              <span><i className="purple-dot" /> Expenses</span>
            </div>

          </div>

          <div className="admin-dash-panel">

            <div className="admin-dash-section-title">
              <div>
                <h3>Pending Approvals & Alerts</h3>
                <p>Items requiring attention</p>
              </div>

              <button
                className="admin-dash-link"
                onClick={() => onNavigate?.("approvals-queue")}
              >
                View All <ChevronRight size={14} />
              </button>
            </div>

            <div className="admin-dash-pending-list">

              {PENDING_ACTIONS.map((item) => (
                <button
                  key={item.title}
                  className="admin-dash-pending"
                  onClick={() => onNavigate?.(item.route)}
                >

                  <div className={`admin-dash-pending-icon ${item.color}`}>
                    <item.icon size={19} />
                  </div>

                  <div className="admin-dash-pending-info">
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </div>

                  <span className={`admin-dash-pending-count ${item.color}`}>
                    {item.count}
                  </span>

                  <ChevronRight
                    size={16}
                    className="admin-dash-pending-arrow"
                  />

                </button>
              ))}

            </div>

          </div>
        </section>

      </section> */}

      {/* <div className="admin-kpi-grid">
        {KPI_DATA.map((item) => {
          const Icon = item.icon;

          return (
            <article
              className={`admin-kpi-card admin-kpi-${item.color}`}
              key={item.title}
            >
              <div className="admin-kpi-ribbon">
                <Icon className="admin-kpi-icon" />
                <span>{item.label}</span>
              </div>

              <div className="admin-kpi-content">
                <div className="admin-kpi-top">
                  <h3>{item.title}</h3>
                  <TrendingUp className="admin-kpi-trend-icon" />
                </div>

                <div className="admin-kpi-value-row">
                  <strong>{item.value}</strong>

                  <span className={`admin-kpi-badge admin-kpi-${item.status}`}>
                    {["positive"].includes(item.status) && (
                      <TrendingUp size={12} />
                    )}
                    {item.trend}
                  </span>
                </div>

                <div className="admin-kpi-description">
                  <span>{item.description}</span>
                  {item.trendText && (
                    <small>{item.trendText}</small>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div> */}

      {/* ==============================================
          OPERATIONAL OVERVIEW
      ============================================== */}

      {/* <section className="admin-dash-operations-grid">
        <div className="admin-dash-panel admin-dash-patient-panel">

          <div className="admin-dash-section-title">
            <div>
              <h3>Patient Flow</h3>
              <p>Admissions vs Discharges (Last 7 Days)</p>
            </div>
          </div>

          <div className="admin-dash-patient-content">

            <div className="admin-dash-patient-chart">

              <div className="admin-dash-chart-legend">
                <span><i className="blue-dot" /> Admissions</span>
                <span><i className="green-dot" /> Discharges</span>
              </div>

              <div className="admin-dash-chart-area">

                <svg
                  viewBox="0 0 390 190"
                  preserveAspectRatio="none"
                  role="img"
                  aria-label="Weekly patient admissions and discharges"
                >

                  {[30, 55, 80, 105, 130, 155].map((y) => (
                    <line
                      key={y}
                      x1="25"
                      y1={y}
                      x2="375"
                      y2={y}
                      className="admin-dash-chart-grid"
                    />
                  ))}

                  {[0, 20, 40, 60].map((value) => (
                    <text
                      key={value}
                      x="17"
                      y={158 - (value / 60) * 125}
                      textAnchor="end"
                      className="admin-dash-chart-axis"
                    >
                      {value}
                    </text>
                  ))}

                  <polyline
                    points={PATIENT_FLOW.map((item, index) =>
                      `${35 + index * 58},${155 - (item.admissions / 60) * 125}`
                    ).join(" ")}
                    className="admin-dash-chart-line admissions"
                  />

                  <polyline
                    points={PATIENT_FLOW.map((item, index) =>
                      `${35 + index * 58},${155 - (item.discharges / 60) * 125}`
                    ).join(" ")}
                    className="admin-dash-chart-line discharges"
                  />

                  {PATIENT_FLOW.map((item, index) => (
                    <g key={item.day}>

                      <circle
                        cx={35 + index * 58}
                        cy={155 - (item.admissions / 60) * 125}
                        r="3.5"
                        className="admin-dash-chart-point admissions"
                      />

                      <circle
                        cx={35 + index * 58}
                        cy={155 - (item.discharges / 60) * 125}
                        r="3.5"
                        className="admin-dash-chart-point discharges"
                      />

                      <text
                        x={35 + index * 58}
                        y="178"
                        textAnchor="middle"
                        className="admin-dash-chart-axis"
                      >
                        {item.day}
                      </text>

                    </g>
                  ))}

                </svg>

              </div>

            </div>

            <div className="admin-dash-patient-summary">

              <div>
                <UserPlus size={19} />
                <span>
                  Today's Admissions
                  <strong>48</strong>
                </span>
              </div>

              <div>
                <BedDouble size={19} />
                <span>
                  Today's Discharges
                  <strong>40</strong>
                </span>
              </div>

              <div>
                <TrendingUp size={19} />
                <span>
                  Net Patient Change
                  <strong className="positive">+8</strong>
                </span>
              </div>

            </div>

          </div>

        </div>

        <div className="admin-dash-panel">

          <div className="admin-dash-section-title">
            <div>
              <h3>Bed Utilization</h3>
              <p>Current bed availability</p>
            </div>
          </div>

          <div className="admin-dash-bed-content">

            <div className="admin-dash-bed-chart">
              <div className="admin-dash-bed-center">
                <strong>78%</strong>
                <span>Occupancy</span>
              </div>
            </div>

            <div className="admin-dash-bed-details">

              <div>
                <span><i className="green-dot" /> Occupied Beds</span>
                <strong>312</strong>
              </div>

              <div>
                <span><i className="gray-dot" /> Available Beds</span>
                <strong>88</strong>
              </div>

              <div className="total-beds">
                <span>Total Beds</span>
                <strong>400</strong>
              </div>

            </div>

          </div>

        </div>

        <div className="admin-dash-panel">

          <div className="admin-dash-section-title">
            <div>
              <h3>Pending Approvals & Alerts</h3>
              <p>Items requiring attention</p>
            </div>

            <button
              className="admin-dash-link"
              onClick={() => onNavigate?.("approvals-queue")}
            >
              View All <ChevronRight size={14} />
            </button>
          </div>

          <div className="admin-dash-pending-list">

            {PENDING_ACTIONS.map((item) => (
              <button
                key={item.title}
                className="admin-dash-pending"
                onClick={() => onNavigate?.(item.route)}
              >

                <div className={`admin-dash-pending-icon ${item.color}`}>
                  <item.icon size={19} />
                </div>

                <div className="admin-dash-pending-info">
                  <strong>{item.title}</strong>
                  <span>{item.description}</span>
                </div>

                <span className={`admin-dash-pending-count ${item.color}`}>
                  {item.count}
                </span>

                <ChevronRight
                  size={16}
                  className="admin-dash-pending-arrow"
                />

              </button>
            ))}

          </div>

        </div>

      </section> */}

      {/* ==============================================
          FINANCIAL OVERVIEW
      ============================================== */}

      {/* <section className="admin-dash-management-grid">

        <div className="admin-dash-panel">

          <div className="admin-dash-section-title">
            <div>
              <h3>Financial Overview</h3>
              <p>Hospital revenue and expenditure</p>
            </div>
          </div>

          <div className="admin-dash-finance-content">

            <div className="admin-dash-finance-chart">

              <div className="admin-dash-finance-scale">
                {[10, 8, 6, 4, 2, 0].map((value) => (
                  <span key={value}>{value}.0L</span>
                ))}
              </div>

              <div className="admin-dash-finance-bars">

                {FINANCIAL_DATA.map((item) => (
                  <div className="admin-dash-finance-group" key={item.month}>

                    <div className="admin-dash-finance-pair">
                      <div
                        className="revenue"
                        style={{ height: `${item.revenue}%` }}
                      />

                      <div
                        className="expense"
                        style={{ height: `${item.expenses}%` }}
                      />
                    </div>

                    <span>{item.month}</span>

                  </div>
                ))}

              </div>

            </div>

            <div className="admin-dash-finance-summary">

              <div>
                <IndianRupee size={18} />
                <span>
                  Total Revenue
                  <strong>₹48.25L</strong>
                </span>
                <small className="positive">+10.5%</small>
              </div>

              <div>
                <Wallet size={18} />
                <span>
                  Total Expenses
                  <strong>₹18.40L</strong>
                </span>
                <small className="warning">+6.2%</small>
              </div>

              <div>
                <FileText size={18} />
                <span>
                  Outstanding Dues
                  <strong>₹6.25L</strong>
                </span>
              </div>

              <div>
                <RefreshCw size={18} />
                <span>
                  Refunds
                  <strong>₹0.68L</strong>
                </span>
              </div>

            </div>

          </div>

          <div className="admin-dash-finance-legend">
            <span><i className="blue-dot" /> Revenue</span>
            <span><i className="purple-dot" /> Expenses</span>
          </div>

        </div>

        <div className="admin-dash-panel">

          <div className="admin-dash-section-title">
            <div>
              <h3>Workforce Overview</h3>
              <p>Today's staff availability</p>
            </div>
          </div>

          <div className="admin-dash-workforce-top">

            <div>
              <span>Total Workforce</span>
              <strong>286</strong>
            </div>

            <span className="admin-dash-present-badge">
              <UserRoundCheck size={14} />
              75% Present
            </span>

          </div>

          <div className="admin-dash-workforce-bar">
            <span className="present" />
            <span className="leave" />
            <span className="off" />
          </div>

          <div className="admin-dash-workforce-stats">

            <div>
              <span><i className="green-dot" /> Present</span>
              <strong>214 <small>(74.8%)</small></strong>
            </div>

            <div>
              <span><i className="orange-dot" /> On Leave</span>
              <strong>18 <small>(6.3%)</small></strong>
            </div>

            <div>
              <span><i className="gray-dot" /> Off Duty</span>
              <strong>54 <small>(18.9%)</small></strong>
            </div>

          </div>

          <div className="admin-dash-doctors-duty">
            <Stethoscope size={17} />
            <span>Doctors on Duty</span>
            <strong>42</strong>
          </div>

        </div>

        <div className="admin-dash-panel">

          <div className="admin-dash-section-title">
            <div>
              <h3>Department Performance</h3>
              <p>Patient activity and utilization</p>
            </div>

            <button
              className="admin-dash-link"
              onClick={() => onNavigate?.("departments")}
            >
              View All <ChevronRight size={14} />
            </button>
          </div>

          <div className="admin-dash-department-table">

            <div className="admin-dash-department-head">
              <span>Department</span>
              <span>Patients</span>
              <span>Utilization</span>
            </div>

            {DEPARTMENTS.map((item) => (
              <div
                className="admin-dash-department-row"
                key={item.name}
              >

                <strong>{item.name}</strong>

                <span>{item.patients}</span>

                <div className="admin-dash-department-progress">
                  <div>
                    <span style={{ width: `${item.utilization}%` }} />
                  </div>

                  <strong>{item.utilization}%</strong>
                </div>

              </div>
            ))}

          </div>

        </div>

      </section> */}

      {/* ==============================================
          FOOTER
      ============================================== */}

      {/* <footer className="admin-dash-footer">
        <span>AMS Hospital · Administrative Workspace</span>
        <span>Hospital Management System</span>
      </footer> */}

    </main>
  );
}
