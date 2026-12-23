import React, { useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  Activity,
  BedDouble,
  UserRound,
  Search,
  Filter,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Eye,
  ClipboardList,
  Stethoscope,
  Droplet,
  Mars,
  Venus,
  ArrowUpRight,
  X,
  LayoutGrid,
  List,
} from "lucide-react";

import "../../../styles/Admin/Clinical_Ops/Admin-Patients.css";

/* =====================================================
   1. STATIC DATA
===================================================== */

const KPI_CARDS = [
  {
    id: 1,
    title: "Overall Visitors",
    value: "8,340",
    change: "+12.5%",
    subtitle: "vs. yesterday",
    icon: Users,
    type: "patients",
  },
  {
    id: 2,
    title: "Total Patients",
    value: "465",
    change: "+8.2%",
    subtitle: "vs. last week",
    icon: UserPlus,
    type: "new",
  },
  {
    id: 3,
    title: "Appointments",
    value: "1,284",
    change: "+8.2% ",
    subtitle: "vs.  yesterday",
    icon: Activity,
    type: "active",
  },
  // {
  //   id: 4,
  //   title: "Discharged",
  //   value: "326",
  //   subtitle: "This month",
  //   icon: BedDouble,
  //   type: "discharged",
  // },
];

const DEPARTMENT_DATA = [
  { name: "General Medicine", patients: "2,140", percentage: 25, color: "#103f40" },
  { name: "Pediatrics", patients: "1,020", percentage: 18, color: "#169a9b" },
  { name: "Cardiology", patients: "1,350", percentage: 16, color: "#b9e9e5" },
  { name: "Orthopedics", patients: "1,080", percentage: 19, color: "#aeb5b7" },
  { name: "Dermatology", patients: "1,003", percentage: 11, color: "#d9dddd" },
  { name: "Neurology", patients: "1,005", percentage: 11, color: "#c6ccce" },
];

// const AGE_CHART_DATA = [
//   { day: "Mon", children: 28, teens: 45, adults: 32 },
//   { day: "Tue", children: 32, teens: 38, adults: 38 },
//   { day: "Wed", children: 45, teens: 52, adults: 38 },
//   { day: "Thu", children: 44, teens: 43, adults: 35 },
//   { day: "Fri", children: 44, teens: 53, adults: 37 },
//   { day: "Sat", children: 50, teens: 43, adults: 31 },
//   { day: "Sun", children: 34, teens: 48, adults: 39 },
// ];
const AGE_CHART_DATA = {
  week: [
    { label: "Mon", children: 22, teens: 37, adults: 26 },
    { label: "Tue", children: 25, teens: 31, adults: 31 },
    { label: "Wed", children: 38, teens: 45, adults: 32 },
    { label: "Thu", children: 36, teens: 34, adults: 29 },
    { label: "Fri", children: 37, teens: 45, adults: 32 },
    { label: "Sat", children: 42, teens: 37, adults: 27 },
    { label: "Sun", children: 29, teens: 38, adults: 32 },
  ],

  month: [
    { label: "Week 1", children: 16, teens: 30, adults: 39 },
    { label: "Week 2", children: 23, teens: 36, adults: 47 },
    { label: "Week 3", children: 25, teens: 44, adults: 53 },
    { label: "Week 4", children: 21, teens: 39, adults: 47 },
  ],

  year: [
    { label: "Jan", children: 13, teens: 24, adults: 29 },
    { label: "Feb", children: 15, teens: 25, adults: 30 },
    { label: "Mar", children: 18, teens: 29, adults: 38 },
    { label: "Apr", children: 18, teens: 28, adults: 37 },
    { label: "May", children: 21, teens: 33, adults: 43 },
    { label: "Jun", children: 19, teens: 31, adults: 39 },
    { label: "Jul", children: 22, teens: 39, adults: 50 },
    { label: "Aug", children: 23, teens: 41, adults: 53 },
    { label: "Sep", children: 20, teens: 33, adults: 43 },
    { label: "Oct", children: 20, teens: 36, adults: 45 },
    { label: "Nov", children: 19, teens: 31, adults: 40 },
    { label: "Dec", children: 20, teens: 34, adults: 44 },
  ],
};

const AGE_SERIES = [
  {
    key: "children",
    label: "Children",
    color: "#c9cbcc",
  },
  {
    key: "teens",
    label: "Teens",
    color: "#169a9b",
  },
  {
    key: "adults",
    label: "Adults",
    color: "#103f40",
  },
];

const PATIENTS = [
  {
    id: "PAT-10241",
    name: "Aniruddha Paul",
    initials: "AP",
    age: 23,
    gender: "Male",
    bloodGroup: "O+",
    department: "Cardiology",
    status: "Active",
    registration: "12 Mar 2026",
    lastVisit: "18 Mar 2026",
    color: "teal",
  },
  {
    id: "PAT-10240",
    name: "Priya Das",
    initials: "PD",
    age: 28,
    gender: "Female",
    bloodGroup: "A+",
    department: "Orthopedics",
    status: "Admitted",
    registration: "11 Mar 2026",
    lastVisit: "17 Mar 2026",
    color: "pink",
  },
  {
    id: "PAT-10239",
    name: "Arjun Mehta",
    initials: "AM",
    age: 67,
    gender: "Male",
    bloodGroup: "B+",
    department: "Neurology",
    status: "Discharged",
    registration: "10 Mar 2026",
    lastVisit: "16 Mar 2026",
    color: "blue",
  },
  {
    id: "PAT-10238",
    name: "Sneha Roy",
    initials: "SR",
    age: 10,
    gender: "Female",
    bloodGroup: "O+",
    department: "Pediatrics",
    status: "Active",
    registration: "09 Mar 2026",
    lastVisit: "17 Mar 2026",
    color: "pink",
  },
  {
    id: "PAT-10237",
    name: "Amit Kumar",
    initials: "AK",
    age: 35,
    gender: "Male",
    bloodGroup: "AB+",
    department: "Dermatology",
    status: "Active",
    registration: "09 Mar 2026",
    lastVisit: "15 Mar 2026",
    color: "blue",
  },
  {
    id: "PAT-10236",
    name: "Rakesh Dutta",
    initials: "RD",
    age: 54,
    gender: "Male",
    bloodGroup: "A+",
    department: "General Medicine",
    status: "Active",
    registration: "08 Mar 2026",
    lastVisit: "14 Mar 2026",
    color: "teal",
  },
  {
    id: "PAT-10235",
    name: "Meera Sharma",
    initials: "MS",
    age: 42,
    gender: "Female",
    bloodGroup: "B+",
    department: "Cardiology",
    status: "Admitted",
    registration: "07 Mar 2026",
    lastVisit: "13 Mar 2026",
    color: "pink",
  },
  {
    id: "PAT-10234",
    name: "Rahul Verma",
    initials: "RV",
    age: 31,
    gender: "Male",
    bloodGroup: "O-",
    department: "Orthopedics",
    status: "Active",
    registration: "06 Mar 2026",
    lastVisit: "12 Mar 2026",
    color: "blue",
  },
];

/* =====================================================
   2. MAIN COMPONENT
===================================================== */
export default function AdminPatients() {
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("All");
  const [ageFilter, setAgeFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [viewMode, setViewMode] = useState("list");

  const rowsPerPage = 5;

  /* =====================================================
     3. PATIENT FILTERING
  ===================================================== */

  const filteredPatients = useMemo(() => {
    return PATIENTS.filter((patient) => {
      const searchMatch =
        patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        patient.id.toLowerCase().includes(searchTerm.toLowerCase());

      const departmentMatch =
        departmentFilter === "All" ||
        patient.department === departmentFilter;

      const statusMatch =
        statusFilter === "All" ||
        patient.status === statusFilter;

      const genderMatch =
        genderFilter === "All" ||
        patient.gender === genderFilter;

      const ageMatch =
        ageFilter === "All" ||
        (ageFilter === "Children" && patient.age < 13) ||
        (ageFilter === "Teens" && patient.age >= 13 && patient.age <= 19) ||
        (ageFilter === "Adults" && patient.age > 19);

      return (
        searchMatch &&
        departmentMatch &&
        statusMatch &&
        genderMatch &&
        ageMatch
      );
    });
  }, [
    searchTerm,
    departmentFilter,
    statusFilter,
    genderFilter,
    ageFilter,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPatients.length / rowsPerPage)
  );

  const visiblePatients = filteredPatients.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );


  const [ageChartPeriod, setAgeChartPeriod] = useState("week");
  const [activeAgeIndex, setActiveAgeIndex] = useState(null);

  const currentAgeData = AGE_CHART_DATA[ageChartPeriod];

  const ageChartSummary = useMemo(() => {
    const totals = {
      children: 0,
      teens: 0,
      adults: 0,
      total: 0,
    };

    currentAgeData.forEach((item) => {
      AGE_SERIES.forEach((series) => {
        totals[series.key] += item[series.key];
      });
    });

    totals.total =
      totals.children + totals.teens + totals.adults;

    return totals;
  }, [currentAgeData]);

  const ageChartMaxValue = useMemo(() => {
    return Math.max(
      ...currentAgeData.map((item) => {
        if (ageChartPeriod === "week") {
          return Math.max(item.children, item.teens, item.adults);
        }

        return item.children + item.teens + item.adults;
      })
    );
  }, [currentAgeData, ageChartPeriod]);

  const ageAxisStep = Math.max(
    1,
    Math.ceil(ageChartMaxValue / 4 / 10) * 10
  );
  const ageAxisMax = ageAxisStep * 4;
  const ageAxisTicks = [4, 3, 2, 1, 0].map(
    (tick) => tick * ageAxisStep
  );

  const activeAgePoint =
    activeAgeIndex !== null
      ? currentAgeData[activeAgeIndex]
      : null;

  const activeAgeTooltipLeft =
    activeAgeIndex !== null
      ? Math.min(
          84,
          Math.max(
            16,
            ((activeAgeIndex + 0.5) / currentAgeData.length) * 100
          )
        )
      : 50;

  const formatAgeAxisValue = (value) =>
    value >= 1000 ? `${value / 1000}K` : value;

  /* =====================================================
     4. HEADER + ANALYTICS
  ===================================================== */

  return (
    <div className="admin-patient-page">

      {/* PAGE HEADER */}

      {/* <header className="admin-patient-header">
        <div className="admin-patient-heading">
          <div className="admin-patient-heading-icon">
            <Users size={25} />
          </div>

          <div>
            <h1>Patient Directory</h1>
            <p>Manage, monitor and track hospital patients</p>
          </div>
        </div>

        <button className="admin-add-patient-btn">
          <UserPlus size={17} />
          Add New Patient
        </button>
      </header> */}

      {/* ANALYTICS WORKSPACE */}

      <section className="admin-patient-analytics">

        {/* KPI CARDS */}

        <div className="admin-kpi-grid">
          {KPI_CARDS.map((card) => {
            const Icon = card.icon;

            return (
              <article
                className={`admin-kpi-card admin-kpi-${card.type}`}
                key={card.id}
              >
                <div className="admin-kpi-top">
                  <div className="admin-kpi-icon">
                    <Icon size={15} />
                  </div>

                  <div className="admin-kpi-information">
                    <h2>{card.value}</h2>
                    <p>{card.title}</p>
                  </div>
                </div>

                <div className="admin-kpi-footer">
                  {card.change && (
                    <span className="admin-kpi-change">
                      <ArrowUpRight size={13} />
                      {card.change}
                    </span>
                  )}

                  <span>{card.subtitle}</span>
                </div>
              </article>
            );
          })}
        </div>

        {/* DEPARTMENT CHART */}

        <article className="admin-analytics-card admin-department-card">
          <div className="admin-analytics-header">
            <h3>Patient by Departments</h3>
            <button className="admin-icon-button">
              <MoreHorizontal size={19} />
            </button>
          </div>

          <div className="admin-department-content">

            <div className="admin-donut-wrapper">
              <div className="admin-donut-chart">
                <div className="admin-donut-center">
                  <span>All Patients</span>
                  <strong>8,340</strong>
                </div>
              </div>

              <span className="admin-donut-label admin-donut-label-1">25%</span>
              <span className="admin-donut-label admin-donut-label-2">18%</span>
              <span className="admin-donut-label admin-donut-label-3">16%</span>
              <span className="admin-donut-label admin-donut-label-4">19%</span>
              <span className="admin-donut-label admin-donut-label-5">11%</span>
              <span className="admin-donut-label admin-donut-label-6">11%</span>
            </div>

            <div className="admin-department-legend">
              {DEPARTMENT_DATA.map((department) => (
                <div
                  className="admin-department-legend-item"
                  key={department.name}
                >
                  <span
                    className="admin-department-dot"
                    style={{ background: department.color }}
                  />

                  <div className="admin-department-legend-info">
                    <span>{department.name}</span>
                    <strong>{department.patients}</strong>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </article>

        {/* AGE STAGES CHART */}

        <article className="admin-analytics-card admin-age-card">

          <div className="admin-analytics-header admin-age-header">
            <div className="admin-age-heading">
              <h3>Patient by Age</h3>

              <div className="admin-age-total-badge">
                <strong>
                  {ageChartSummary.total.toLocaleString("en-IN")}
                </strong>
                <span>Patients</span>
              </div>
            </div>

            <select
              className="admin-chart-period"
              value={ageChartPeriod}
              onChange={(e) => {
                setAgeChartPeriod(e.target.value);
                setActiveAgeIndex(null);
              }}
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
          </div>

          {/* LEGEND */}

          <div className="admin-age-overview">
            <span className="admin-age-overview-label">
              Age distribution
            </span>

            <div className="admin-age-legend">
              {AGE_SERIES.map((series) => (
                <span key={series.key}>
                  <i style={{ background: series.color }} />
                  {series.label}
                </span>
              ))}
            </div>
          </div>

          {/* CHART */}

          <div
            className={`admin-age-chart admin-age-chart-${ageChartPeriod}`}
            onMouseLeave={() => setActiveAgeIndex(null)}
          >
            <div className="admin-age-y-axis">
              {ageAxisTicks.map((value) => (
                <span key={value}>
                  {formatAgeAxisValue(value)}
                </span>
              ))}
            </div>

            <div className="admin-age-plot">
              <div className="admin-age-grid-lines">
                {[0, 1, 2, 3, 4].map((value) => (
                  <span key={value} />
                ))}
              </div>

              <div
                className={`admin-age-bars admin-age-bars-${ageChartPeriod}`}
                style={{
                  gridTemplateColumns: `repeat(${currentAgeData.length}, minmax(0, 1fr))`,
                }}
              >
                {currentAgeData.map((item, index) => {
                  const itemTotal =
                    item.children + item.teens + item.adults;

                  return (
                    <div
                      className={`admin-age-day ${
                        activeAgeIndex === index
                          ? "admin-age-day-active"
                          : ""
                      }`}
                      key={item.label}
                      tabIndex={0}
                      role="button"
                      aria-label={`${item.label}: Children ${item.children}, Teens ${item.teens}, Adults ${item.adults}, Total ${itemTotal}`}
                      onMouseEnter={() => setActiveAgeIndex(index)}
                      onFocus={() => setActiveAgeIndex(index)}
                      onBlur={() => setActiveAgeIndex(null)}
                    >
                      <span className="admin-age-active-column" />

                      <div className="admin-age-bar-area">
                        {ageChartPeriod === "week" ? (
                          <div className="admin-age-bar-group">
                            {AGE_SERIES.map((series) => (
                              <span
                                key={series.key}
                                className="admin-age-bar"
                                style={{
                                  height: `${(item[series.key] / ageAxisMax) * 100}%`,
                                  background: series.color,
                                }}
                              />
                            ))}
                          </div>
                        ) : (
                          <div
                            className="admin-age-stack"
                            style={{
                              height: `${(itemTotal / ageAxisMax) * 100}%`,
                            }}
                          >
                            {AGE_SERIES.map((series) => (
                              <span
                                key={series.key}
                                className="admin-age-stack-segment"
                                style={{
                                  height: `${(item[series.key] / itemTotal) * 100}%`,
                                  background: series.color,
                                }}
                              />
                            ))}
                          </div>
                        )}
                      </div>

                      <span className="admin-age-day-label">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* HOVER TOOLTIP */}

              {activeAgePoint && (
                <div
                  className="admin-age-tooltip"
                  style={{ left: `${activeAgeTooltipLeft}%` }}
                >
                  <strong className="admin-age-tooltip-title">
                    {activeAgePoint.label}
                    {ageChartPeriod === "week"
                      ? " · This Week"
                      : ageChartPeriod === "month"
                      ? " · This Month"
                      : " · This Year"}
                  </strong>

                  {AGE_SERIES.map((series) => (
                    <div
                      className="admin-age-tooltip-row"
                      key={series.key}
                    >
                      <span
                        className="admin-age-tooltip-dot"
                        style={{ background: series.color }}
                      />
                      <span>{series.label}</span>
                      <strong>
                        {activeAgePoint[series.key].toLocaleString("en-IN")}
                      </strong>
                    </div>
                  ))}

                  <div className="admin-age-tooltip-total">
                    <span>Total</span>
                    <strong>
                      {(
                        activeAgePoint.children +
                        activeAgePoint.teens +
                        activeAgePoint.adults
                      ).toLocaleString("en-IN")}
                    </strong>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* PERIOD SUMMARY CARDS */}

          <div className="admin-age-bottom-summary">
            <div className="admin-age-bottom-card admin-age-bottom-total">
              <span className="admin-age-bottom-indicator" />
              <div>
                <strong>
                  {ageChartSummary.total.toLocaleString("en-IN")}
                </strong>
                <span>Total Patients</span>
              </div>
            </div>

            {[...AGE_SERIES].reverse().map((series) => (
              <div
                className="admin-age-bottom-card"
                key={series.key}
              >
                <span
                  className="admin-age-bottom-indicator"
                  style={{ background: series.color }}
                />
                <div>
                  <strong>
                    {ageChartSummary[series.key].toLocaleString("en-IN")}
                  </strong>
                  <span>{series.label}</span>
                </div>
              </div>
            ))}
          </div>

        </article>

      </section>

      {/* =================================================
          5. PATIENT DIRECTORY WORKSPACE
      ================================================= */}

      <section className="admin-patient-workspace">

        {/* DIRECTORY HEADER / TABS */}

        {/* <div className="admin-directory-header">
          <div className="admin-directory-title">
            <Users size={21} />
            <h2>All Patients</h2>
            <span>(8,340)</span>
          </div>

          <div className="admin-directory-header-right">
            <span className="admin-record-count">
              Showing {visiblePatients.length} of {filteredPatients.length}
            </span>

            <div className="admin-view-toggle">
              <button
                className={viewMode === "list" ? "admin-view-active" : ""}
                onClick={() => setViewMode("list")}
                aria-label="List view"
              >
                <List size={19} />
              </button>

              <button
                className={viewMode === "grid" ? "admin-view-active" : ""}
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
              >
                <LayoutGrid size={18} />
              </button>
            </div>
          </div>
        </div> */}

        {/* FILTERS */}

        <div className="admin-patient-filters">

          <div className="admin-patient-search">
            <Search size={17} />
            <input
              type="text"
              placeholder="Search by Name, PID, Phone..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
            />
          </div>

          <select
            value={departmentFilter}
            onChange={(e) => {
              setDepartmentFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">Department</option>
            {DEPARTMENT_DATA.map((item) => (
              <option value={item.name} key={item.name}>
                {item.name}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">Status</option>
            <option value="Active">Active</option>
            <option value="Admitted">Admitted</option>
            <option value="Discharged">Discharged</option>
          </select>

          <select
            value={genderFilter}
            onChange={(e) => {
              setGenderFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>

          <select
            value={ageFilter}
            onChange={(e) => {
              setAgeFilter(e.target.value);
              setCurrentPage(1);
            }}
          >
            <option value="All">Age Group</option>
            <option value="Children">Children</option>
            <option value="Teens">Teens</option>
            <option value="Adults">Adults</option>
          </select>

          <button className="admin-date-filter">
            <CalendarDays size={16} />
            Registration Date
            <ChevronDown size={14} />
          </button>

          <button
            className="admin-clear-filters"
            onClick={() => {
              setSearchTerm("");
              setDepartmentFilter("All");
              setStatusFilter("All");
              setGenderFilter("All");
              setAgeFilter("All");
              setCurrentPage(1);
            }}
          >
            Clear
          </button>

          <button className="admin-filter-button">
            <Filter size={16} />
            Filter
          </button>

        </div>

        {/* =================================================
            6. PATIENT LIST / GRID
        ================================================= */}

        <div
          className={`admin-patient-list ${viewMode === "grid" ? "admin-patient-grid-mode" : ""
            }`}
        >

          {visiblePatients.length > 0 ? (
            visiblePatients.map((patient) => (
              <article
                className="admin-patient-row"
                key={patient.id}
              >

                {/* PATIENT IDENTITY */}

                <div className="admin-patient-identity">
                  <div className={`admin-patient-avatar admin-avatar-${patient.color}`}>
                    {patient.initials}
                  </div>

                  <div className="admin-patient-name">
                    <strong>{patient.name}</strong>
                    <span>PID: {patient.id}</span>
                  </div>
                </div>

                {/* GENDER + AGE */}

                <div className="admin-patient-demographic">
                  {patient.gender === "Male" ? (
                    <Mars size={17} className="admin-gender-male" />
                  ) : (
                    <Venus size={17} className="admin-gender-female" />
                  )}

                  <div>
                    <strong>{patient.gender}</strong>
                    <span>{patient.age} Years</span>
                  </div>
                </div>

                {/* BLOOD GROUP */}

                <div className="admin-patient-blood">
                  <Droplet size={17} />
                  <strong>{patient.bloodGroup}</strong>
                </div>

                {/* DEPARTMENT */}

                <div className="admin-patient-department">
                  <Stethoscope size={17} />
                  <span>{patient.department}</span>
                </div>

                {/* STATUS */}

                <div className="admin-patient-status">
                  <span
                    className={`admin-status-badge admin-status-${patient.status.toLowerCase()}`}
                  >
                    {patient.status}
                  </span>
                </div>

                {/* VISIT DETAILS */}

                <div className="admin-patient-dates">
                  <CalendarDays size={17} />

                  <div>
                    <strong>Reg: {patient.registration}</strong>
                    <span>
                      {patient.status === "Admitted"
                        ? `Admitted: ${patient.lastVisit}`
                        : `Last Visit: ${patient.lastVisit}`}
                    </span>
                  </div>
                </div>

                {/* ROW ACTIONS */}

                <div className="admin-patient-actions">
                  <button
                    title="View patient"
                    onClick={() => setSelectedPatient(patient)}
                  >
                    <Eye size={17} />
                  </button>

                  <button title="Medical records">
                    <ClipboardList size={17} />
                  </button>

                  <button title="Appointments">
                    <CalendarDays size={17} />
                  </button>

                  <button title="More options">
                    <MoreHorizontal size={18} />
                  </button>
                </div>

              </article>
            ))
          ) : (
            <div className="admin-patient-empty">
              <Users size={30} />
              <strong>No patients found</strong>
              <span>Try changing your search or filters.</span>
            </div>
          )}

        </div>

        {/* =================================================
            7. PAGINATION
        ================================================= */}

        <div className="admin-patient-pagination">
          <span>
            Showing {filteredPatients.length > 0
              ? (currentPage - 1) * rowsPerPage + 1
              : 0}
            {" - "}
            {Math.min(currentPage * rowsPerPage, filteredPatients.length)}
            {" of "}
            {filteredPatients.length} patients
          </span>

          <div className="admin-pagination-controls">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((page) => page - 1)}
            >
              <ChevronLeft size={17} />
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  className={
                    currentPage === page ? "admin-page-active" : ""
                  }
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              )
            )}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((page) => page + 1)}
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>

      </section>

      {/* =================================================
          8. CONDITIONAL PATIENT DETAILS PANEL
      ================================================= */}

      {selectedPatient && (
        <div
          className="admin-patient-modal-overlay"
          onClick={() => setSelectedPatient(null)}
        >
          <aside
            className="admin-patient-details-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="admin-details-header">
              <div>
                <span>Patient Profile</span>
                <h2>Patient Details</h2>
              </div>

              <button onClick={() => setSelectedPatient(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="admin-details-identity">
              <div className="admin-details-avatar">
                {selectedPatient.initials}
              </div>

              <h3>{selectedPatient.name}</h3>
              <span>{selectedPatient.id}</span>

              <span
                className={`admin-status-badge admin-status-${selectedPatient.status.toLowerCase()}`}
              >
                {selectedPatient.status}
              </span>
            </div>

            <div className="admin-details-information">
              <div>
                <span>Age</span>
                <strong>{selectedPatient.age} Years</strong>
              </div>

              <div>
                <span>Gender</span>
                <strong>{selectedPatient.gender}</strong>
              </div>

              <div>
                <span>Blood Group</span>
                <strong>{selectedPatient.bloodGroup}</strong>
              </div>

              <div>
                <span>Department</span>
                <strong>{selectedPatient.department}</strong>
              </div>

              <div>
                <span>Registration Date</span>
                <strong>{selectedPatient.registration}</strong>
              </div>

              <div>
                <span>Last Visit</span>
                <strong>{selectedPatient.lastVisit}</strong>
              </div>
            </div>

            <button className="admin-details-full-profile">
              View Full Patient Profile
              <ArrowUpRight size={17} />
            </button>

          </aside>
        </div>
      )}

    </div>
  );
}