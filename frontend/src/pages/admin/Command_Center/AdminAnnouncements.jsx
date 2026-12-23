
import React, { useMemo, useState } from "react";

import {
  Megaphone,
  Star,
  FileText,
  CalendarDays,
  ShieldCheck,
  PencilLine,
  Search,
  Users,
  Tag,
  List,
  LayoutGrid,
  Plus,
  Pin,
  MoreVertical,
  Siren,
  GraduationCap,
  Pill,
  Wrench,
  ChevronDown,
  ChevronRight,
  X,
  Send,
  Save,
  Clock3,
  Layers,
  CheckCircle2,
  BarChart3,
  LayoutTemplate,
  Bell,
  ArrowRight,
  Eye,
  CalendarPlus,
} from "lucide-react";

import "../../../styles/Admin/Command_Center/Admin-Announcements.css";

// ============================================================
// MOCK DATA
// ============================================================

const INITIAL_ANNOUNCEMENTS = [
  {
    id: 1,
    title: "Emergency Drill – Code Red (Hospital Wide)",
    description:
      "A hospital-wide emergency preparedness drill will be conducted on 25 Nov 2026 at 03:00 PM. All departments are requested to participate.",
    category: "Important",
    audience: "All Staff",
    department: "All Departments",
    date: "2026-11-25T15:00:00",
    status: "Published",
    priority: "High",
    readCount: 1248,
    acknowledgement: true,
    pinned: true,
  },
  {
    id: 2,
    title: "CME: Advances in Cardiac Care",
    description:
      'A Continuing Medical Education (CME) session on "Advances in Cardiac Care" will be held at the Auditorium.',
    category: "Event",
    audience: "Doctors, Clinical Staff",
    department: "Cardiology",
    date: "2026-11-28T11:00:00",
    status: "Published",
    priority: "Medium",
    readCount: 564,
    acknowledgement: false,
    pinned: false,
  },
  {
    id: 3,
    title: "Updated Infection Control Policy (v3.2)",
    description:
      "The revised Infection Control & Prevention Policy (v3.2) is now live. All clinical staff are requested to review the updated guidelines.",
    category: "Policy",
    audience: "All Clinical Staff",
    department: "All Departments",
    date: "2026-11-20T09:30:00",
    status: "Published",
    priority: "High",
    readCount: 932,
    acknowledgement: true,
    pinned: false,
  },
  {
    id: 4,
    title: "Pharmacy Stock Update",
    description:
      "Key drug stock for the next 7 days has been updated. Please check the Pharmacy Portal for details.",
    category: "Circular",
    audience: "Pharmacy Team",
    department: "Pharmacy",
    date: "2026-11-19T16:15:00",
    status: "Published",
    priority: "Medium",
    readCount: 308,
    acknowledgement: false,
    pinned: false,
  },
  {
    id: 5,
    title: "Maintenance: Radiology (MRI)",
    description:
      "The MRI unit will be under maintenance on 27 Nov 2026 from 08:00 AM to 02:00 PM. Alternative slots will be communicated.",
    category: "Notice",
    audience: "Radiology",
    department: "Radiology",
    date: "2026-11-27T08:00:00",
    status: "Scheduled",
    priority: "Low",
    readCount: 0,
    acknowledgement: false,
    pinned: false,
  },
  {
    id: 6,
    title: "Hospital Quality Review Meeting",
    description:
      "Monthly quality review meeting for department heads and quality coordinators.",
    category: "Event",
    audience: "Department Heads",
    department: "Administration",
    date: "2026-12-05T16:00:00",
    status: "Scheduled",
    priority: "Medium",
    readCount: 0,
    acknowledgement: false,
    pinned: false,
  },
  {
    id: 7,
    title: "Staff Wellness Initiative",
    description:
      "Details of the upcoming employee wellness programme.",
    category: "Circular",
    audience: "All Staff",
    department: "Administration",
    date: "2026-11-18T10:00:00",
    status: "Draft",
    priority: "Low",
    readCount: 0,
    acknowledgement: false,
    pinned: false,
  },
  {
    id: 8,
    title: "New Employee Orientation",
    description:
      "Orientation schedule and onboarding information for new employees.",
    category: "Notice",
    audience: "All Staff",
    department: "Administration",
    date: "2026-11-30T10:00:00",
    status: "Draft",
    priority: "Medium",
    readCount: 0,
    acknowledgement: false,
    pinned: false,
  },
];

// ============================================================
// CONFIGURATION
// ============================================================

const TABS = [
  { label: "All", value: "All", icon: Layers },
  { label: "Important", value: "Important", icon: Star },
  { label: "Circulars", value: "Circular", icon: FileText },
  { label: "Events", value: "Event", icon: CalendarDays },
  { label: "Policies", value: "Policy", icon: ShieldCheck },
  { label: "Drafts", value: "Draft", icon: PencilLine },
];

const QUICK_ACTIONS = [
  {
    title: "Create Announcement",
    icon: Plus,
    action: "create",
    color: "create",
  },
  {
    title: "Schedule Announcement",
    icon: CalendarDays,
    action: "schedule",
    color: "schedule",
  },
  {
    title: "Save as Draft",
    icon: FileText,
    action: "draft",
    color: "draft",
  },
  {
    title: "Manage Audience",
    icon: Users,
    action: "audience",
    color: "audience",
  },
  {
    title: "Manage Categories",
    icon: Layers,
    action: "categories",
    color: "categories",
  },
  {
    title: "Templates",
    icon: LayoutGrid,
    action: "templates",
    color: "templates",
  },
];

const DEPARTMENTS = [
  "All Departments",
  "Administration",
  "Cardiology",
  "Pharmacy",
  "Radiology",
];

const AUDIENCES = [
  "All Audience",
  "All Staff",
  "Doctors",
  "Clinical Staff",
  "Pharmacy Team",
  "Radiology",
  "Department Heads",
];

const STATUSES = [
  "All Status",
  "Published",
  "Scheduled",
  "Draft",
  "Archived",
];

// ============================================================
// HELPERS
// ============================================================

const formatDate = (date) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const formatTime = (date) =>
  new Date(date).toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

const getCategoryClass = (category) => {
  const classes = {
    Important: "urgent",
    Event: "event",
    Policy: "policy",
    Circular: "circular",
    Notice: "notice",
  };

  return classes[category] || "default";
};

const getCategoryIcon = (category) => {
  const icons = {
    Important: Siren,
    Event: GraduationCap,
    Policy: FileText,
    Circular: Pill,
    Notice: Wrench,
  };

  return icons[category] || FileText;
};

const getDateRangeStart = (range) => {
  const now = new Date();

  if (range === "Last 7 days") {
    now.setDate(now.getDate() - 7);
  } else if (range === "Last 30 days") {
    now.setDate(now.getDate() - 30);
  } else if (range === "Last 90 days") {
    now.setDate(now.getDate() - 90);
  } else {
    return null;
  }

  return now;
};

// ============================================================
// MAIN COMPONENT
// ============================================================

export default function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState(
    INITIAL_ANNOUNCEMENTS
  );

  const [activeTab, setActiveTab] = useState("All");
  const [search, setSearch] = useState("");

  const [department, setDepartment] = useState(
    "All Departments"
  );

  const [audience, setAudience] = useState("All Audience");
  const [status, setStatus] = useState("All Status");

  const [sortOrder, setSortOrder] = useState("Latest First");
  const [viewMode, setViewMode] = useState("list");

  const [createMenuOpen, setCreateMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");

  const [metricsRange, setMetricsRange] = useState("Last 30 days");

  const [noticeOpen, setNoticeOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Circular",
    audience: "All Staff",
    department: "All Departments",
    priority: "Medium",
    date: "",
  });

  // ==========================================================
  // FILTERED ANNOUNCEMENTS
  // ==========================================================

  const filteredAnnouncements = useMemo(() => {
    let result = [...announcements];

    if (activeTab === "Important") {
      result = result.filter(
        (item) => item.category === "Important"
      );
    } else if (activeTab === "Draft") {
      result = result.filter(
        (item) => item.status === "Draft"
      );
    } else if (activeTab !== "All") {
      result = result.filter(
        (item) => item.category === activeTab
      );
    }

    if (search.trim()) {
      const query = search.toLowerCase();

      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.audience.toLowerCase().includes(query)
      );
    }

    if (department !== "All Departments") {
      result = result.filter(
        (item) => item.department === department
      );
    }

    if (audience !== "All Audience") {
      result = result.filter((item) =>
        item.audience.toLowerCase().includes(
          audience.toLowerCase()
        )
      );
    }

    if (status !== "All Status") {
      result = result.filter(
        (item) => item.status === status
      );
    }

    result.sort((a, b) =>
      sortOrder === "Latest First"
        ? new Date(b.date) - new Date(a.date)
        : new Date(a.date) - new Date(b.date)
    );

    return result;
  }, [
    announcements,
    activeTab,
    search,
    department,
    audience,
    status,
    sortOrder,
  ]);

  // ==========================================================
  // DYNAMIC COUNTS
  // ==========================================================

  const tabCount = (tab) => {
    if (tab.value === "All") {
      return announcements.length;
    }

    if (tab.value === "Important") {
      return announcements.filter(
        (item) => item.category === "Important"
      ).length;
    }

    if (tab.value === "Draft") {
      return announcements.filter(
        (item) => item.status === "Draft"
      ).length;
    }

    return announcements.filter(
      (item) => item.category === tab.value
    ).length;
  };

  const metrics = useMemo(() => {
    const startDate = getDateRangeStart(metricsRange);

    const scoped = announcements.filter((item) => {
      if (!startDate) return true;

      return new Date(item.date) >= startDate;
    });

    return [
      {
        title: "Total",
        value: scoped.length,
        icon: Megaphone,
        color: "total",
      },
      {
        title: "Published",
        value: scoped.filter(
          (item) => item.status === "Published"
        ).length,
        icon: CheckCircle2,
        color: "published",
      },
      {
        title: "Scheduled",
        value: scoped.filter(
          (item) => item.status === "Scheduled"
        ).length,
        icon: CalendarDays,
        color: "scheduled",
      },
      {
        title: "Drafts",
        value: scoped.filter(
          (item) => item.status === "Draft"
        ).length,
        icon: PencilLine,
        color: "draft",
      },
    ];
  }, [announcements, metricsRange]);

  // ==========================================================
  // UPCOMING ANNOUNCEMENTS
  // ==========================================================

  const upcomingAnnouncements = useMemo(() => {
    const now = new Date();

    return announcements
      .filter(
        (item) =>
          item.status !== "Draft" &&
          item.status !== "Archived" &&
          new Date(item.date) >= now
      )
      .sort(
        (a, b) => new Date(a.date) - new Date(b.date)
      )
      .slice(0, 3);
  }, [announcements]);

  // ==========================================================
  // PINNED NOTICE
  // ==========================================================

  const pinnedAnnouncement = useMemo(
    () =>
      announcements.find(
        (item) =>
          item.pinned && item.status !== "Archived"
      ),
    [announcements]
  );

  // ==========================================================
  // CREATE / SCHEDULE / DRAFT
  // ==========================================================

  const openCreateModal = (mode = "create") => {
    setModalMode(mode);
    setCreateMenuOpen(false);
    setFormData((prev) => ({
      ...prev,
      date: "",
    }));
    setModalOpen(true);
  };

  const handleFormChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleCreateAnnouncement = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) return;

    if (modalMode === "schedule" && !formData.date) {
      return;
    }

    const newAnnouncement = {
      id: Date.now(),
      ...formData,
      icon: getCategoryIcon(formData.category),
      status:
        modalMode === "draft"
          ? "Draft"
          : modalMode === "schedule"
            ? "Scheduled"
            : "Published",
      readCount: 0,
      acknowledgement: false,
      pinned: false,
    };

    setAnnouncements((prev) => [
      newAnnouncement,
      ...prev,
    ]);

    setActiveTab("All");
    setSearch("");
    setModalOpen(false);

    setFormData({
      title: "",
      description: "",
      category: "Circular",
      audience: "All Staff",
      department: "All Departments",
      priority: "Medium",
      date: "",
    });
  };

  // ==========================================================
  // ANNOUNCEMENT ACTIONS
  // ==========================================================

  const updateAnnouncementStatus = (id, newStatus) => {
    setAnnouncements((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: newStatus }
          : item
      )
    );

    setActiveMenu(null);
  };

  const togglePin = (id) => {
    setAnnouncements((prev) =>
      prev.map((item) => ({
        ...item,
        pinned:
          item.id === id ? !item.pinned : false,
      }))
    );

    setActiveMenu(null);
  };

  const deleteAnnouncement = (id) => {
    setAnnouncements((prev) =>
      prev.filter((item) => item.id !== id)
    );

    setActiveMenu(null);
  };

  // ==========================================================
  // QUICK ACTIONS
  // ==========================================================

  const handleQuickAction = (action) => {
    if (
      action === "create" ||
      action === "schedule" ||
      action === "draft"
    ) {
      openCreateModal(action);
      return;
    }

    const messages = {
      audience:
        "Audience management will connect to the hospital staff and department directory.",
      categories:
        "Category management will connect to the announcement category settings.",
      templates:
        "Announcement templates will be available here.",
    };

    window.alert(messages[action] || "Coming soon.");
  };

  const resetFilters = () => {
    setSearch("");
    setDepartment("All Departments");
    setAudience("All Audience");
    setStatus("All Status");
    setActiveTab("All");
  };

  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <section className="admin-ann">

      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <header className="admin-ann__header">

        <div className="admin-ann__heading">
          <div className="admin-ann__heading-icon">
            <Megaphone />
          </div>

          <div>
            <h1>Announcements</h1>
            <p>
              Create, schedule and manage official hospital
              communications.
            </p>
          </div>
        </div>

        <div className="admin-ann__create-wrap">
          <button
            className="admin-ann__create-btn"
            onClick={() =>
              setCreateMenuOpen((prev) => !prev)
            }
          >
            <Plus size={19} />
            <span>Create Announcement</span>
            <ChevronDown size={17} />
          </button>

          {createMenuOpen && (
            <div className="admin-ann__create-dropdown">
              <button
                onClick={() => openCreateModal("create")}
              >
                <PencilLine />

                <span>
                  <strong>New Announcement</strong>
                  <small>Publish immediately</small>
                </span>
              </button>

              <button
                onClick={() => openCreateModal("schedule")}
              >
                <CalendarDays />

                <span>
                  <strong>Schedule Announcement</strong>
                  <small>Set date and time</small>
                </span>
              </button>

              <button
                onClick={() => openCreateModal("draft")}
              >
                <Save />

                <span>
                  <strong>Save as Draft</strong>
                  <small>Continue later</small>
                </span>
              </button>
            </div>
          )}
        </div>
      </header>

      {/* =====================================================
          MAIN LAYOUT
      ===================================================== */}

      <div className="admin-ann__layout">

        {/* ==================================================
            LEFT MAIN WORKSPACE
        ================================================== */}

        <main className="admin-ann__main">

          {/* CATEGORY TABS */}

          <nav className="admin-ann__tabs">
            {TABS.map((tab) => {
              const Icon = tab.icon;

              return (
                <button
                  key={tab.value}
                  className={`admin-ann__tab ${
                    activeTab === tab.value ? "active" : ""
                  }`}
                  onClick={() => setActiveTab(tab.value)}
                >
                  <Icon size={17} />
                  <span>{tab.label}</span>
                  <small>{tabCount(tab)}</small>
                </button>
              );
            })}
          </nav>

          {/* FILTER TOOLBAR */}

          <div className="admin-ann__toolbar">

            <div className="admin-ann__search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search announcements..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {search && (
                <button
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <select
              value={department}
              onChange={(e) =>
                setDepartment(e.target.value)
              }
            >
              {DEPARTMENTS.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={audience}
              onChange={(e) =>
                setAudience(e.target.value)
              }
            >
              {AUDIENCES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              {STATUSES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              className="admin-ann__sort"
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(e.target.value)
              }
            >
              <option>Latest First</option>
              <option>Oldest First</option>
            </select>

            <div className="admin-ann__view-toggle">
              <button
                className={viewMode === "list" ? "active" : ""}
                onClick={() => setViewMode("list")}
                title="List view"
              >
                <List size={18} />
              </button>

              <button
                className={viewMode === "grid" ? "active" : ""}
                onClick={() => setViewMode("grid")}
                title="Grid view"
              >
                <LayoutGrid size={17} />
              </button>
            </div>
          </div>

          {/* ANNOUNCEMENT FEED */}

          <div
            className={`admin-ann__feed ${
              viewMode === "grid" ? "grid-view" : ""
            }`}
          >
            {filteredAnnouncements.length > 0 ? (
              filteredAnnouncements.map((item) => {
                const Icon = item.icon || getCategoryIcon(item.category);

                return (
                  <article
                    key={item.id}
                    className={`admin-ann__card ${
                      item.category === "Important"
                        ? "is-urgent"
                        : ""
                    }`}
                  >

                    {/* ICON */}

                    <div
                      className={`admin-ann__card-icon ${getCategoryClass(
                        item.category
                      )}`}
                    >
                      <Icon size={25} />
                    </div>

                    {/* ANNOUNCEMENT CONTENT */}

                    <div className="admin-ann__card-content">
                      <div className="admin-ann__card-heading">
                        <h3 title={item.title}>
                          {item.title}
                        </h3>

                        <span
                          className={`admin-ann__category ${getCategoryClass(
                            item.category
                          )}`}
                        >
                          {item.category}
                        </span>

                        {item.pinned && (
                          <Pin
                            size={13}
                            className="admin-ann__pinned-icon"
                            title="Pinned announcement"
                          />
                        )}
                      </div>

                      <p
                        className="admin-ann__description"
                        title={item.description}
                      >
                        {item.description}
                      </p>
                    </div>

                    {/* AUDIENCE */}

                    <div
                      className="admin-ann__audience"
                      title={item.audience}
                    >
                      <Users size={17} />
                      <span>{item.audience}</span>
                    </div>

                    {/* DATE AND TIME */}

                    <div className="admin-ann__date">
                      <CalendarDays size={17} />

                      <div>
                        <span>{formatDate(item.date)}</span>
                        <span>{formatTime(item.date)}</span>
                      </div>
                    </div>

                    {/* STATUS */}

                    <div className="admin-ann__status-wrap">
                      <span
                        className={`admin-ann__status ${item.status.toLowerCase()}`}
                      >
                        <span />
                        {item.status}
                      </span>
                    </div>

                    {/* ACTIONS */}

                    <div className="admin-ann__action-wrap">
                      <button
                        className="admin-ann__more"
                        onClick={() =>
                          setActiveMenu(
                            activeMenu === item.id
                              ? null
                              : item.id
                          )
                        }
                        aria-label="Announcement actions"
                      >
                        <MoreVertical size={19} />
                      </button>

                      {activeMenu === item.id && (
                        <div className="admin-ann__action-menu">

                          <button
                            onClick={() => togglePin(item.id)}
                          >
                            <Pin size={15} />
                            {item.pinned ? "Unpin" : "Pin"}
                            announcement
                          </button>

                          {item.status !== "Published" && (
                            <button
                              onClick={() =>
                                updateAnnouncementStatus(
                                  item.id,
                                  "Published"
                                )
                              }
                            >
                              <Send size={15} />
                              Publish
                            </button>
                          )}

                          {item.status !== "Archived" && (
                            <button
                              onClick={() =>
                                updateAnnouncementStatus(
                                  item.id,
                                  "Archived"
                                )
                              }
                            >
                              <FileText size={15} />
                              Archive
                            </button>
                          )}

                          <button
                            className="danger"
                            onClick={() =>
                              deleteAnnouncement(item.id)
                            }
                          >
                            <X size={15} />
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="admin-ann__empty">
                <Search size={32} />
                <h3>No announcements found</h3>

                <p>
                  Try changing your search or filter criteria.
                </p>

                <button onClick={resetFilters}>
                  Clear Filters
                </button>
              </div>
            )}
          </div>

          {/* FEED FOOTER */}

          <div className="admin-ann__feed-footer">
            <span>
              Showing {filteredAnnouncements.length} announcements
            </span>

            <span className="admin-ann__live-indicator">
              <span />
              Live feed
            </span>
          </div>
        </main>

        {/* ==================================================
            RIGHT COMMUNICATION HUB
        ================================================== */}

        <aside className="admin-ann__aside">

          {/* COMMUNICATION HUB BANNER */}

          <section className="admin-ann__hub-banner">
            <div className="admin-ann__hub-icon">
              <Megaphone size={27} />
            </div>

            <div className="admin-ann__hub-content">
              <h2>Communication Hub</h2>

              <p>
                Manage hospital-wide announcements,
                alerts and updates.
              </p>
            </div>

            <div className="admin-ann__hub-decoration">
              <div className="admin-ann__hub-building">
                <span>+</span>
              </div>

              <div className="admin-ann__hub-building small" />
            </div>
          </section>

          {/* QUICK ACTIONS */}

          <section className="admin-ann__aside-section admin-ann__quick-section">

            <div className="admin-ann__aside-heading">
              <ZapIcon />
              <h3>Quick Actions</h3>
            </div>

            <div className="admin-ann__quick-grid">
              {QUICK_ACTIONS.map((action) => {
                const Icon = action.icon;

                return (
                  <button
                    key={action.action}
                    className={`admin-ann__quick-action ${action.color}`}
                    onClick={() =>
                      handleQuickAction(action.action)
                    }
                  >
                    <Icon size={27} />
                    <span>{action.title}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* AT A GLANCE */}

          <section className="admin-ann__aside-section admin-ann__metrics-section">

            <div className="admin-ann__aside-heading">
              <BarChart3 size={20} />
              <h3>At a Glance</h3>

              <select
                className="admin-ann__range-select"
                value={metricsRange}
                onChange={(e) =>
                  setMetricsRange(e.target.value)
                }
              >
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 90 days</option>
                <option>All time</option>
              </select>
            </div>

            <div className="admin-ann__metrics-grid">
              {metrics.map((metric) => {
                const Icon = metric.icon;

                return (
                  <div
                    className={`admin-ann__metric ${metric.color}`}
                    key={metric.title}
                  >
                    <div className="admin-ann__metric-value">
                      <Icon size={19} />
                      <strong>{metric.value}</strong>
                    </div>

                    <span>{metric.title}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* UPCOMING ANNOUNCEMENTS */}

          <section className="admin-ann__aside-section admin-ann__upcoming-section">

            <div className="admin-ann__aside-heading">
              <CalendarDays size={20} />
              <h3>Upcoming Announcements</h3>

              <button
                className="admin-ann__view-all"
                onClick={() => {
                  setStatus("All Status");
                  setActiveTab("All");
                  setSortOrder("Oldest First");
                }}
              >
                View All
              </button>
            </div>

            {upcomingAnnouncements.length > 0 ? (
              <div className="admin-ann__upcoming-list">
                {upcomingAnnouncements.map((item, index) => {
                  const date = new Date(item.date);

                  return (
                    <div
                      className="admin-ann__upcoming"
                      key={item.id}
                    >
                      <div className="admin-ann__date-box">
                        <small>
                          {date.toLocaleDateString("en-IN", {
                            month: "short",
                          }).toUpperCase()}
                        </small>

                        <strong>
                          {date.toLocaleDateString("en-IN", {
                            day: "2-digit",
                          })}
                        </strong>
                      </div>

                      <div className="admin-ann__timeline">
                        <span
                          className={
                            index === 0 ? "green" : "blue"
                          }
                        />
                      </div>

                      <div className="admin-ann__upcoming-info">
                        <strong title={item.title}>
                          {item.title}
                        </strong>

                        <span>
                          {formatTime(item.date)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="admin-ann__upcoming-empty">
                <CalendarDays size={22} />
                <span>No upcoming announcements</span>
              </div>
            )}
          </section>

          {/* PINNED NOTICE */}

          <section className="admin-ann__pinned-notice">

            <div className="admin-ann__pinned-heading">
              <Pin size={22} />
              <h3>Pinned Notice</h3>
            </div>

            {pinnedAnnouncement ? (
              <>
                <p>{pinnedAnnouncement.title}</p>

                <span className="admin-ann__pinned-description">
                  {pinnedAnnouncement.description}
                </span>

                <button
                  className="admin-ann__pinned-open"
                  onClick={() => setNoticeOpen(true)}
                  aria-label="View pinned announcement"
                >
                  <ArrowRight size={20} />
                </button>
              </>
            ) : (
              <>
                <p>No pinned announcements</p>
                <span className="admin-ann__pinned-description">
                  Pin an important announcement to display it here.
                </span>
              </>
            )}
          </section>
        </aside>
      </div>

      {/* =====================================================
          PINNED NOTICE DETAIL MODAL
      ===================================================== */}

      {noticeOpen && pinnedAnnouncement && (
        <div
          className="admin-ann__modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setNoticeOpen(false);
            }
          }}
        >
          <div className="admin-ann__modal admin-ann__notice-modal">
            <div className="admin-ann__modal-header">
              <div>
                <h2>{pinnedAnnouncement.title}</h2>
                <p>Important hospital announcement</p>
              </div>

              <button onClick={() => setNoticeOpen(false)}>
                <X size={20} />
              </button>
            </div>

            <div className="admin-ann__modal-body">
              <p>{pinnedAnnouncement.description}</p>

              <span>
                Audience: {pinnedAnnouncement.audience}
              </span>

              <span>
                Published: {formatDate(pinnedAnnouncement.date)}
              </span>
            </div>

            <div className="admin-ann__modal-footer">
              <button
                className="admin-ann__submit"
                onClick={() => setNoticeOpen(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
          CREATE ANNOUNCEMENT MODAL
      ===================================================== */}

      {modalOpen && (
        <div
          className="admin-ann__modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setModalOpen(false);
            }
          }}
        >
          <form
            className="admin-ann__modal"
            onSubmit={handleCreateAnnouncement}
          >

            <div className="admin-ann__modal-header">
              <div>
                <h2>
                  {modalMode === "schedule"
                    ? "Schedule Announcement"
                    : modalMode === "draft"
                      ? "Save Announcement Draft"
                      : "Create Announcement"}
                </h2>

                <p>
                  Compose and distribute an official hospital update.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="admin-ann__modal-body">

              <label>
                Announcement Title

                <input
                  required
                  value={formData.title}
                  onChange={(e) =>
                    handleFormChange("title", e.target.value)
                  }
                  placeholder="Enter announcement title"
                />
              </label>

              <label>
                Description

                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={(e) =>
                    handleFormChange(
                      "description",
                      e.target.value
                    )
                  }
                  placeholder="Write announcement details..."
                />
              </label>

              <div className="admin-ann__modal-row">
                <label>
                  Category

                  <select
                    value={formData.category}
                    onChange={(e) =>
                      handleFormChange("category", e.target.value)
                    }
                  >
                    <option>Important</option>
                    <option>Circular</option>
                    <option>Event</option>
                    <option>Policy</option>
                    <option>Notice</option>
                  </select>
                </label>

                <label>
                  Priority

                  <select
                    value={formData.priority}
                    onChange={(e) =>
                      handleFormChange("priority", e.target.value)
                    }
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </label>
              </div>

              <div className="admin-ann__modal-row">
                <label>
                  Target Audience

                  <select
                    value={formData.audience}
                    onChange={(e) =>
                      handleFormChange("audience", e.target.value)
                    }
                  >
                    <option>All Staff</option>
                    <option>Doctors, Clinical Staff</option>
                    <option>All Clinical Staff</option>
                    <option>Pharmacy Team</option>
                    <option>Radiology</option>
                    <option>Department Heads</option>
                  </select>
                </label>

                <label>
                  Department

                  <select
                    value={formData.department}
                    onChange={(e) =>
                      handleFormChange("department", e.target.value)
                    }
                  >
                    {DEPARTMENTS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {modalMode === "schedule" && (
                <label>
                  Scheduled Date & Time

                  <input
                    type="datetime-local"
                    required
                    value={formData.date}
                    onChange={(e) =>
                      handleFormChange("date", e.target.value)
                    }
                  />
                </label>
              )}
            </div>

            <div className="admin-ann__modal-footer">
              <button
                type="button"
                className="admin-ann__cancel"
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="admin-ann__submit"
              >
                {modalMode === "schedule"
                  ? "Schedule"
                  : modalMode === "draft"
                    ? "Save Draft"
                    : "Publish Announcement"}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}

// ============================================================
// SMALL QUICK ACTION HEADING ICON
// ============================================================

function ZapIcon() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M13 2 3 14h8l-1 8 11-13h-8l0-7Z" />
    </svg>
  );
}









// import React, { useMemo, useState } from "react";
// import {
//   Megaphone, Star, FileText, CalendarDays, ShieldCheck, PencilLine, Search,
//   Users, List, LayoutGrid, Plus, Pin, MoreVertical, Siren, GraduationCap,
//   Pill, Wrench, ChevronDown, X, Send, Save, Layers, CheckCircle2, BarChart3,
//   ArrowRight,
// } from "lucide-react";
// import "../../styles/Admin/Admin-Announcements.css";

// // ---------- DATA ----------
// const A = (id, title, description, category, audience, department, date, status, priority, readCount = 0, acknowledgement = false, pinned = false) =>
//   ({ id, title, description, category, audience, department, date, status, priority, readCount, acknowledgement, pinned });

// const INITIAL_ANNOUNCEMENTS = [
//   A(1, "Emergency Drill – Code Red (Hospital Wide)", "A hospital-wide emergency preparedness drill will be conducted on 25 Nov 2026 at 03:00 PM. All departments are requested to participate.", "Important", "All Staff", "All Departments", "2026-11-25T15:00:00", "Published", "High", 1248, true, true),
//   A(2, "CME: Advances in Cardiac Care", 'A Continuing Medical Education (CME) session on "Advances in Cardiac Care" will be held at the Auditorium.', "Event", "Doctors, Clinical Staff", "Cardiology", "2026-11-28T11:00:00", "Published", "Medium", 564),
//   A(3, "Updated Infection Control Policy (v3.2)", "The revised Infection Control & Prevention Policy (v3.2) is now live. All clinical staff are requested to review the updated guidelines.", "Policy", "All Clinical Staff", "All Departments", "2026-11-20T09:30:00", "Published", "High", 932, true),
//   A(4, "Pharmacy Stock Update", "Key drug stock for the next 7 days has been updated. Please check the Pharmacy Portal for details.", "Circular", "Pharmacy Team", "Pharmacy", "2026-11-19T16:15:00", "Published", "Medium", 308),
//   A(5, "Maintenance: Radiology (MRI)", "The MRI unit will be under maintenance on 27 Nov 2026 from 08:00 AM to 02:00 PM. Alternative slots will be communicated.", "Notice", "Radiology", "Radiology", "2026-11-27T08:00:00", "Scheduled", "Low"),
//   A(6, "Hospital Quality Review Meeting", "Monthly quality review meeting for department heads and quality coordinators.", "Event", "Department Heads", "Administration", "2026-12-05T16:00:00", "Scheduled", "Medium"),
//   A(7, "Staff Wellness Initiative", "Details of the upcoming employee wellness programme.", "Circular", "All Staff", "Administration", "2026-11-18T10:00:00", "Draft", "Low"),
//   A(8, "New Employee Orientation", "Orientation schedule and onboarding information for new employees.", "Notice", "All Staff", "Administration", "2026-11-30T10:00:00", "Draft", "Medium"),
// ];

// // ---------- CONFIG ----------
// const TABS = [
//   { label: "All", value: "All", icon: Layers },
//   { label: "Important", value: "Important", icon: Star },
//   { label: "Circulars", value: "Circular", icon: FileText },
//   { label: "Events", value: "Event", icon: CalendarDays },
//   { label: "Policies", value: "Policy", icon: ShieldCheck },
//   { label: "Drafts", value: "Draft", icon: PencilLine },
// ];

// const QUICK_ACTIONS = [
//   { title: "Create Announcement", icon: Plus, action: "create", color: "create" },
//   { title: "Schedule Announcement", icon: CalendarDays, action: "schedule", color: "schedule" },
//   { title: "Save as Draft", icon: FileText, action: "draft", color: "draft" },
//   { title: "Manage Audience", icon: Users, action: "audience", color: "audience" },
//   { title: "Manage Categories", icon: Layers, action: "categories", color: "categories" },
//   { title: "Templates", icon: LayoutGrid, action: "templates", color: "templates" },
// ];

// const DEPARTMENTS = ["All Departments", "Administration", "Cardiology", "Pharmacy", "Radiology"];
// const AUDIENCES = ["All Audience", "All Staff", "Doctors", "Clinical Staff", "Pharmacy Team", "Radiology", "Department Heads"];
// const STATUSES = ["All Status", "Published", "Scheduled", "Draft", "Archived"];

// const CATEGORY_CLASS = { Important: "urgent", Event: "event", Policy: "policy", Circular: "circular", Notice: "notice" };
// const CATEGORY_ICON = { Important: Siren, Event: GraduationCap, Policy: FileText, Circular: Pill, Notice: Wrench };
// const RANGE_DAYS = { "Last 7 days": 7, "Last 30 days": 30, "Last 90 days": 90 };

// const MODES = {
//   create: ["Create Announcement", "Publish Announcement", "Published"],
//   schedule: ["Schedule Announcement", "Schedule", "Scheduled"],
//   draft: ["Save Announcement Draft", "Save Draft", "Draft"],
// };

// const MODAL_FIELDS = [
//   [
//     ["category", "Category", ["Important", "Circular", "Event", "Policy", "Notice"]],
//     ["priority", "Priority", ["High", "Medium", "Low"]],
//   ],
//   [
//     ["audience", "Target Audience", ["All Staff", "Doctors, Clinical Staff", "All Clinical Staff", "Pharmacy Team", "Radiology", "Department Heads"]],
//     ["department", "Department", DEPARTMENTS],
//   ],
// ];

// const EMPTY_FORM = {
//   title: "", description: "", category: "Circular", audience: "All Staff",
//   department: "All Departments", priority: "Medium", date: "",
// };

// const ALERTS = {
//   audience: "Audience management will connect to the hospital staff and department directory.",
//   categories: "Category management will connect to the announcement category settings.",
//   templates: "Announcement templates will be available here.",
// };

// // ---------- HELPERS ----------
// const formatDate = (d) => new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
// const formatTime = (d) => new Date(d).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
// const catClass = (c) => CATEGORY_CLASS[c] || "default";
// const catIcon = (c) => CATEGORY_ICON[c] || FileText;
// const inTab = (i, tab) => tab === "All" || (tab === "Draft" ? i.status === "Draft" : i.category === tab);

// const Overlay = ({ onClose, children }) => (
//   <div className="admin-ann__modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
//     {children}
//   </div>
// );

// function ZapIcon() {
//   return (
//     <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//       <path d="M13 2 3 14h8l-1 8 11-13h-8l0-7Z" />
//     </svg>
//   );
// }

// // ---------- COMPONENT ----------
// export default function AdminAnnouncements() {
//   const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS);
//   const [activeTab, setActiveTab] = useState("All");
//   const [search, setSearch] = useState("");
//   const [department, setDepartment] = useState("All Departments");
//   const [audience, setAudience] = useState("All Audience");
//   const [status, setStatus] = useState("All Status");
//   const [sortOrder, setSortOrder] = useState("Latest First");
//   const [viewMode, setViewMode] = useState("list");
//   const [createMenuOpen, setCreateMenuOpen] = useState(false);
//   const [activeMenu, setActiveMenu] = useState(null);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [modalMode, setModalMode] = useState("create");
//   const [metricsRange, setMetricsRange] = useState("Last 30 days");
//   const [noticeOpen, setNoticeOpen] = useState(false);
//   const [formData, setFormData] = useState(EMPTY_FORM);

//   // ---- derived data ----
//   const filtered = useMemo(() => {
//     const q = search.trim().toLowerCase();
//     return announcements
//       .filter((i) =>
//         inTab(i, activeTab) &&
//         (!q || [i.title, i.description, i.audience].some((s) => s.toLowerCase().includes(q))) &&
//         (department === "All Departments" || i.department === department) &&
//         (audience === "All Audience" || i.audience.toLowerCase().includes(audience.toLowerCase())) &&
//         (status === "All Status" || i.status === status)
//       )
//       .sort((a, b) => (sortOrder === "Latest First" ? new Date(b.date) - new Date(a.date) : new Date(a.date) - new Date(b.date)));
//   }, [announcements, activeTab, search, department, audience, status, sortOrder]);

//   const metrics = useMemo(() => {
//     const days = RANGE_DAYS[metricsRange];
//     const start = days ? new Date(Date.now() - days * 864e5) : null;
//     const scoped = announcements.filter((i) => !start || new Date(i.date) >= start);
//     const count = (s) => scoped.filter((i) => i.status === s).length;
//     return [
//       { title: "Total", value: scoped.length, icon: Megaphone, color: "total" },
//       { title: "Published", value: count("Published"), icon: CheckCircle2, color: "published" },
//       { title: "Scheduled", value: count("Scheduled"), icon: CalendarDays, color: "scheduled" },
//       { title: "Drafts", value: count("Draft"), icon: PencilLine, color: "draft" },
//     ];
//   }, [announcements, metricsRange]);

//   const upcoming = useMemo(() => {
//     const now = new Date();
//     return announcements
//       .filter((i) => i.status !== "Draft" && i.status !== "Archived" && new Date(i.date) >= now)
//       .sort((a, b) => new Date(a.date) - new Date(b.date))
//       .slice(0, 3);
//   }, [announcements]);

//   const pinned = useMemo(() => announcements.find((i) => i.pinned && i.status !== "Archived"), [announcements]);

//   // ---- handlers ----
//   const openCreateModal = (mode = "create") => {
//     setModalMode(mode);
//     setCreateMenuOpen(false);
//     setFormData((p) => ({ ...p, date: "" }));
//     setModalOpen(true);
//   };

//   const handleFormChange = (field, value) => setFormData((p) => ({ ...p, [field]: value }));

//   const handleCreate = (e) => {
//     e.preventDefault();
//     if (!formData.title.trim() || (modalMode === "schedule" && !formData.date)) return;
//     setAnnouncements((p) => [
//       { id: Date.now(), ...formData, status: MODES[modalMode][2], readCount: 0, acknowledgement: false, pinned: false },
//       ...p,
//     ]);
//     setActiveTab("All");
//     setSearch("");
//     setModalOpen(false);
//     setFormData(EMPTY_FORM);
//   };

//   const mutate = (fn) => {
//     setAnnouncements(fn);
//     setActiveMenu(null);
//   };
//   const setItemStatus = (id, s) => mutate((p) => p.map((i) => (i.id === id ? { ...i, status: s } : i)));
//   const togglePin = (id) => mutate((p) => p.map((i) => ({ ...i, pinned: i.id === id ? !i.pinned : false })));
//   const remove = (id) => mutate((p) => p.filter((i) => i.id !== id));

//   const handleQuickAction = (action) =>
//     MODES[action] ? openCreateModal(action) : window.alert(ALERTS[action] || "Coming soon.");

//   const resetFilters = () => {
//     setSearch("");
//     setDepartment("All Departments");
//     setAudience("All Audience");
//     setStatus("All Status");
//     setActiveTab("All");
//   };

//   const filters = [
//     [department, setDepartment, DEPARTMENTS],
//     [audience, setAudience, AUDIENCES],
//     [status, setStatus, STATUSES],
//   ];

//   // ---- render ----
//   return (
//     <section className="admin-ann">
//       <header className="admin-ann__header">
//         <div className="admin-ann__heading">
//           <div className="admin-ann__heading-icon"><Megaphone /></div>
//           <div>
//             <h1>Announcements</h1>
//             <p>Create, schedule and manage official hospital communications.</p>
//           </div>
//         </div>

//         <div className="admin-ann__create-wrap">
//           <button className="admin-ann__create-btn" onClick={() => setCreateMenuOpen((p) => !p)}>
//             <Plus size={19} />
//             <span>Create Announcement</span>
//             <ChevronDown size={17} />
//           </button>

//           {createMenuOpen && (
//             <div className="admin-ann__create-dropdown">
//               {[
//                 ["create", PencilLine, "New Announcement", "Publish immediately"],
//                 ["schedule", CalendarDays, "Schedule Announcement", "Set date and time"],
//                 ["draft", Save, "Save as Draft", "Continue later"],
//               ].map(([mode, Icon, title, sub]) => (
//                 <button key={mode} onClick={() => openCreateModal(mode)}>
//                   <Icon />
//                   <span><strong>{title}</strong><small>{sub}</small></span>
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>
//       </header>

//       <div className="admin-ann__layout">
//         <main className="admin-ann__main">
//           <nav className="admin-ann__tabs">
//             {TABS.map(({ value, label, icon: Icon }) => (
//               <button key={value} className={`admin-ann__tab ${activeTab === value ? "active" : ""}`} onClick={() => setActiveTab(value)}>
//                 <Icon size={17} />
//                 <span>{label}</span>
//                 <small>{announcements.filter((i) => inTab(i, value)).length}</small>
//               </button>
//             ))}
//           </nav>

//           <div className="admin-ann__toolbar">
//             <div className="admin-ann__search">
//               <Search size={18} />
//               <input type="text" placeholder="Search announcements..." value={search} onChange={(e) => setSearch(e.target.value)} />
//               {search && (
//                 <button onClick={() => setSearch("")} aria-label="Clear search"><X size={15} /></button>
//               )}
//             </div>

//             {filters.map(([value, set, options], idx) => (
//               <select key={idx} value={value} onChange={(e) => set(e.target.value)}>
//                 {options.map((o) => <option key={o} value={o}>{o}</option>)}
//               </select>
//             ))}

//             <select className="admin-ann__sort" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
//               <option>Latest First</option>
//               <option>Oldest First</option>
//             </select>

//             <div className="admin-ann__view-toggle">
//               <button className={viewMode === "list" ? "active" : ""} onClick={() => setViewMode("list")} title="List view"><List size={18} /></button>
//               <button className={viewMode === "grid" ? "active" : ""} onClick={() => setViewMode("grid")} title="Grid view"><LayoutGrid size={17} /></button>
//             </div>
//           </div>

//           <div className={`admin-ann__feed ${viewMode === "grid" ? "grid-view" : ""}`}>
//             {filtered.length ? (
//               filtered.map((item) => {
//                 const Icon = catIcon(item.category);
//                 const menu = [
//                   { Icon: Pin, label: `${item.pinned ? "Unpin" : "Pin"} announcement`, fn: () => togglePin(item.id) },
//                   item.status !== "Published" && { Icon: Send, label: "Publish", fn: () => setItemStatus(item.id, "Published") },
//                   item.status !== "Archived" && { Icon: FileText, label: "Archive", fn: () => setItemStatus(item.id, "Archived") },
//                   { Icon: X, label: "Delete", fn: () => remove(item.id), cls: "danger" },
//                 ].filter(Boolean);

//                 return (
//                   <article key={item.id} className={`admin-ann__card ${item.category === "Important" ? "is-urgent" : ""}`}>
//                     <div className={`admin-ann__card-icon ${catClass(item.category)}`}><Icon size={25} /></div>

//                     <div className="admin-ann__card-content">
//                       <div className="admin-ann__card-heading">
//                         <h3 title={item.title}>{item.title}</h3>
//                         <span className={`admin-ann__category ${catClass(item.category)}`}>{item.category}</span>
//                         {item.pinned && <Pin size={13} className="admin-ann__pinned-icon" title="Pinned announcement" />}
//                       </div>
//                       <p className="admin-ann__description" title={item.description}>{item.description}</p>
//                     </div>

//                     <div className="admin-ann__audience" title={item.audience}>
//                       <Users size={17} />
//                       <span>{item.audience}</span>
//                     </div>

//                     <div className="admin-ann__date">
//                       <CalendarDays size={17} />
//                       <div>
//                         <span>{formatDate(item.date)}</span>
//                         <span>{formatTime(item.date)}</span>
//                       </div>
//                     </div>

//                     <div className="admin-ann__status-wrap">
//                       <span className={`admin-ann__status ${item.status.toLowerCase()}`}><span />{item.status}</span>
//                     </div>

//                     <div className="admin-ann__action-wrap">
//                       <button className="admin-ann__more" onClick={() => setActiveMenu(activeMenu === item.id ? null : item.id)} aria-label="Announcement actions">
//                         <MoreVertical size={19} />
//                       </button>

//                       {activeMenu === item.id && (
//                         <div className="admin-ann__action-menu">
//                           {menu.map(({ Icon: I, label, fn, cls }) => (
//                             <button key={label} className={cls} onClick={fn}>
//                               <I size={15} />
//                               {label}
//                             </button>
//                           ))}
//                         </div>
//                       )}
//                     </div>
//                   </article>
//                 );
//               })
//             ) : (
//               <div className="admin-ann__empty">
//                 <Search size={32} />
//                 <h3>No announcements found</h3>
//                 <p>Try changing your search or filter criteria.</p>
//                 <button onClick={resetFilters}>Clear Filters</button>
//               </div>
//             )}
//           </div>

//           <div className="admin-ann__feed-footer">
//             <span>Showing {filtered.length} announcements</span>
//             <span className="admin-ann__live-indicator"><span />Live feed</span>
//           </div>
//         </main>

//         <aside className="admin-ann__aside">
//           <section className="admin-ann__hub-banner">
//             <div className="admin-ann__hub-icon"><Megaphone size={27} /></div>
//             <div className="admin-ann__hub-content">
//               <h2>Communication Hub</h2>
//               <p>Manage hospital-wide announcements, alerts and updates.</p>
//             </div>
//             <div className="admin-ann__hub-decoration">
//               <div className="admin-ann__hub-building"><span>+</span></div>
//               <div className="admin-ann__hub-building small" />
//             </div>
//           </section>

//           <section className="admin-ann__aside-section admin-ann__quick-section">
//             <div className="admin-ann__aside-heading">
//               <ZapIcon />
//               <h3>Quick Actions</h3>
//             </div>
//             <div className="admin-ann__quick-grid">
//               {QUICK_ACTIONS.map(({ action, color, title, icon: Icon }) => (
//                 <button key={action} className={`admin-ann__quick-action ${color}`} onClick={() => handleQuickAction(action)}>
//                   <Icon size={27} />
//                   <span>{title}</span>
//                 </button>
//               ))}
//             </div>
//           </section>

//           <section className="admin-ann__aside-section admin-ann__metrics-section">
//             <div className="admin-ann__aside-heading">
//               <BarChart3 size={20} />
//               <h3>At a Glance</h3>
//               <select className="admin-ann__range-select" value={metricsRange} onChange={(e) => setMetricsRange(e.target.value)}>
//                 {[...Object.keys(RANGE_DAYS), "All time"].map((r) => <option key={r}>{r}</option>)}
//               </select>
//             </div>
//             <div className="admin-ann__metrics-grid">
//               {metrics.map(({ title, value, icon: Icon, color }) => (
//                 <div className={`admin-ann__metric ${color}`} key={title}>
//                   <div className="admin-ann__metric-value">
//                     <Icon size={19} />
//                     <strong>{value}</strong>
//                   </div>
//                   <span>{title}</span>
//                 </div>
//               ))}
//             </div>
//           </section>

//           <section className="admin-ann__aside-section admin-ann__upcoming-section">
//             <div className="admin-ann__aside-heading">
//               <CalendarDays size={20} />
//               <h3>Upcoming Announcements</h3>
//               <button
//                 className="admin-ann__view-all"
//                 onClick={() => {
//                   setStatus("All Status");
//                   setActiveTab("All");
//                   setSortOrder("Oldest First");
//                 }}
//               >
//                 View All
//               </button>
//             </div>

//             {upcoming.length ? (
//               <div className="admin-ann__upcoming-list">
//                 {upcoming.map((item, idx) => {
//                   const d = new Date(item.date);
//                   return (
//                     <div className="admin-ann__upcoming" key={item.id}>
//                       <div className="admin-ann__date-box">
//                         <small>{d.toLocaleDateString("en-IN", { month: "short" }).toUpperCase()}</small>
//                         <strong>{d.toLocaleDateString("en-IN", { day: "2-digit" })}</strong>
//                       </div>
//                       <div className="admin-ann__timeline"><span className={idx === 0 ? "green" : "blue"} /></div>
//                       <div className="admin-ann__upcoming-info">
//                         <strong title={item.title}>{item.title}</strong>
//                         <span>{formatTime(item.date)}</span>
//                       </div>
//                     </div>
//                   );
//                 })}
//               </div>
//             ) : (
//               <div className="admin-ann__upcoming-empty">
//                 <CalendarDays size={22} />
//                 <span>No upcoming announcements</span>
//               </div>
//             )}
//           </section>

//           <section className="admin-ann__pinned-notice">
//             <div className="admin-ann__pinned-heading">
//               <Pin size={22} />
//               <h3>Pinned Notice</h3>
//             </div>
//             <p>{pinned ? pinned.title : "No pinned announcements"}</p>
//             <span className="admin-ann__pinned-description">
//               {pinned ? pinned.description : "Pin an important announcement to display it here."}
//             </span>
//             {pinned && (
//               <button className="admin-ann__pinned-open" onClick={() => setNoticeOpen(true)} aria-label="View pinned announcement">
//                 <ArrowRight size={20} />
//               </button>
//             )}
//           </section>
//         </aside>
//       </div>

//       {noticeOpen && pinned && (
//         <Overlay onClose={() => setNoticeOpen(false)}>
//           <div className="admin-ann__modal admin-ann__notice-modal">
//             <div className="admin-ann__modal-header">
//               <div>
//                 <h2>{pinned.title}</h2>
//                 <p>Important hospital announcement</p>
//               </div>
//               <button onClick={() => setNoticeOpen(false)}><X size={20} /></button>
//             </div>
//             <div className="admin-ann__modal-body">
//               <p>{pinned.description}</p>
//               <span>Audience: {pinned.audience}</span>
//               <span>Published: {formatDate(pinned.date)}</span>
//             </div>
//             <div className="admin-ann__modal-footer">
//               <button className="admin-ann__submit" onClick={() => setNoticeOpen(false)}>Close</button>
//             </div>
//           </div>
//         </Overlay>
//       )}

//       {modalOpen && (
//         <Overlay onClose={() => setModalOpen(false)}>
//           <form className="admin-ann__modal" onSubmit={handleCreate}>
//             <div className="admin-ann__modal-header">
//               <div>
//                 <h2>{MODES[modalMode][0]}</h2>
//                 <p>Compose and distribute an official hospital update.</p>
//               </div>
//               <button type="button" onClick={() => setModalOpen(false)}><X size={20} /></button>
//             </div>

//             <div className="admin-ann__modal-body">
//               <label>
//                 Announcement Title
//                 <input required value={formData.title} onChange={(e) => handleFormChange("title", e.target.value)} placeholder="Enter announcement title" />
//               </label>

//               <label>
//                 Description
//                 <textarea rows={4} value={formData.description} onChange={(e) => handleFormChange("description", e.target.value)} placeholder="Write announcement details..." />
//               </label>

//               {MODAL_FIELDS.map((row, idx) => (
//                 <div className="admin-ann__modal-row" key={idx}>
//                   {row.map(([field, label, options]) => (
//                     <label key={field}>
//                       {label}
//                       <select value={formData[field]} onChange={(e) => handleFormChange(field, e.target.value)}>
//                         {options.map((o) => <option key={o}>{o}</option>)}
//                       </select>
//                     </label>
//                   ))}
//                 </div>
//               ))}

//               {modalMode === "schedule" && (
//                 <label>
//                   Scheduled Date & Time
//                   <input type="datetime-local" required value={formData.date} onChange={(e) => handleFormChange("date", e.target.value)} />
//                 </label>
//               )}
//             </div>

//             <div className="admin-ann__modal-footer">
//               <button type="button" className="admin-ann__cancel" onClick={() => setModalOpen(false)}>Cancel</button>
//               <button type="submit" className="admin-ann__submit">{MODES[modalMode][1]}</button>
//             </div>
//           </form>
//         </Overlay>
//       )}
//     </section>
//   );
// }
