
import React, { useMemo, useState } from "react";

import {
  Layers3,
  Star,
  UserRound,
  AlertCircle,
  CheckCircle2,
  Archive,
  Search,
  ChevronDown,
  List,
  LayoutGrid,
  Headset,
  Plus,
  Download,
  MoreHorizontal,
  Clock3,
  Ticket,
  FolderOpen,
  Users,
  X,
  CalendarDays,
  Building2,
  Flag,
  Check,
  ArrowUpRight,
} from "lucide-react";

import "../../../styles/Admin/Command_Center/Admin-SupportTickets.css";

/* =========================================================
   MOCK TICKET DATA
========================================================= */

const INITIAL_TICKETS = [
  {
    id: "TK-0278",
    subject: "AC in OPD not working",
    requester: "Aniruddha Paul",
    requesterType: "Patient",
    department: "Facilities",
    priority: "High",
    status: "Open",
    assignedTo: "R. Das",
    created: "Nov 20, 2026, 10:24 AM",
    updated: "Nov 20, 2026, 02:10 PM",
    important: true,
    assignedToMe: true,
    archived: false,
  },
  {
    id: "TK-0277",
    subject: "Delay in lab report delivery",
    requester: "Megha Sen",
    requesterType: "Patient",
    department: "Laboratory",
    priority: "High",
    status: "In Progress",
    assignedTo: "P. Barua",
    created: "Nov 20, 2026, 09:18 AM",
    updated: "Nov 20, 2026, 01:36 PM",
    important: true,
    assignedToMe: false,
    archived: false,
  },
  {
    id: "TK-0276",
    subject: "Incorrect billing amount",
    requester: "Subham Gogoi",
    requesterType: "Patient",
    department: "Billing",
    priority: "Medium",
    status: "Pending",
    assignedTo: "A. Kalita",
    created: "Nov 19, 2026, 05:40 PM",
    updated: "Nov 20, 2026, 11:20 AM",
    important: false,
    assignedToMe: false,
    archived: false,
  },
  {
    id: "TK-0275",
    subject: "Medicine not available",
    requester: "Riya Dutta",
    requesterType: "Patient",
    department: "Pharmacy",
    priority: "High",
    status: "Open",
    assignedTo: "N. Sharma",
    created: "Nov 19, 2026, 04:12 PM",
    updated: "Nov 19, 2026, 06:30 PM",
    important: true,
    assignedToMe: false,
    archived: false,
  },
  {
    id: "TK-0274",
    subject: "Room cleaning and hygiene issue",
    requester: "Biblab Kalita",
    requesterType: "Visitor",
    department: "Housekeeping",
    priority: "Medium",
    status: "In Progress",
    assignedTo: "M. Devi",
    created: "Nov 19, 2026, 11:02 AM",
    updated: "Nov 20, 2026, 09:15 AM",
    important: false,
    assignedToMe: false,
    archived: false,
  },
  {
    id: "TK-0273",
    subject: "Doctor appointment reschedule",
    requester: "Priya Roy",
    requesterType: "Patient",
    department: "OPD / Consultation",
    priority: "Low",
    status: "Resolved",
    assignedTo: "S. Ahmed",
    created: "Nov 18, 2026, 03:49 AM",
    updated: "Nov 19, 2026, 10:12 AM",
    important: false,
    assignedToMe: false,
    archived: false,
  },
  {
    id: "TK-0272",
    subject: "Staff behavior concern",
    requester: "Arup Thakur",
    requesterType: "Patient",
    department: "General",
    priority: "High",
    status: "Pending",
    assignedTo: "K. Barman",
    created: "Nov 18, 2026, 01:26 PM",
    updated: "Nov 19, 2026, 04:50 PM",
    important: true,
    assignedToMe: true,
    archived: false,
  },
  {
    id: "TK-0271",
    subject: "Website login issue (Patient Portal)",
    requester: "Mousumi Medhi",
    requesterType: "Patient",
    department: "IT Support",
    priority: "Medium",
    status: "In Progress",
    assignedTo: "D. Saikia",
    created: "Nov 17, 2026, 10:18 AM",
    updated: "Nov 18, 2026, 03:25 PM",
    important: false,
    assignedToMe: false,
    archived: false,
  },
  {
    id: "TK-0270",
    subject: "Pharmacy home delivery delayed",
    requester: "Karan Mili",
    requesterType: "Patient",
    department: "Online Pharmacy",
    priority: "Medium",
    status: "Open",
    assignedTo: "P. Das",
    created: "Nov 17, 2026, 09:40 AM",
    updated: "Nov 17, 2026, 04:12 PM",
    important: false,
    assignedToMe: false,
    archived: false,
  },
  {
    id: "TK-0269",
    subject: "Suggestion: More seating in OPD",
    requester: "Simran Sarkar",
    requesterType: "Visitor",
    department: "Service Improvement",
    priority: "Low",
    status: "Resolved",
    assignedTo: "R. Hazarika",
    created: "Nov 16, 2026, 02:24 AM",
    updated: "Nov 17, 2026, 09:10 AM",
    important: false,
    assignedToMe: false,
    archived: false,
  },
  {
    id: "TK-0268",
    subject: "Wheelchair assistance not available",
    requester: "Dibakar Jain",
    requesterType: "Patient",
    department: "Patient Care",
    priority: "High",
    status: "Resolved",
    assignedTo: "T. Roy",
    created: "Nov 16, 2026, 11:07 AM",
    updated: "Nov 16, 2026, 05:40 PM",
    important: false,
    assignedToMe: false,
    archived: false,
  },
  {
    id: "TK-0267",
    subject: "Parking area maintenance",
    requester: "Suman Barman",
    requesterType: "Visitor",
    department: "Facilities",
    priority: "Medium",
    status: "In Progress",
    assignedTo: "A. Deka",
    created: "Nov 15, 2026, 04:28 PM",
    updated: "Nov 16, 2026, 11:20 AM",
    important: false,
    assignedToMe: false,
    archived: false,
  },
];

const TICKET_TABS = [
  { label: "All Tickets", icon: Layers3, key: "all" },
  { label: "Important", icon: Star, key: "important" },
  { label: "Assigned to Me", icon: UserRound, key: "assigned" },
  { label: "Open", icon: AlertCircle, key: "open" },
  { label: "Resolved", icon: CheckCircle2, key: "resolved" },
  { label: "Archived", icon: Archive, key: "archived" },
];

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function AdminSupportTickets() {
  const [tickets, setTickets] = useState(INITIAL_TICKETS);

  const [activeTab, setActiveTab] = useState("all");
  const [view, setView] = useState("list");

  const [filters, setFilters] = useState({
    search: "",
    department: "All Departments",
    status: "All Status",
    priority: "All Priority",
    sort: "Latest First",
  });

  const [selectedTickets, setSelectedTickets] = useState([]);
  const [newTicketOpen, setNewTicketOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  /* =====================================================
     FILTER UPDATE
  ===================================================== */

  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  /* =====================================================
     TAB COUNTS
  ===================================================== */

  const tabCounts = useMemo(() => {
    const active = tickets.filter((t) => !t.archived);

    return {
      all: active.length,
      important: active.filter((t) => t.important).length,
      assigned: active.filter((t) => t.assignedToMe).length,
      open: active.filter((t) => t.status === "Open").length,
      resolved: active.filter((t) =>
        ["Resolved", "Closed"].includes(t.status)
      ).length,
      archived: tickets.filter((t) => t.archived).length,
    };
  }, [tickets]);

  /* =====================================================
     KPI COUNTS
  ===================================================== */

  const kpis = useMemo(() => ({
    total: tickets.length,
    open: tickets.filter((t) => t.status === "Open").length,
    pending: tickets.filter((t) => t.status === "Pending").length,
    progress: tickets.filter((t) => t.status === "In Progress").length,
    resolved: tickets.filter((t) =>
      ["Resolved", "Closed"].includes(t.status)
    ).length,
  }), [tickets]);

  /* =====================================================
     FILTERED TICKETS
  ===================================================== */

  const filteredTickets = useMemo(() => {
    let result = [...tickets];

    if (activeTab === "all") {
      result = result.filter((t) => !t.archived);
    }

    if (activeTab === "important") {
      result = result.filter((t) => t.important && !t.archived);
    }

    if (activeTab === "assigned") {
      result = result.filter((t) => t.assignedToMe && !t.archived);
    }

    if (activeTab === "open") {
      result = result.filter((t) => t.status === "Open" && !t.archived);
    }

    if (activeTab === "resolved") {
      result = result.filter(
        (t) =>
          ["Resolved", "Closed"].includes(t.status) && !t.archived
      );
    }

    if (activeTab === "archived") {
      result = result.filter((t) => t.archived);
    }

    if (filters.search.trim()) {
      const query = filters.search.toLowerCase();

      result = result.filter((t) =>
        [
          t.id,
          t.subject,
          t.requester,
          t.department,
          t.assignedTo,
        ].some((value) => value.toLowerCase().includes(query))
      );
    }

    if (filters.department !== "All Departments") {
      result = result.filter(
        (t) => t.department === filters.department
      );
    }

    if (filters.status !== "All Status") {
      result = result.filter(
        (t) => t.status === filters.status
      );
    }

    if (filters.priority !== "All Priority") {
      result = result.filter(
        (t) => t.priority === filters.priority
      );
    }

    if (filters.sort === "Latest First") {
      result.reverse();
    }

    if (filters.sort === "Oldest First") {
      // Original records are newest first.
    }

    if (filters.sort === "Highest Priority") {
      const priorityOrder = {
        Urgent: 4,
        High: 3,
        Medium: 2,
        Low: 1,
      };

      result.sort(
        (a, b) =>
          priorityOrder[b.priority] - priorityOrder[a.priority]
      );
    }

    return result;
  }, [tickets, activeTab, filters]);

  /* =====================================================
     SELECTION
  ===================================================== */

  const toggleTicket = (id) => {
    setSelectedTickets((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  const toggleAll = () => {
    const visibleIds = filteredTickets.map((t) => t.id);

    const allSelected = visibleIds.every((id) =>
      selectedTickets.includes(id)
    );

    if (allSelected) {
      setSelectedTickets((prev) =>
        prev.filter((id) => !visibleIds.includes(id))
      );
    } else {
      setSelectedTickets((prev) =>
        [...new Set([...prev, ...visibleIds])]
      );
    }
  };

  /* =====================================================
     EXPORT CSV
  ===================================================== */

  const exportTickets = () => {
    const headers = [
      "SL No.",
      "Ticket ID",
      "Subject",
      "Requester",
      "Department",
      "Priority",
      "Status",
      "Assigned To",
      "Created",
      "Last Updated",
    ];

    const rows = filteredTickets.map((t, index) => [
      index + 1,
      t.id,
      t.subject,
      t.requester,
      t.department,
      t.priority,
      t.status,
      t.assignedTo,
      t.created,
      t.updated,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value).replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "AMS-Support-Tickets.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  /* =====================================================
     BULK ACTION
  ===================================================== */

  const bulkResolve = () => {
    if (!selectedTickets.length) return;

    setTickets((prev) =>
      prev.map((ticket) =>
        selectedTickets.includes(ticket.id)
          ? { ...ticket, status: "Resolved" }
          : ticket
      )
    );

    setSelectedTickets([]);
  };

  /* =====================================================
     NEW TICKET
  ===================================================== */

  const createTicket = (event) => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const subject = form.get("subject")?.trim();
    const requester = form.get("requester")?.trim();

    if (!subject || !requester) return;

    const newTicket = {
      id: `TK-${String(Date.now()).slice(-4)}`,
      subject,
      requester,
      requesterType: form.get("requesterType"),
      department: form.get("department"),
      priority: form.get("priority"),
      status: "Open",
      assignedTo: "Unassigned",
      created: new Date().toLocaleString(),
      updated: new Date().toLocaleString(),
      important: false,
      assignedToMe: false,
      archived: false,
    };

    setTickets((prev) => [newTicket, ...prev]);
    setActiveTab("all");
    setFilters({
      search: "",
      department: "All Departments",
      status: "All Status",
      priority: "All Priority",
      sort: "Oldest First",
    });

    setNewTicketOpen(false);
  };

  /* =====================================================
     STATUS / PRIORITY CLASS
  ===================================================== */

  const getStatusClass = (status) =>
    status.toLowerCase().replace(/\s+/g, "-");

  const getPriorityClass = (priority) =>
    priority.toLowerCase();

  /* =====================================================
     TICKET CARD / ROW
  ===================================================== */

  const TicketActions = ({ ticket }) => (
    <div className="support-row-actions">
      <button
        type="button"
        className="support-more-btn"
        aria-label="Ticket actions"
        onClick={() =>
          setActiveMenu(
            activeMenu === ticket.id ? null : ticket.id
          )
        }
      >
        <MoreHorizontal size={19} />
      </button>

      {activeMenu === ticket.id && (
        <div className="support-action-menu">
          <button
            type="button"
            onClick={() => {
              setTickets((prev) =>
                prev.map((t) =>
                  t.id === ticket.id
                    ? { ...t, important: !t.important }
                    : t
                )
              );
              setActiveMenu(null);
            }}
          >
            <Star size={14} />
            {ticket.important ? "Remove Important" : "Mark Important"}
          </button>

          <button
            type="button"
            onClick={() => {
              setTickets((prev) =>
                prev.map((t) =>
                  t.id === ticket.id
                    ? { ...t, archived: !t.archived }
                    : t
                )
              );
              setActiveMenu(null);
            }}
          >
            <Archive size={14} />
            {ticket.archived ? "Restore Ticket" : "Archive Ticket"}
          </button>

          <button
            type="button"
            onClick={() => {
              setTickets((prev) =>
                prev.map((t) =>
                  t.id === ticket.id
                    ? { ...t, status: "Resolved" }
                    : t
                )
              );
              setActiveMenu(null);
            }}
          >
            <CheckCircle2 size={14} />
            Mark Resolved
          </button>
        </div>
      )}
    </div>
  );

  const TicketCard = ({ ticket, index }) => (
    <article className="support-ticket-card" key={ticket.id}>
      <div className="support-ticket-card-top">
        <span className="support-ticket-id">
          {ticket.id}
        </span>

        <TicketActions ticket={ticket} />
      </div>

      <h4>{ticket.subject}</h4>

      <div className="support-ticket-card-requester">
        <UserRound size={14} />
        {ticket.requester}
      </div>

      <div className="support-ticket-card-meta">
        <span>{ticket.department}</span>
        <span>{ticket.priority}</span>
      </div>

      <div className="support-ticket-card-bottom">
        <span className={`ticket-status ${getStatusClass(ticket.status)}`}>
          {ticket.status}
        </span>
        <span>#{String(index + 1).padStart(2, "0")}</span>
      </div>
    </article>
  );

  /* =====================================================
     RENDER
  ===================================================== */

  return (
    <main className="admin-support-page">

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      {/* <header className="support-page-header">

        <div className="support-page-heading">
          <div className="support-heading-icon">
            <Headset size={25} />
          </div>

          <div>
            <h1>Support & Tickets</h1>
            <p>
              Manage support requests, service issues
              and internal tickets
            </p>
          </div>
        </div>

        <div className="support-header-actions">

          <button
            type="button"
            className="support-secondary-btn"
            onClick={exportTickets}
          >
            <Download size={16} />
            Export
          </button>

          <button
            type="button"
            className="support-secondary-btn"
            disabled={!selectedTickets.length}
            onClick={bulkResolve}
          >
            <Layers3 size={16} />
            Bulk Actions
            {selectedTickets.length > 0 && (
              <span className="support-selected-count">
                {selectedTickets.length}
              </span>
            )}
          </button>

          <button
            type="button"
            className="support-primary-btn"
            onClick={() => setNewTicketOpen(true)}
          >
            <Plus size={18} />
            New Ticket
          </button>

        </div>
      </header> */}

      {/* =================================================
          KPI SECTION
      ================================================= */}

      <section className="support-kpi-grid">

        <article className="support-kpi-card primary">
          <div className="support-kpi-icon">
            <Ticket size={23} />
          </div>

          <div className="support-kpi-info">
            <h3>{kpis.total}</h3>
            <p>Total Tickets</p>
            <span>All registered tickets</span>
          </div>
        </article>

        <article className="support-kpi-card">
          <div className="support-kpi-icon open">
            <FolderOpen size={23} />
          </div>

          <div className="support-kpi-info">
            <h3>{kpis.open}</h3>
            <p>Open</p>
            <span>Awaiting action</span>
          </div>
        </article>

        <article className="support-kpi-card">
          <div className="support-kpi-icon pending">
            <Clock3 size={23} />
          </div>

          <div className="support-kpi-info">
            <h3>{kpis.pending}</h3>
            <p>Pending</p>
            <span>Awaiting response</span>
          </div>
        </article>

        <article className="support-kpi-card">
          <div className="support-kpi-icon progress">
            <Users size={23} />
          </div>

          <div className="support-kpi-info">
            <h3>{kpis.progress}</h3>
            <p>In Progress</p>
            <span>Currently assigned</span>
          </div>
        </article>

        <article className="support-kpi-card">
          <div className="support-kpi-icon resolved">
            <CheckCircle2 size={23} />
          </div>

          <div className="support-kpi-info">
            <h3>{kpis.resolved}</h3>
            <p>Resolved</p>
            <span>Successfully completed</span>
          </div>
        </article>

      </section>

      {/* =================================================
          TOOLBAR
      ================================================= */}

      <section className="support-toolbar">

        <div className="support-toolbar-main">

          {/* Navigation */}
          <nav className="support-tabs">

            {TICKET_TABS.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  type="button"
                  key={tab.key}
                  className={`support-tab ${
                    activeTab === tab.key ? "active" : ""
                  }`}
                  onClick={() => setActiveTab(tab.key)}
                >
                  <Icon size={19} />

                  <span>{tab.label}</span>

                  <span className="support-tab-count">
                    {tabCounts[tab.key]}
                  </span>
                </button>
              );
            })}

          </nav>

          {/* Filters */}
          <div className="support-filters">

            <div className="support-search">
              <Search size={19} />

              <input
                type="text"
                placeholder="Search tickets, subjects, requesters..."
                value={filters.search}
                onChange={(e) =>
                  updateFilter("search", e.target.value)
                }
              />

              {filters.search && (
                <button
                  type="button"
                  onClick={() => updateFilter("search", "")}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="support-select">
              <select
                value={filters.department}
                onChange={(e) =>
                  updateFilter("department", e.target.value)
                }
              >
                <option>All Departments</option>
                <option>OPD / Consultation</option>
                <option>Pharmacy</option>
                <option>Online Pharmacy</option>
                <option>Laboratory</option>
                <option>Billing</option>
                <option>Facilities</option>
                <option>Housekeeping</option>
                <option>IT Support</option>
                <option>General</option>
                <option>Patient Care</option>
                <option>Service Improvement</option>
              </select>
              <ChevronDown size={16} />
            </div>

            <div className="support-select">
              <select
                value={filters.status}
                onChange={(e) =>
                  updateFilter("status", e.target.value)
                }
              >
                <option>All Status</option>
                <option>Open</option>
                <option>Pending</option>
                <option>In Progress</option>
                <option>Resolved</option>
              </select>
              <ChevronDown size={16} />
            </div>

            <div className="support-select">
              <select
                value={filters.priority}
                onChange={(e) =>
                  updateFilter("priority", e.target.value)
                }
              >
                <option>All Priority</option>
                <option>Urgent</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
              <ChevronDown size={16} />
            </div>

            <div className="support-select support-sort">
              <select
                value={filters.sort}
                onChange={(e) =>
                  updateFilter("sort", e.target.value)
                }
              >
                <option>Latest First</option>
                <option>Oldest First</option>
                <option>Highest Priority</option>
              </select>
              <ChevronDown size={16} />
            </div>

            {/* View Toggle */}
            <div className="support-view-toggle">

              <button
                type="button"
                className={view === "list" ? "active" : ""}
                onClick={() => setView("list")}
                aria-label="List view"
              >
                <List size={20} />
              </button>

              <button
                type="button"
                className={view === "grid" ? "active" : ""}
                onClick={() => setView("grid")}
                aria-label="Grid view"
              >
                <LayoutGrid size={20} />
              </button>

            </div>

          </div>

        </div>

        {/* Support Hub Banner */}
        <aside className="support-hub-banner">

          <div className="support-hub-icon">
            <Headset size={30} />
          </div>

          <div className="support-hub-content">
            <h3>Support Hub</h3>
            <p>
              Manage hospital support requests,
              complaints and service issues.
            </p>
          </div>

          <div className="support-hub-decoration">
            <div className="support-building building-one">
              ✚
            </div>
            <div className="support-building building-two">
              ✚
            </div>
          </div>

        </aside>

      </section>

      {/* =================================================
          TICKET LIST
      ================================================= */}

      <section className="support-ticket-section">

        <div className="support-list-heading">
          <div>
            <h3>
              {TICKET_TABS.find((t) => t.key === activeTab)?.label}
            </h3>

            <p>
              Showing {filteredTickets.length} ticket
              {filteredTickets.length !== 1 ? "s" : ""}
            </p>
          </div>

          {selectedTickets.length > 0 && (
            <button
              type="button"
              className="support-clear-selection"
              onClick={() => setSelectedTickets([])}
            >
              Clear selection ({selectedTickets.length})
            </button>
          )}
        </div>

        {view === "list" ? (

          <div className="support-ticket-table-wrapper">

            <table className="support-ticket-table">

              <thead>
                <tr>
                  {/* <th className="support-check-column">
                    <input
                      type="checkbox"
                      checked={
                        filteredTickets.length > 0 &&
                        filteredTickets.every((t) =>
                          selectedTickets.includes(t.id)
                        )
                      }
                      onChange={toggleAll}
                      aria-label="Select all tickets"
                    />
                  </th> */}

                  <th className="support-sl-column">SL No.</th>
                  <th>Ticket ID</th>
                  <th className="support-subject-column">Subject</th>
                  <th>Requester</th>
                  <th>Department</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Assigned To</th>
                  <th>Created</th>
                  <th>Last Update</th>
                  <th className="support-action-column"></th>
                </tr>
              </thead>

              <tbody>

                {filteredTickets.map((ticket, index) => (

                  <tr
                    key={ticket.id}
                    className={
                      selectedTickets.includes(ticket.id)
                        ? "selected"
                        : ""
                    }
                  >

                    {/* <td>
                      <input
                        type="checkbox"
                        checked={selectedTickets.includes(ticket.id)}
                        onChange={() => toggleTicket(ticket.id)}
                        aria-label={`Select ${ticket.id}`}
                      />
                    </td> */}

                    <td className="support-sl-number">
                      {String(index + 1).padStart(2, "0")}
                    </td>

                    <td>
                      <span className="support-ticket-id">
                        {ticket.id}
                      </span>
                    </td>

                    <td className="support-subject">
                      {ticket.important && (
                        <Star
                          size={13}
                          className="support-important-icon"
                          fill="currentColor"
                        />
                      )}
                      {ticket.subject}
                    </td>

                    <td>
                      <div className="support-requester">
                        <div className="support-avatar">
                          {ticket.requester
                            .split(" ")
                            .map((n) => n[0])
                            .slice(0, 2)
                            .join("")}
                        </div>

                        <div>
                          <strong>{ticket.requester}</strong>
                          <span>{ticket.requesterType}</span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <span className="support-department">
                        {ticket.department}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`ticket-priority ${getPriorityClass(
                          ticket.priority
                        )}`}
                      >
                        {ticket.priority}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`ticket-status ${getStatusClass(
                          ticket.status
                        )}`}
                      >
                        {ticket.status}
                      </span>
                    </td>

                    <td>
                      <div className="support-assignee">
                        <div className="support-assignee-avatar">
                          {ticket.assignedTo
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        {ticket.assignedTo}
                      </div>
                    </td>

                    <td className="support-date">
                      {ticket.created}
                    </td>

                    <td className="support-date">
                      {ticket.updated}
                    </td>

                    <td>
                      <TicketActions ticket={ticket} />
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

            {filteredTickets.length === 0 && (
              <div className="support-empty-state">
                <Ticket size={34} />
                <h3>No tickets found</h3>
                <p>
                  Try changing your filters or search criteria.
                </p>
              </div>
            )}

          </div>

        ) : (

          <div className="support-ticket-grid">

            {filteredTickets.map((ticket, index) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                index={index}
              />
            ))}

            {filteredTickets.length === 0 && (
              <div className="support-empty-state">
                <Ticket size={34} />
                <h3>No tickets found</h3>
                <p>Try changing your filters.</p>
              </div>
            )}

          </div>

        )}

        {/* <div className="support-list-footer">
          <span>
            Displaying {filteredTickets.length} records
          </span>

          <span>
            <Check size={14} />
            Live filter view
          </span>
        </div> */}

      </section>

      {/* =================================================
          NEW TICKET MODAL
      ================================================= */}

      {newTicketOpen && (

        <div
          className="support-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setNewTicketOpen(false);
            }
          }}
        >

          <div className="support-modal">

            <div className="support-modal-header">
              <div>
                <h3>Create New Ticket</h3>
                <p>Register a new support request.</p>
              </div>

              <button
                type="button"
                onClick={() => setNewTicketOpen(false)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <form
              className="support-modal-form"
              onSubmit={createTicket}
            >

              <label>
                Ticket Subject
                <input
                  name="subject"
                  placeholder="Enter ticket subject"
                  required
                />
              </label>

              <label>
                Requester Name
                <input
                  name="requester"
                  placeholder="Enter requester name"
                  required
                />
              </label>

              <div className="support-modal-row">

                <label>
                  Requester Type
                  <select name="requesterType">
                    <option>Patient</option>
                    <option>Staff</option>
                    <option>Visitor</option>
                  </select>
                </label>

                <label>
                  Department
                  <select name="department">
                    <option>Facilities</option>
                    <option>Laboratory</option>
                    <option>Pharmacy</option>
                    <option>Billing</option>
                    <option>IT Support</option>
                    <option>OPD / Consultation</option>
                  </select>
                </label>

              </div>

              <label>
                Priority
                <select name="priority">
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Urgent</option>
                </select>
              </label>

              <div className="support-modal-footer">

                <button
                  type="button"
                  className="support-secondary-btn"
                  onClick={() => setNewTicketOpen(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="support-primary-btn"
                >
                  <Plus size={16} />
                  Create Ticket
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </main>
  );
}
