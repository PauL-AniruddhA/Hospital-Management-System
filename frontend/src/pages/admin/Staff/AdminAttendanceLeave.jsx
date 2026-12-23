import React, { useMemo, useState } from "react";
import {
  Search,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  SlidersHorizontal,
  Eye,
  Edit3,
  CircleCheck,
  CircleX,
} from "lucide-react";

import "../../../styles/Admin/Staff/Admin-AttendanceLeave.css";

/* =====================================================
   MOCK DATA
   Replace these arrays/constants with API responses later.
   `photo` is optional – if it is missing or fails to load,
   the avatar falls back to the initials.
===================================================== */

const TOTAL_EMPLOYEES = 2420;

const ATTENDANCE_SUMMARY = { growth: "8.5%" };

const DEPARTMENTS = ["All Departments", "Design", "Management", "IT", "HR"];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// Short names exactly as shown in the design (Tues / Thurs)
const WEEKDAYS = ["Sun", "Mon", "Tues", "Wed", "Thurs", "Fri", "Sat"];

const LEAVE_APPLICATIONS = [
  {
    id: "LA-201", name: "Md. Shanto Miah", role: "Sr. UX Designer", type: "Sick",
    applied: "Feb 10 2026", period: "Feb 15 - 17", days: "03", status: "Pending",
    department: "Design", avatar: "SM", color: "blue", photo: "",
  },
  {
    id: "LA-198", name: "Ayesha Rahman", role: "Business Analytics", type: "Casual",
    applied: "Mar 15 2026", period: "Feb 09", days: "01", status: "Pending",
    department: "Management", avatar: "AR", color: "pink", photo: "",
  },
  {
    id: "LA-195", name: "Rohit Chaudhury", role: "Project Manager", type: "Casual",
    applied: "Apr 20 2026", period: "Feb 12 (AM)", days: "0.5", status: "Approved",
    department: "Management", avatar: "RC", color: "orange", photo: "",
  },
  {
    id: "LA-194", name: "Fatima Noor", role: "Software Engineer", type: "Paternity",
    applied: "May 25 2026", period: "Feb 10", days: "01", status: "Approved",
    department: "IT", avatar: "FN", color: "purple", photo :"",
  },
  {
    id: "LA-193", name: "Zahid Khan", role: "Jr. ux designer", type: "Sick",
    applied: "Jun 30 2026", period: "Feb 11", days: "01", status: "Approved",
    department: "Design", avatar: "ZK", color: "green", photo: "",
  },
  {
    id: "LA-192", name: "Nabila Sultana", role: "UX Designer", type: "Casual",
    applied: "Jul 10 2026", period: "Feb 12", days: "01", status: "Approved",
    department: "Design", avatar: "NS", color: "pink", photo: "",
  },
  {
    id: "LA-191", name: "Tariq Rahman", role: "UX Designer", type: "Casual",
    applied: "Aug 15 2026", period: "Feb 13", days: "01", status: "Rejected",
    department: "IT", avatar: "TR", color: "blue", photo: "",
  },
  {
    id: "LA-190", name: "Shamima Begum", role: "UX Designer", type: "Casual",
    applied: "Sep 22 2026", period: "Feb 14", days: "01", status: "Rejected",
    department: "HR", avatar: "SB", color: "orange", photo: "",
  },
];

const ATTENDANCE_BASE_RECORDS = [
  {
    id: "AT-201", name: "Md. Shanto Miah", role: "Sr. UX Designer", department: "Design",
    date: "Feb 12 2026", checkIn: "09:00 AM", checkOut: "05:00 PM", hours: "08:00",
    status: "Present", avatar: "SM", color: "blue", photo: "",
  },
  {
    id: "AT-198", name: "Ayesha Rahman", role: "Business Analytics", department: "Management",
    date: "Feb 12 2026", checkIn: "09:25 AM", checkOut: "05:10 PM", hours: "07:45",
    status: "Late", avatar: "AR", color: "pink", photo: "",
  },
  {
    id: "AT-195", name: "Rohit Chaudhury", role: "Project Manager", department: "Management",
    date: "Feb 12 2026", checkIn: "08:55 AM", checkOut: "05:30 PM", hours: "08:35",
    status: "Present", avatar: "RC", color: "orange", photo: "",
  },
  {
    id: "AT-194", name: "Fatima Noor", role: "Software Engineer", department: "IT",
    date: "Feb 12 2026", checkIn: "--", checkOut: "--", hours: "--",
    status: "Absent", avatar: "FN", color: "purple", photo: "",
  },
  {
    id: "AT-193", name: "Zahid Khan", role: "Jr. ux designer", department: "Design",
    date: "Feb 12 2026", checkIn: "09:05 AM", checkOut: "--", hours: "04:00",
    status: "Remote", avatar: "ZK", color: "green", photo: "",
  },
  {
    id: "AT-192", name: "Nabila Sultana", role: "UX Designer", department: "Design",
    date: "Feb 12 2026", checkIn: "08:50 AM", checkOut: "05:00 PM", hours: "08:10",
    status: "Present", avatar: "NS", color: "pink", photo: "",
  },
];

const ATTENDANCE_DATES = [
  "2026-11-22",
  "2026-11-23",
  "2026-11-24",
  "2026-11-25",
  "2026-11-26",
  "2026-11-27",
  "2026-11-28",
];

const ATTENDANCE_RECORDS = ATTENDANCE_DATES.flatMap((dateKey) => {
  const [year, month, day] = dateKey.split("-").map(Number);
  const dateLabel = new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

  return ATTENDANCE_BASE_RECORDS.map((record) => ({
    ...record,
    dateKey,
    date: dateLabel,
  }));
});

const ATTENDANCE_SUMMARIES = {
  "2026-11-22": { present: 72, absent: 18, late: 10 },
  "2026-11-23": { present: 78, absent: 14, late: 8 },
  "2026-11-24": { present: 65, absent: 20, late: 15 },
  "2026-11-25": { present: 75, absent: 20, late: 5 },
  "2026-11-26": { present: 68, absent: 18, late: 14 },
  "2026-11-27": { present: 80, absent: 12, late: 8 },
  "2026-11-28": { present: 75, absent: 20, late: 5 },
};


const LEAVE_REQUESTS = [
  {
    id: "AI-241217-01", name: "Md. Shanto Miah", role: "UX Designer", type: "Casual",
    dates: "Feb 12 - 14", days: "02 Days", status: "Approved",
    avatar: "SM", color: "blue", photo: "",
  },
  {
    id: "AI-241217-02", name: "Tanvir Rayhan", role: "UX Designer", type: "Casual",
    dates: "Feb 12 - 14", days: "02 Days", status: "Approved",
    avatar: "TR", color: "green", photo: "",
  },
  {
    id: "AI-241217-03", name: "Md. Shanto Miah", role: "UX Designer", type: "Casual",
    dates: "Feb 12 - 14", days: "02 Days", status: "Approved",
    avatar: "SM", color: "blue", photo: "",
  },
  {
    id: "AI-241217-04", name: "Md. Shanto Miah", role: "UX Designer", type: "Casual",
    dates: "Feb 12 - 14", days: "02 Days", status: "Approved",
    avatar: "SM", color: "orange", photo: "",
  },
  {
    id: "AI-241217-05", name: "Md. Shanto Miah", role: "UX Designer", type: "Casual",
    dates: "Feb 12 - 14", days: "02 Days", status: "Approved",
    avatar: "SM", color: "pink", photo: "",
  },
  {
    id: "AI-241217-06", name: "Ayesha Rahman", role: "Business Analyst", type: "Sick",
    dates: "Feb 16 - 17", days: "02 Days", status: "Pending",
    avatar: "AR", color: "pink", photo: "",
  },
  {
    id: "AI-241217-07", name: "Fatima Noor", role: "Software Engineer", type: "Casual",
    dates: "Feb 18", days: "01 Day", status: "Pending",
    avatar: "FN", color: "purple", photo: "",
  },
];

/* =====================================================
   HELPERS
===================================================== */

const DONUT = { size: 120, radius: 47, stroke: 10, gap: 3, start: -100 };

function buildDonut(items) {
  const circumference = 2 * Math.PI * DONUT.radius;
  let travelled = 0;

  return items.map((item) => {
    const length = (item.value / 100) * circumference;
    const dash = Math.max(length - DONUT.stroke - DONUT.gap, 0.01);
    const segment = {
      key: item.label,
      color: item.color,
      dash,
      circumference,
      offset: -(travelled + (DONUT.stroke + DONUT.gap) / 2),
    };
    travelled += length;
    return segment;
  });
}

const formatToolbarDate = (date) =>
  `${String(date.getDate()).padStart(2, "0")} ${MONTHS[date.getMonth()].slice(
    0,
    3
  )} ${date.getFullYear()}`;

// Photo avatar with initials fallback
function Avatar({ person }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`al-avatar al-avatar-${person.color}`}>
      {person.photo && !failed ? (
        <img
          src={person.photo}
          alt={person.name}
          onError={() => setFailed(true)}
        />
      ) : (
        person.avatar
      )}
    </div>
  );
}


export default function AttendanceLeave() {
  // -----------------------------------------
  // STATE
  // -----------------------------------------

  const [employees, setEmployees] = useState(LEAVE_APPLICATIONS);

  const [activeTab, setActiveTab] = useState("Leave Requisition");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [statusFilter, setStatusFilter] = useState("All");
  const [requestType, setRequestType] = useState("Approved");

  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const [showMonthPicker, setShowMonthPicker] = useState(false);

  // -----------------------------------------
  // CALENDAR + SELECTED-DATE DATA
  // -----------------------------------------

  const calendarYear = selectedDate.getFullYear();
  const calendarMonth = selectedDate.getMonth();

  const selectedDateKey = [
    calendarYear,
    String(calendarMonth + 1).padStart(2, "0"),
    String(selectedDate.getDate()).padStart(2, "0"),
  ].join("-");

  // Show the calendar week (Sunday-Saturday). The selected date
  // keeps its natural weekday position instead of being centered.
  const weekStart = new Date(
    calendarYear,
    calendarMonth,
    selectedDate.getDate() - selectedDate.getDay()
  );

  const weekDates = Array.from({ length: 7 }, (_, index) =>
    new Date(
      weekStart.getFullYear(),
      weekStart.getMonth(),
      weekStart.getDate() + index
    )
  );

  const todayKey = [
    new Date().getFullYear(),
    String(new Date().getMonth() + 1).padStart(2, "0"),
    String(new Date().getDate()).padStart(2, "0"),
  ].join("-");

  const selectedSummary = ATTENDANCE_SUMMARIES[selectedDateKey] || {
    present: 0,
    absent: 0,
    late: 0,
  };

  const attendanceOverview = [
    {
      label: "Present Employee",
      count: Math.round((TOTAL_EMPLOYEES * selectedSummary.present) / 100),
      value: selectedSummary.present,
      color: "present",
    },
    {
      label: "Absent Employee",
      count: Math.round((TOTAL_EMPLOYEES * selectedSummary.absent) / 100),
      value: selectedSummary.absent,
      color: "absent",
    },
    {
      label: "Late Arrivals",
      count: Math.round((TOTAL_EMPLOYEES * selectedSummary.late) / 100),
      value: selectedSummary.late,
      color: "late",
    },
  ];

  const donutSegments = useMemo(
    () => buildDonut(attendanceOverview),
    [selectedDateKey]
  );

  // -----------------------------------------
  // FILTERED TABLE DATA
  // -----------------------------------------

  const filteredRows = useMemo(() => {
    const source =
      activeTab === "Attendance"
        ? ATTENDANCE_RECORDS.filter((record) => record.dateKey === selectedDateKey)
        : employees;

    return source.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.id.toLowerCase().includes(search.toLowerCase());

      const matchesDepartment =
        department === "All Departments" || item.department === department;

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesDepartment && matchesStatus;
    });
  }, [activeTab, employees, search, department, statusFilter, selectedDateKey]);

  // -----------------------------------------
  // LEAVE REQUEST FILTERING
  // -----------------------------------------

  const filteredRequests = LEAVE_REQUESTS.filter(
    (request) => request.status === requestType
  );

  const approvedCount = LEAVE_REQUESTS.filter(
    (request) => request.status === "Approved"
  ).length;

  const pendingCount = LEAVE_REQUESTS.filter(
    (request) => request.status === "Pending"
  ).length;

  // -----------------------------------------
  // HANDLERS
  // -----------------------------------------

  const changeTab = (tab) => {
    setActiveTab(tab);
    setStatusFilter("All"); // status options differ per tab
  };

  const changeCalendarWeek = (direction) => {
    setSelectedDate((currentDate) =>
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth(),
        currentDate.getDate() + direction * 7
      )
    );
  };

  const changePickerYear = (direction) => {
    setSelectedDate((currentDate) => {
      const nextYear = currentDate.getFullYear() + direction;
      const month = currentDate.getMonth();
      const lastDay = new Date(nextYear, month + 1, 0).getDate();

      return new Date(
        nextYear,
        month,
        Math.min(currentDate.getDate(), lastDay)
      );
    });
  };

  const selectCalendarMonth = (monthIndex) => {
    setSelectedDate((currentDate) => {
      const year = currentDate.getFullYear();
      const lastDay = new Date(year, monthIndex + 1, 0).getDate();

      return new Date(
        year,
        monthIndex,
        Math.min(currentDate.getDate(), lastDay)
      );
    });
    setShowMonthPicker(false);
  };

  const handleAction = (action, employee) => {
    if (action === "Approve" || action === "Reject") {
      setEmployees((previous) =>
        previous.map((item) =>
          item.id === employee.id
            ? { ...item, status: action === "Approve" ? "Approved" : "Rejected" }
            : item
        )
      );
      return;
    }

    if (action === "View") {
      window.alert(`Viewing application: ${employee.id}`);
    }

    if (action === "Edit") {
      window.alert(`Editing application: ${employee.id}`);
    }
  };

  const isoDate = selectedDateKey;

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <main className="al-dashboard">
      {/* =====================================
          LEFT MAIN WORKSPACE
      ===================================== */}

      <div className="al-main-column">
        {/* TOP OVERVIEW */}

        <div className="al-top-overview">
          {/* TOTAL EMPLOYEE */}

          <section className="al-card al-summary-card">
            <div className="al-card-heading">
              <div>
                <span className="al-eyebrow">Total Employee</span>

                <div className="al-total-number">{TOTAL_EMPLOYEES}</div>

              </div>
                <span className="al-growth">
                  +{ATTENDANCE_SUMMARY.growth} from last month
                </span>
              {/* <button className="al-outline-btn">View Details</button> */}
            </div>

            <div className="al-attendance-progress">
              <span className="al-small-label">Employee Attendance · {formatToolbarDate(selectedDate)}</span>

              <div className="al-progress-track">
                <div
                  className="al-progress-present"
                  style={{ width: `${selectedSummary.present}%` }}
                />
                <div
                  className="al-progress-absent"
                  style={{ width: `${selectedSummary.absent + selectedSummary.late}%` }}
                />
              </div>

              <div className="al-progress-legend">
                <span>
                  <i className="al-dot blue-dot" />
                  Present <b>{selectedSummary.present}%</b>
                </span>

                <span>
                  <i className="al-dot blue-dot" />
                  Leave &amp; Absence <b>{selectedSummary.absent + selectedSummary.late}%</b>
                </span>
              </div>
            </div>
          </section>

          {/* ATTENDANCE OVERVIEW */}

          <section className="al-card al-overview-card">
            <div className="al-overview-heading">
              <h3>Attendance Overview</h3>

              <button className="al-select-btn" type="button">
                {formatToolbarDate(selectedDate)}
              </button>
            </div>

            <div className="al-overview-content">
              <div className="al-donut">
                <svg
                  viewBox={`0 0 ${DONUT.size} ${DONUT.size}`}
                  className="al-donut-svg"
                  aria-hidden="true"
                >
                  {donutSegments.map((segment) => (
                    <circle
                      key={segment.key}
                      className={`al-donut-seg ${segment.color}`}
                      cx={DONUT.size / 2}
                      cy={DONUT.size / 2}
                      r={DONUT.radius}
                      strokeWidth={DONUT.stroke}
                      strokeDasharray={`${segment.dash} ${
                        segment.circumference - segment.dash
                      }`}
                      strokeDashoffset={segment.offset}
                      transform={`rotate(${DONUT.start} ${DONUT.size / 2} ${
                        DONUT.size / 2
                      })`}
                    />
                  ))}
                </svg>

                <div className="al-donut-inner">
                  <span>Total Employee</span>
                  <strong>{TOTAL_EMPLOYEES}</strong>
                </div>
              </div>

              <div className="al-attendance-breakdown">
                {attendanceOverview.map((item) => (
                  <div
                    className={`al-breakdown-item ${item.color}`}
                    key={item.label}
                  >
                    <div>
                      <strong>{item.label}</strong>
                      <span>{item.count.toLocaleString("en-IN")} Employee</span>
                    </div>

                    <span className={`al-breakdown-value ${item.color}`}>
                      {String(item.value).padStart(2, "0")}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* =====================================
            ATTENDANCE / LEAVE TABLE
        ===================================== */}

        <section className="al-main-section">
          {/* TOOLBAR */}

          <div className="al-toolbar">
            <div className="al-main-tabs">
              <button
                className={activeTab === "Leave Requisition" ? "active" : ""}
                onClick={() => changeTab("Leave Requisition")}
              >
                Leave Requisition
              </button>
              
              <button
                className={activeTab === "Attendance" ? "active" : ""}
                onClick={() => changeTab("Attendance")}
              >
                Attendance
              </button>

            </div>

            <div className="al-toolbar-controls">
              <div className="al-search-box">
                <Search size={15} />
                <input
                  placeholder="Search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="al-select-wrapper al-department">
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                >
                  {DEPARTMENTS.map((item, index) => (
                    <option key={item} value={item}>
                      {index === 0 ? "Department" : item}
                    </option>
                  ))}
                </select>
                <ChevronDown size={13} />
              </div>

              <label className="al-date-control">
                <CalendarDays size={14} />
                <span>{formatToolbarDate(selectedDate)}</span>

                <input
                  type="date"
                  value={isoDate}
                  onChange={(e) => {
                    if (e.target.value) {
                      setSelectedDate(new Date(`${e.target.value}T12:00:00`));
                    }
                  }}
                />
              </label>

              <div className="al-select-wrapper al-filter-wrapper">
                <SlidersHorizontal size={14} />

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">Filters</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                  {activeTab === "Attendance" && (
                    <>
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                      <option value="Late">Late</option>
                      <option value="Remote">Remote</option>
                    </>
                  )}
                </select>
              </div>
            </div>
          </div>

          {/* TABLE */}

          <div className="al-card al-table-card">
            <div className="al-table-scroll">
              <table className="al-table">
                <thead>
                  {activeTab === "Leave Requisition" ? (
                    <tr>
                      <th>Appli. ID</th>
                      <th>Employee Name &amp; Photo</th>
                      <th>Leave Type</th>
                      <th>Applied Date</th>
                      <th>Leave Period</th>
                      <th>Days</th>
                      <th>Status</th>
                      <th className="al-th-center">Action</th>
                    </tr>
                  ) : (
                    <tr>
                      <th>Employee ID</th>
                      <th>Employee Name &amp; Photo</th>
                      <th>Department</th>
                      <th>Check In</th>
                      <th>Check Out</th>
                      <th>Work Hours</th>
                      <th>Status</th>
                      <th className="al-th-center">Action</th>
                    </tr>
                  )}
                </thead>

                <tbody>
                  {filteredRows.map((employee) => (
                    <tr key={employee.id}>
                      <td className="al-id">#{employee.id}</td>

                      <td>
                        <div className="al-table-person">
                          <Avatar person={employee} />

                          <div>
                            <strong>{employee.name}</strong>
                            <span>{employee.role}</span>
                          </div>
                        </div>
                      </td>

                      {activeTab === "Leave Requisition" ? (
                        <>
                          <td>{employee.type}</td>
                          <td>{employee.applied}</td>
                          <td>{employee.period}</td>
                          <td>{employee.days}</td>
                        </>
                      ) : (
                        <>
                          <td>{employee.department}</td>
                          <td>{employee.checkIn}</td>
                          <td>{employee.checkOut}</td>
                          <td>{employee.hours}</td>
                        </>
                      )}

                      <td>
                        <span
                          className={`al-status al-status-${employee.status.toLowerCase()}`}
                        >
                          {employee.status}
                        </span>
                      </td>

                      <td>
                        <div className="al-action-buttons">
                          {activeTab === "Leave Requisition" &&
                            employee.status === "Pending" && (
                              <>
                                <button
                                  title="Approve"
                                  onClick={() => handleAction("Approve", employee)}
                                >
                                  <CircleCheck size={15} />
                                </button>

                                <button
                                  title="Reject"
                                  onClick={() => handleAction("Reject", employee)}
                                >
                                  <CircleX size={15} />
                                </button>
                              </>
                            )}

                          <button
                            title="View"
                            onClick={() => handleAction("View", employee)}
                          >
                            <Eye size={15} />
                          </button>

                          {activeTab === "Leave Requisition" && (
                            <button
                              title="Edit"
                              onClick={() => handleAction("Edit", employee)}
                            >
                              <Edit3 size={14} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {filteredRows.length === 0 && (
                <div className="al-empty-state">No records found.</div>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* =====================================
          RIGHT SIDEBAR
      ===================================== */}

      <aside className="al-sidebar">
        <section className="al-card al-right-card">
          {/* SEVEN-DAY CALENDAR */}

          <div className="al-calendar-section">
            <div className="al-calendar-heading">
              <h3>
                {MONTHS[calendarMonth]}
                <button
                  type="button"
                  className="al-calendar-year"
                  onClick={() => setShowMonthPicker((previous) => !previous)}
                  aria-expanded={showMonthPicker}
                  aria-label="Choose month and year"
                >
                  {calendarYear}
                </button>
              </h3>

              <div className="al-calendar-navigation">
                <button
                  type="button"
                  onClick={() => changeCalendarWeek(-1)}
                  aria-label="Previous week"
                >
                  <ChevronLeft size={15} />
                </button>

                <button
                  type="button"
                  onClick={() => changeCalendarWeek(1)}
                  aria-label="Next week"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>

            {showMonthPicker && (
              <div className="al-month-picker">
                <div className="al-picker-year">
                  <button
                    type="button"
                    onClick={() => changePickerYear(-1)}
                    aria-label="Previous year"
                  >
                    <ChevronLeft size={15} />
                  </button>

                  <strong>{calendarYear}</strong>

                  <button
                    type="button"
                    onClick={() => changePickerYear(1)}
                    aria-label="Next year"
                  >
                    <ChevronRight size={15} />
                  </button>
                </div>

                <div className="al-month-grid">
                  {MONTHS.map((monthName, index) => (
                    <button
                      type="button"
                      key={monthName}
                      className={calendarMonth === index ? "active" : ""}
                      onClick={() => selectCalendarMonth(index)}
                    >
                      {monthName.slice(0, 3)}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="al-calendar-week">
              {weekDates.map((date) => {
                const dateKey = [
                  date.getFullYear(),
                  String(date.getMonth() + 1).padStart(2, "0"),
                  String(date.getDate()).padStart(2, "0"),
                ].join("-");
                const isSelected = dateKey === selectedDateKey;
                const isToday = dateKey === todayKey;

                return (
                  <button
                    type="button"
                    key={dateKey}
                    className={`al-week-day ${isToday ? "today" : ""} ${isSelected ? "selected" : ""}`}
                    onClick={() => setSelectedDate(date)}
                    aria-pressed={isSelected}
                    aria-current={isToday ? "date" : undefined}
                  >
                    <span className="al-week-name">
                      {WEEKDAYS[date.getDay()]}
                    </span>

                    <strong className="al-week-number">
                      {String(date.getDate()).padStart(2, "0")}
                    </strong>
                  </button>
                );
              })}
            </div>
          </div>

          {/* LEAVE REQUESTS */}

          <div className="al-leave-heading">
            <h3>Leave Requests</h3>
          </div>

          <div className="al-request-tabs">
            <button
              className={requestType === "Approved" ? "active" : ""}
              onClick={() => setRequestType("Approved")}
            >
              Approved Requests
              <span className="approved-count">{approvedCount}</span>
            </button>

            <button
              className={requestType === "Pending" ? "active" : ""}
              onClick={() => setRequestType("Pending")}
            >
              Pending Requests
              <span className="pending-count">{pendingCount}</span>
            </button>
          </div>

          <div className="al-request-list">
            {filteredRequests.map((request) => (
              <article className="al-request-card" key={request.id}>
                <div className="al-request-top">
                  <div className="al-request-person">
                    <Avatar person={request} />

                    <div>
                      <strong>{request.name}</strong>
                      <span>
                        {request.role}({request.id})
                      </span>
                    </div>
                  </div>

                  <div className="al-request-status">
                    <span>Status</span>
                    <strong
                      className={`al-request-status-${request.status.toLowerCase()}`}
                    >
                      {request.status}
                    </strong>
                  </div>
                </div>

                <div className="al-request-divider" />

                <div className="al-request-bottom">
                  <div>
                    <span>Leave Type</span>
                    <strong>{request.type}</strong>
                  </div>

                  <div>
                    <span>Dates &amp; Durations</span>
                    <strong>
                      {request.dates} ({request.days})
                    </strong>
                  </div>
                </div>
              </article>
            ))}

            {filteredRequests.length === 0 && (
              <div className="al-empty-state">
                No {requestType.toLowerCase()} leave requests.
              </div>
            )}
          </div>
        </section>
      </aside>
    </main>
  );
}