import React, { useEffect, useMemo, useRef, useState, } from "react";

import {
  Search, Users, Building2, BriefcaseBusiness, Activity, Clock3, Stethoscope, Eye, Pencil, MoreHorizontal, Mail, Phone, CalendarDays, ArrowLeftRight, ShieldCheck, Ban, Trash2, ChevronDown, ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, LayoutGrid, List, Plus, RotateCcw, X, Check, Star, UserRound, BadgeCheck, Settings2, IdCard, HeartPlus, Headset,
} from "lucide-react";

import doc from "../../../assets/home/doc6.png";
import "../../../styles/Admin/Staff/Admin-StaffDirectory.css";

const INITIAL_STAFF = [
  {
    id: "EMP001",
    name: "Dr. Sarah Turner",
    designation: "Chief Medical Officer",
    department: "General Medicine",
    type: "Doctor",
    icon: Stethoscope,
    employment: "Full-Time",
    status: "On Duty",
    shift: "Morning",
    email: "s.turner@amshospital.com",
    phone: "+91 98765 43210",
    description:
      "Leads our medical team and specializes in internal medicine with over 15 years of experience.",
    image: "",
    joined: "2021-03-12",
  },
  {
    id: "EMP002",
    name: "Dr. Michael Martin",
    designation: "Head of Surgery",
    department: "Surgery",
    type: "Doctor",
    icon: Stethoscope,
    employment: "Full-Time",
    status: "On Duty",
    shift: "Morning",
    email: "m.martin@amshospital.com",
    phone: "+91 98765 43211",
    description:
      "Renowned surgeon with a reputation for precision and patient-focused care.",
    image: "",
    joined: "2020-06-18",
  },
  {
    id: "EMP003",
    name: "Dr. Emily Adams, RN",
    designation: "Head Nurse",
    department: "Nursing",
    type: "Nurse",
    icon: HeartPlus,
    employment: "Full-Time",
    status: "On Duty",
    shift: "Morning",
    email: "e.adams@amshospital.com",
    phone: "+91 98765 43212",
    description:
      "Dedicated registered nurse with a passion for patient care and team leadership.",
    image: "",
    joined: "2022-01-05",
  },
  {
    id: "EMP004",
    name: "James Wilson",
    designation: "Billing and Finance Manager",
    department: "Finance",
    type: "Receptionist",
    icon: Headset,
    employment: "Full-Time",
    status: "On Duty",
    shift: "General",
    email: "j.wilson@amshospital.com",
    phone: "+91 98765 43213",
    description:
      "Manages billing, insurance claims and financial planning for the hospital.",
    image: "",
    joined: "2021-08-14",
  },
  {
    id: "EMP005",
    name: "Dr. Robert Johnson",
    designation: "Pediatrician",
    department: "Pediatrics",
    type: "Doctor",
    icon: Stethoscope,
    employment: "Full-Time",
    status: "On Duty",
    shift: "Morning",
    email: "r.johnson@amshospital.com",
    phone: "+91 98765 43214",
    description:
      "Pediatric specialist dedicated to the health and well-being of young patients.",
    image: "",
    joined: "2022-02-22",
  },
  {
    id: "EMP006",
    name: "Linda Martinez",
    designation: "Front Desk Manager",
    department: "Administration",
    type: "Administrator",
    icon: Building2,
    employment: "Full-Time",
    status: "On Duty",
    shift: "General",
    email: "l.martinez@amshospital.com",
    phone: "+91 98765 43215",
    description:
      "Oversees front desk operations and ensures a smooth patient experience.",
    image: "",
    joined: "2021-09-10",
  },
  {
    id: "EMP007",
    name: "Dr. David Miller",
    designation: "Cardiologist",
    department: "Cardiology",
    type: "Doctor",
    icon: Stethoscope,
    employment: "Full-Time",
    status: "On Leave",
    shift: "Morning",
    email: "d.miller@amshospital.com",
    phone: "+91 98765 43216",
    description:
      "Cardiologist focused on heart health and cardiovascular care.",
    image: "",
    joined: "2019-04-11",
  },
  {
    id: "EMP008",
    name: "Dr. Daniel Turner",
    designation: "Orthopedic Surgeon",
    department: "Orthopedics",
    type: "Doctor",
    icon: Stethoscope,
    employment: "Full-Time",
    status: "On Duty",
    shift: "Evening",
    email: "d.turner@amshospital.com",
    phone: "+91 98765 43217",
    description:
      "Orthopedic specialist focused on musculoskeletal health and recovery.",
    image: "",
    joined: "2020-07-08",
  },
  {
    id: "EMP009",
    name: "Dr. Amanda Baker",
    designation: "Dermatologist",
    department: "Dermatology",
    type: "Doctor",
    icon: Stethoscope,
    employment: "Part-Time",
    status: "On Duty",
    shift: "Morning",
    email: "a.baker@amshospital.com",
    phone: "+91 98765 43218",
    description:
      "Specializes in dermatology, focusing on skin health and conditions.",
    image: "",
    joined: "2022-11-19",
  },
  {
    id: "EMP010",
    name: "Dr. Susan Davis",
    designation: "Gynecologist",
    department: "Gynecology",
    type: "Doctor",
    icon: Stethoscope,
    employment: "Full-Time",
    status: "On Duty",
    shift: "Morning",
    email: "s.davis@amshospital.com",
    phone: "+91 98765 43219",
    description:
      "Specializes in women's health and comprehensive gynecological care.",
    image: "",
    joined: "2021-05-16",
  },
  {
    id: "EMP011",
    name: "Robert Green",
    designation: "Admin Officer",
    department: "Administration",
    type: "Administrator",
    icon: Building2,
    employment: "Full-Time",
    status: "On Duty",
    shift: "General",
    email: "r.green@amshospital.com",
    phone: "+91 98765 43220",
    description:
      "Responsible for hospital data management and administrative operations.",
    image: "",
    joined: "2021-12-03",
  },
  {
    id: "EMP012",
    name: "Lisa Walker",
    designation: "Administrative Assistant",
    department: "Administration",
    type: "Administrator",
    icon: Building2,
    employment: "Contract",
    status: "On Leave",
    shift: "General",
    email: "l.walker@amshospital.com",
    phone: "+91 98765 43221",
    description:
      "Assists with administrative operations and departmental coordination.",
    image: doc,
    joined: "2023-03-20",
  },
];

const DEPARTMENTS = [
  "General Medicine",
  "Surgery",
  "Nursing",
  "Finance",
  "Pediatrics",
  "Administration",
  "Cardiology",
  "Orthopedics",
  "Dermatology",
  "Gynecology",
  "Pharmacy",
  "Laboratory",
  "Radiology",
  "Emergency",
  "Housekeeping",
  "Security",
  "Maintenance",
  "Inventory",
];

const EMPLOYMENT_TYPES = [
  "Full-Time",
  "Part-Time",
  "Contract",
  "Intern",
];

const SHIFTS = [
  "Morning",
  "Evening",
  "Night",
  "General",
];

const OPERATIONS = [
  {
    label: "View Profile",
    action: "view",
    icon: Eye,
  },
  {
    label: "Edit Details",
    action: "edit",
    icon: Pencil,
  },
  {
    label: "Transfer Department",
    action: "transfer",
    icon: ArrowLeftRight,
  },
  {
    label: "Manage Access",
    action: "access",
    icon: ShieldCheck,
  },
  {
    label: "View Schedule",
    action: "schedule",
    icon: CalendarDays,
  },
  {
    label: "Deactivate",
    action: "deactivate",
    icon: Ban,
  },
  {
    label: "Remove Employee",
    action: "remove",
    icon: Trash2,
    danger: true,
  },
];

/* =========================================
   STAFF CARD
========================================= */

function StaffCard({ staff, menuOpen, favourite, onMenu, onAction }) {
  const [imageError, setImageError] = useState(false);
  const StaffIcon = staff.icon || Users;

  return (
    <article className="asd-card">
      <div className="asd-card-main">
        <div className="asd-card-photo-wrap">
          {staff.image && !imageError ? (
            <img
              src={staff.image}
              alt={staff.name}
              className="asd-card-photo"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="asd-card-initials">
              {staff.name
                .split(" ")
                .filter(Boolean)
                .slice(0, 2)
                .map((word) => word[0])
                .join("")
                .replace(".", "")}
            </div>
          )}
        </div>

        <div className="asd-card-info">
          <div className="asd-card-heading">
            <span className={`asd-type-badge ${staff.type?.toLowerCase().replace(/\s+/g, "-")}`}>
              {/* {staff.type === "Doctor" ? (
                <Stethoscope size={13} />
              ) : (
                <Users size={13} />
              )} */}
              <StaffIcon size={13}/>
              {staff.type}
            </span>
            <div className="asd-menu-wrapper">
              <button
                className={`asd-action-btn more ${menuOpen ? "selected" : ""
                  }`}
                onClick={() => onMenu(staff.id)}
                aria-label="More operations"
                aria-expanded={menuOpen}
              >
                <MoreHorizontal size={15} />
              </button>
              {menuOpen && (
                <div
                  className="asd-context-menu"
                  onClick={(e) => e.stopPropagation()}
                >

                  <div className="asd-menu-heading">
                    Employee Operations
                  </div>

                  {OPERATIONS.map((item) => {
                    const Icon = item.icon;

                    return (
                      <button
                        key={item.action}
                        className={`asd-menu-item ${item.danger ? "danger" : ""
                          }`}
                        onClick={() =>
                          onAction(item.action, staff)
                        }
                      >
                        <Icon size={15} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}

                </div>
              )}
            </div>
            {/* <button
              className={`asd-favourite ${
                favourite ? "selected" : ""
              }`}
              title="Add to favourites"
              onClick={() => onAction("favourite", staff)}
            >
              <Star
                size={17}
                fill={favourite ? "currentColor" : "none"}
              />
            </button> */}
          </div>

          <h3 className="asd-card-name">
            {staff.name}
          </h3>

          {/* <p className="asd-card-designation">
            {staff.designation}
          </p> */}

          <div className="asd-card-department-row">

            {/* DEPARTMENT */}
            <div className="asd-card-department">
              <Building2 size={15} />
              <span>{staff.department}</span>
            </div>

            {/* DIVIDER */}
            <span className="asd-department-divider" />

            {/* EMPLOYEE ID */}
            <div className="asd-employee-id">
              <IdCard size={15} />
              <span>{staff.id}</span>
            </div>

          </div>

        </div>
      </div>

      {/* EMPLOYEE ID + STATUS */}

      <div className="asd-card-meta">

        <div className="asd-meta-item">
          <i className={`asd-status-dot ${staff.status === "On Duty"
            ? "active"
            : staff.status === "On Leave"
              ? "leave"
              : "inactive"
            }`} />
          <div className="asd-meta-value status-item">
            <strong>{staff.status}</strong>
            <span className="asd-meta-label">
              Current Status
            </span>
          </div>
        </div>

        <span className="asd-meta-divider" />

        <div className="asd-meta-item">
          <BriefcaseBusiness size={18} strokeWidth={1.6} />
          <div className="asd-meta-value">
            <strong>{staff.employment || "Not Specified"}</strong>
            <span className="asd-meta-label">
              Employment
            </span>
          </div>
        </div>

        <span className="asd-meta-divider" />

        <div className="asd-meta-item">
          <CalendarDays size={18} strokeWidth={1.6} />
          <div className="asd-meta-value">
            <strong>
              {staff.joined
                ? new Date(staff.joined).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric"
                })
                : "Not Available"}
            </strong>
            <span className="asd-meta-label">
              Joined On
            </span>
          </div>
        </div>

      </div>

      {/* DESCRIPTION */}

      {/* <p className="asd-card-description">
        {staff.description}
      </p> */}

      {/* CONTACT */}

      <div className="asd-card-contact">

        <a href={`tel:${staff.phone}`} title={staff.phone}>
          <div className="asd-contact-icon">
            <Phone size={15} />
          </div>
          <span>{staff.phone || "No phone"}</span>
        </a>

        <div className="asd-contact-divider" />

        <a href={`mailto:${staff.email}`} title={staff.email}>
          <div className="asd-contact-icon">
            <Mail size={15} />
          </div>
          <span>{staff.email || "No email"}</span>
        </a>
      </div>



      {/* ACTIONS */}

      <div className="asd-card-actions ">

        {/* <button
          className="asd-action-btn view"
          onClick={() => onAction("view", staff)}
        >
          <Eye size={15} />
          View
        </button> */}

        <button
          className="asd-action-btn edit"
          onClick={() => onAction("edit", staff)}
        >
          <Pencil size={15} />
          Edit
        </button>



      </div>

    </article>
  );
}

function StaffModal({
  staff,
  mode,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(() => ({
    id: staff?.id || "",
    name: staff?.name || "",
    designation: staff?.designation || "",
    department: staff?.department || "General Medicine",
    type: staff?.type || "Doctor",
    employment: staff?.employment || "Full-Time",
    status: staff?.status || "On Duty",
    shift: staff?.shift || "Morning",
    email: staff?.email || "",
    phone: staff?.phone || "",
    description: staff?.description || "",
    image: staff?.image || "",
    joined: staff?.joined || new Date().toISOString().slice(0, 10),
  }));

  const readOnly = mode === "view";

  const update = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div
      className="asd-modal-backdrop"
      onMouseDown={onClose}
    >

      <form
        className="asd-modal"
        onSubmit={handleSubmit}
        onMouseDown={(e) => e.stopPropagation()}
      >

        <div className="asd-modal-header">

          <div>
            <span>PEOPLE & ORGANISATION</span>

            <h2>
              {mode === "view"
                ? "Employee Profile"
                : mode === "add"
                  ? "Add New Staff"
                  : "Edit Employee"}
            </h2>
          </div>

          <button
            type="button"
            className="asd-modal-close"
            onClick={onClose}
          >
            <X size={19} />
          </button>

        </div>

        <div className="asd-modal-body">

          {mode === "view" && (
            <div className="asd-profile-summary">

              <div className="asd-profile-avatar">
                {form.name
                  .split(" ")
                  .filter(Boolean)
                  .slice(0, 2)
                  .map((v) => v[0])
                  .join("")
                  .replace(".", "")}
              </div>

              <div>
                <h3>{form.name}</h3>
                <p>{form.designation}</p>
                <span>{form.id}</span>
              </div>

              <BadgeCheck size={22} />
            </div>
          )}

          <div className="asd-form-grid">

            <label>
              Employee Name
              <input
                required
                value={form.name}
                disabled={readOnly}
                onChange={(e) => update("name", e.target.value)}
                placeholder="Enter employee name"
              />
            </label>

            <label>
              Designation
              <input
                required
                value={form.designation}
                disabled={readOnly}
                onChange={(e) =>
                  update("designation", e.target.value)
                }
                placeholder="Enter designation"
              />
            </label>

            <label>
              Department
              <select
                value={form.department}
                disabled={readOnly}
                onChange={(e) =>
                  update("department", e.target.value)
                }
              >
                {DEPARTMENTS.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>

            <label>
              Employee Category
              <select
                value={form.type}
                disabled={readOnly}
                onChange={(e) => update("type", e.target.value)}
              >
                <option>Doctor</option>
                <option>Staff</option>
              </select>
            </label>

            <label>
              Employment Type
              <select
                value={form.employment}
                disabled={readOnly}
                onChange={(e) =>
                  update("employment", e.target.value)
                }
              >
                {EMPLOYMENT_TYPES.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>

            <label>
              Employment Status
              <select
                value={form.status}
                disabled={readOnly}
                onChange={(e) =>
                  update("status", e.target.value)
                }
              >
                <option>On Duty</option>
                <option>On Leave</option>
                <option>Off Duty</option>
                <option>Inactive</option>
              </select>
            </label>

            <label>
              Shift
              <select
                value={form.shift}
                disabled={readOnly}
                onChange={(e) =>
                  update("shift", e.target.value)
                }
              >
                {SHIFTS.map((v) => (
                  <option key={v}>{v}</option>
                ))}
              </select>
            </label>

            <label>
              Joining Date
              <input
                type="date"
                value={form.joined}
                disabled={readOnly}
                onChange={(e) =>
                  update("joined", e.target.value)
                }
              />
            </label>

            <label>
              Email Address
              <input
                type="email"
                value={form.email}
                disabled={readOnly}
                onChange={(e) => update("email", e.target.value)}
                placeholder="employee@amshospital.com"
              />
            </label>

            <label>
              Phone Number
              <input
                value={form.phone}
                disabled={readOnly}
                onChange={(e) => update("phone", e.target.value)}
                placeholder="+91 XXXXX XXXXX"
              />
            </label>

            <label className="asd-form-full">
              Profile Image URL
              <input
                value={form.image}
                disabled={readOnly}
                onChange={(e) => update("image", e.target.value)}
                placeholder="https://..."
              />
            </label>

          </div>

          <label className="asd-description-field">
            Employee Description
            <textarea
              rows={3}
              value={form.description}
              disabled={readOnly}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Enter employee details..."
            />
          </label>

        </div>

        <div className="asd-modal-footer">

          <button
            type="button"
            className="asd-secondary-btn"
            onClick={onClose}
          >
            Close
          </button>

          {!readOnly && (
            <button
              type="submit"
              className="asd-primary-btn"
            >
              <Check size={16} />
              {mode === "add" ? "Add Employee" : "Save Changes"}
            </button>
          )}

        </div>

      </form>
    </div>
  );
}

/* =========================================
   MAIN STAFF DIRECTORY
========================================= */

export default function AdminStaffDirectory() {

  const gridRef = useRef(null);
  const toastTimer = useRef(null);

  const [staff, setStaff] = useState(INITIAL_STAFF);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All Departments");
  const [designation, setDesignation] = useState("All Designations");
  const [employment, setEmployment] = useState("All Types");
  const [status, setStatus] = useState("All Status");
  const [shift, setShift] = useState("All Shifts");
  const [filterOpen, setFilterOpen] = useState(false);

  /* SORTING + DISPLAY */

  const [sortBy, setSortBy] = useState("Recently Added");
  const [viewMode, setViewMode] = useState("grid");

  /* DYNAMIC GRID */

  const [gridSize, setGridSize] = useState({
    columns: 1,
    rows: 1,
  });

  const [currentPage, setCurrentPage] = useState(1);

  /* CARD OPERATIONS */

  const [openMenu, setOpenMenu] = useState(null);
  const [favourites, setFavourites] = useState([]);

  /* MODAL + FEEDBACK */

  const [modal, setModal] = useState(null);
  const [notice, setNotice] = useState("");

  /* =====================================
     TOAST
  ===================================== */

  const notify = (message) => {
    setNotice(message);

    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }

    toastTimer.current = setTimeout(() => {
      setNotice("");
    }, 2800);
  };

  useEffect(() => {
    return () => clearTimeout(toastTimer.current);
  }, []);

  /* =====================================
     DYNAMIC GRID MEASUREMENT
  ===================================== */

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;

    const GAP = 12;
    const MIN_CARD_WIDTH = 320;
    const MIN_CARD_HEIGHT = viewMode === "grid" ? 180 : 112;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;

      if (!width || !height) return;

      const columns =
        viewMode === "list"
          ? 1
          : Math.max(
            1,
            Math.floor(
              (width + GAP) / (MIN_CARD_WIDTH + GAP)
            )
          );

      const rows = Math.max(
        1,
        Math.floor(
          (height + GAP) / (MIN_CARD_HEIGHT + GAP)
        )
      );

      setGridSize((prev) => {
        if (
          prev.columns === columns &&
          prev.rows === rows
        ) {
          return prev;
        }

        return { columns, rows };
      });
    });

    observer.observe(el);

    return () => observer.disconnect();
  }, [viewMode]);

  /* =====================================
     FILTER OPTIONS
  ===================================== */

  const departments = useMemo(
    () => [
      "All Departments",
      ...new Set(staff.map((p) => p.department).filter(Boolean)),
    ],
    [staff]
  );

  const designations = useMemo(
    () => [
      "All Designations",
      ...new Set(staff.map((p) => p.designation).filter(Boolean)),
    ],
    [staff]
  );

  const activeFilterCount = [
    department !== "All Departments",
    designation !== "All Designations",
    employment !== "All Types",
    status !== "All Status",
    shift !== "All Shifts",
  ].filter(Boolean).length;

  /* =====================================
     SEARCH + FILTER + SORT
  ===================================== */

  const filteredStaff = useMemo(() => {
    let result = [...staff];

    const query = search.trim().toLowerCase();

    if (query) {
      result = result.filter((person) =>
        [
          person.name,
          person.id,
          person.designation,
          person.department,
          person.email,
          person.phone,
          person.type,
        ].some((value) =>
          String(value || "").toLowerCase().includes(query)
        )
      );
    }

    if (department !== "All Departments") {
      result = result.filter(
        (p) => p.department === department
      );
    }

    if (designation !== "All Designations") {
      result = result.filter(
        (p) => p.designation === designation
      );
    }

    if (employment !== "All Types") {
      result = result.filter(
        (p) => p.employment === employment
      );
    }

    if (status !== "All Status") {
      result = result.filter(
        (p) => p.status === status
      );
    }

    if (shift !== "All Shifts") {
      result = result.filter(
        (p) => p.shift === shift
      );
    }

    if (sortBy === "Name (A–Z)") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "Name (Z–A)") {
      result.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === "Department") {
      result.sort((a, b) =>
        a.department.localeCompare(b.department)
      );
    } else if (sortBy === "Recently Added") {
      result.sort(
        (a, b) =>
          new Date(b.joined || 0) - new Date(a.joined || 0)
      );
    }

    return result;
  }, [
    staff,
    search,
    department,
    designation,
    employment,
    status,
    shift,
    sortBy,
  ]);

  /* =====================================
     SPACE-AWARE PAGINATION
  ===================================== */

  const pageSize = gridSize.columns * gridSize.rows;
  const totalPages = Math.max(
    1,
    Math.ceil(filteredStaff.length / pageSize)
  );

  const currentPageSafe = Math.min(
    currentPage,
    totalPages
  );

  useEffect(() => {
    setCurrentPage((prev) =>
      Math.min(prev, totalPages)
    );
  }, [totalPages]);

  const startIndex = (currentPageSafe - 1) * pageSize;

  const endIndex = Math.min(
    startIndex + pageSize,
    filteredStaff.length
  );

  const pageStaff = filteredStaff.slice(
    startIndex,
    endIndex
  );

  const startRecord = filteredStaff.length
    ? startIndex + 1
    : 0;

  /* =====================================
     FILTER HANDLERS
  ===================================== */

  const changeFilter = (setter, value) => {
    setter(value);
    setCurrentPage(1);
    setOpenMenu(null);
  };

  const resetFilters = () => {
    setSearch("");
    setDepartment("All Departments");
    setDesignation("All Designations");
    setEmployment("All Types");
    setStatus("All Status");
    setShift("All Shifts");
    setSortBy("Recently Added");
    setCurrentPage(1);
    setOpenMenu(null);
    setFilterOpen(false);
  };

  /* =====================================
     MENU HANDLER
  ===================================== */

  const toggleMenu = (id) => {
    setOpenMenu((prev) =>
      prev === id ? null : id
    );
  };

  /* =====================================
     EMPLOYEE OPERATIONS
  ===================================== */

  const handleAction = (action, person) => {
    setOpenMenu(null);

    if (action === "view" || action === "edit") {
      setModal({
        mode: action,
        staff: person,
      });

      return;
    }

    if (action === "favourite") {
      setFavourites((prev) =>
        prev.includes(person.id)
          ? prev.filter((id) => id !== person.id)
          : [...prev, person.id]
      );

      return;
    }

    if (action === "deactivate") {
      const confirmed = window.confirm(
        `Deactivate ${person.name}?`
      );

      if (!confirmed) return;

      setStaff((prev) =>
        prev.map((p) =>
          p.id === person.id
            ? { ...p, status: "Inactive" }
            : p
        )
      );

      notify("Employee marked as inactive.");
      return;
    }

    if (action === "remove") {
      const confirmed = window.confirm(
        `Remove ${person.name} from the local directory? This action cannot be undone here.`
      );

      if (!confirmed) return;

      setStaff((prev) =>
        prev.filter((p) => p.id !== person.id)
      );

      notify("Employee removed from the local directory.");
      return;
    }

    if (action === "transfer") {
      const newDepartment = window.prompt(
        `Enter the new department for ${person.name}:`,
        person.department
      );

      if (!newDepartment) return;

      if (!DEPARTMENTS.includes(newDepartment)) {
        notify("Please enter a valid department name.");
        return;
      }

      setStaff((prev) =>
        prev.map((p) =>
          p.id === person.id
            ? { ...p, department: newDepartment }
            : p
        )
      );

      notify("Department updated.");
      return;
    }

    if (action === "access") {
      notify("Connect the role and permission management module.");
      return;
    }

    if (action === "schedule") {
      notify("Connect the staff scheduling module.");
      return;
    }
  };

  /* =====================================
     SAVE EMPLOYEE
  ===================================== */

  const saveStaff = (updated) => {
    if (modal.mode === "add") {
      const newStaff = {
        ...updated,
        id: `EMP${String(Date.now()).slice(-6)}`,
      };

      setStaff((prev) => [
        newStaff,
        ...prev,
      ]);

      setCurrentPage(1);

      notify("New employee added successfully.");
    }

    if (modal.mode === "edit") {
      setStaff((prev) =>
        prev.map((p) =>
          p.id === updated.id ? updated : p
        )
      );

      notify("Employee details updated.");
    }

    setModal(null);
  };

  /* =====================================
     PAGINATION
  ===================================== */

  const goToPage = (page) => {
    setCurrentPage(
      Math.max(1, Math.min(page, totalPages))
    );
  };

  /* =====================================
     RENDER
  ===================================== */

  return (
    <div
      className="asd-page"
      onClick={() => {
        if (openMenu) setOpenMenu(null);
        if (filterOpen) setFilterOpen(false);
      }}
    >

      {/* =================================
          COMPACT STAFF DIRECTORY TOOLBAR
      ================================= */}

      <header className="asd-compact-header">

        {/* PAGE IDENTITY */}
        <div className="asd-compact-identity">
          <div className="asd-compact-icon">
            <Users size={22} />
          </div>

          <div className="asd-compact-heading">
            <div className="asd-breadcrumb">
              {/* <br/> */}
              ADMINISTRATION <span>/</span> PEOPLE & ORGANISATION
            </div>

            <h1>Staff Directory</h1>
            <p>
              <br />
              {/* Manage and explore your hospital workforce */}

            </p>
          </div>
        </div>

        {/* SINGLE-ROW CONTROLS */}
        <div className="asd-compact-controls">

          {/* SEARCH */}
          <div className="asd-compact-search">
            <Search size={18} />

            <input
              type="search"
              placeholder="Search staff, ID, role or department..."
              value={search}
              onChange={(e) =>
                changeFilter(setSearch, e.target.value)
              }
            />

            {search && (
              <button
                type="button"
                onClick={() => changeFilter(setSearch, "")}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* CONSOLIDATED FILTERS */}
          <div className="asd-compact-filter-wrapper">
            <button
              type="button"
              className={`asd-compact-filter-btn ${filterOpen ? "active" : ""}`}
              onClick={(e) => {
                e.stopPropagation();
                setFilterOpen((prev) => !prev);
              }}
              aria-expanded={filterOpen}
              aria-haspopup="true"
            >
              <Settings2 size={17} />
              <span>Filters</span>

              {activeFilterCount > 0 && (
                <span className="asd-filter-count">
                  {activeFilterCount}
                </span>
              )}

              <ChevronDown
                size={14}
                className={filterOpen ? "rotated" : ""}
              />
            </button>

            {filterOpen && (
              <div
                className="asd-compact-filter-panel"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="asd-filter-panel-header">
                  <div>
                    <h3>Filter Staff</h3>
                    <p>Refine your employee directory</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setFilterOpen(false)}
                    aria-label="Close filters"
                  >
                    <X size={17} />
                  </button>
                </div>

                <div className="asd-filter-panel-grid">

                  <label>
                    <span><Building2 size={14} /> Department</span>
                    <select
                      value={department}
                      onChange={(e) =>
                        changeFilter(setDepartment, e.target.value)
                      }
                    >
                      {departments.map((v) => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    <span><BriefcaseBusiness size={14} /> Designation</span>
                    <select
                      value={designation}
                      onChange={(e) =>
                        changeFilter(setDesignation, e.target.value)
                      }
                    >
                      {designations.map((v) => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    <span><UserRound size={14} /> Employment Type</span>
                    <select
                      value={employment}
                      onChange={(e) =>
                        changeFilter(setEmployment, e.target.value)
                      }
                    >
                      <option>All Types</option>
                      {EMPLOYMENT_TYPES.map((v) => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </label>

                  <label>
                    <span><Activity size={14} /> Employment Status</span>
                    <select
                      value={status}
                      onChange={(e) =>
                        changeFilter(setStatus, e.target.value)
                      }
                    >
                      <option>All Status</option>
                      <option>On Duty</option>
                      <option>On Leave</option>
                      <option>Off Duty</option>
                      <option>Inactive</option>
                    </select>
                  </label>

                  <label>
                    <span><Clock3 size={14} /> Shift</span>
                    <select
                      value={shift}
                      onChange={(e) =>
                        changeFilter(setShift, e.target.value)
                      }
                    >
                      <option>All Shifts</option>
                      {SHIFTS.map((v) => (
                        <option key={v} value={v}>{v}</option>
                      ))}
                    </select>
                  </label>

                </div>

                <div className="asd-filter-panel-footer">
                  <span>{activeFilterCount} active filters</span>
                  <button type="button" onClick={resetFilters}>
                    <RotateCcw size={14} />
                    Clear all
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RESET SEARCH + FILTERS */}
          <button
            type="button"
            className="asd-compact-reset"
            onClick={resetFilters}
            title="Reset search and filters"
          >
            <RotateCcw size={17} />
            <span>Reset</span>
          </button>

          {/* GRID / LIST VIEW */}
          <div className="asd-compact-view-toggle">
            <button
              type="button"
              className={viewMode === "grid" ? "active" : ""}
              onClick={() => {
                setViewMode("grid");
                setCurrentPage(1);
              }}
              title="Grid view"
              aria-label="Grid view"
            >
              <LayoutGrid size={17} />
            </button>

            <button
              type="button"
              className={viewMode === "list" ? "active" : ""}
              onClick={() => {
                setViewMode("list");
                setCurrentPage(1);
              }}
              title="List view"
              aria-label="List view"
            >
              <List size={18} />
            </button>
          </div>

          {/* ADD STAFF */}
          <button
            type="button"
            className="asd-compact-add-btn"
            onClick={() =>
              setModal({
                mode: "add",
                staff: null,
              })
            }
          >
            <Plus size={18} />
            <span>Add Staff</span>
          </button>

        </div>
      </header>

      {/* =================================
          RESULTS + SORT
      ================================= */}

      {/* <section className="asd-results-toolbar">

        <div className="asd-results-info">
          Showing <strong>{startRecord}–{endIndex}</strong> of{" "}
          <strong>{filteredStaff.length}</strong> employees
        </div>

        <div className="asd-results-controls">

          <label>
            Sort by

            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value);
                setCurrentPage(1);
              }}
            >
              <option>Recently Added</option>
              <option>Name (A–Z)</option>
              <option>Name (Z–A)</option>
              <option>Department</option>
            </select>
          </label>

          <span className="asd-result-count">
            {gridSize.columns} × {gridSize.rows} Grid
          </span>

        </div>

      </section> */}

      {/* =================================
          DIRECTORY WORKSPACE
      ================================= */}

      <div className="asd-directory-body">

        <main
          ref={gridRef}
          className={`asd-staff-grid ${viewMode === "list" ? "list-view" : ""
            }`}
          style={{
            "--asd-columns": gridSize.columns,
            "--asd-rows": gridSize.rows,
          }}
        >

          {pageStaff.length > 0 ? (

            pageStaff.map((person) => (

              <div
                key={person.id}
                className={`asd-staff-item ${openMenu === person.id ? "menu-active" : ""
                  }`}
                onClick={(e) => e.stopPropagation()}
              >

                <StaffCard
                  staff={person}
                  menuOpen={openMenu === person.id}
                  favourite={favourites.includes(person.id)}
                  onMenu={toggleMenu}
                  onAction={handleAction}
                />

              </div>

            ))

          ) : (

            <div className="asd-empty-state">

              <div className="asd-empty-icon">
                <Search size={27} />
              </div>

              <h3>No staff members found</h3>

              <p>
                Try changing your search or filter criteria.
              </p>

              <button onClick={resetFilters}>
                Clear all filters
              </button>

            </div>

          )}

        </main>

        {/* =================================
            DYNAMIC PAGINATION
        ================================= */}

        {filteredStaff.length > 0 && (

          <footer className="asd-pagination">

            <div className="asd-pagination-info">

              <span>
                Showing{" "}
                <strong>{startRecord}–{endIndex}</strong>{" "}
                of{" "}
                <strong>{filteredStaff.length}</strong> staff
              </span>

              {/* <span className="asd-grid-capacity">
                {gridSize.columns} × {gridSize.rows}
              </span> */}

            </div>

            <div className="asd-pagination-buttons">

              <button
                disabled={currentPageSafe === 1}
                onClick={() => goToPage(1)}
                title="First page"
              >
                <ChevronsLeft size={17} />
              </button>

              <button
                disabled={currentPageSafe === 1}
                onClick={() =>
                  goToPage(currentPageSafe - 1)
                }
                title="Previous page"
              >
                <ChevronLeft size={17} />
              </button>

              {Array.from(
                { length: Math.min(totalPages, 5) },
                (_, i) => {
                  const start = Math.min(
                    Math.max(1, currentPageSafe - 2),
                    Math.max(1, totalPages - 4)
                  );

                  const number = start + i;

                  return (
                    <button
                      key={number}
                      className={
                        currentPageSafe === number
                          ? "active"
                          : ""
                      }
                      onClick={() => goToPage(number)}
                    >
                      {number}
                    </button>
                  );
                }
              )}

              {totalPages > 5 && (
                <>
                  <span className="asd-page-dots">
                    ...
                  </span>

                  <button
                    onClick={() => goToPage(totalPages)}
                    className={
                      currentPageSafe === totalPages
                        ? "active"
                        : ""
                    }
                  >
                    {totalPages}
                  </button>
                </>
              )}

              <button
                disabled={currentPageSafe === totalPages}
                onClick={() =>
                  goToPage(currentPageSafe + 1)
                }
                title="Next page"
              >
                <ChevronRight size={17} />
              </button>

              <button
                disabled={currentPageSafe === totalPages}
                onClick={() => goToPage(totalPages)}
                title="Last page"
              >
                <ChevronsRight size={17} />
              </button>

            </div>

          </footer>

        )}

      </div>

      {/* =================================
          EMPLOYEE MODAL
      ================================= */}

      {modal && (
        <StaffModal
          staff={modal.staff}
          mode={modal.mode}
          onClose={() => setModal(null)}
          onSave={saveStaff}
        />
      )}

      {/* =================================
          TOAST
      ================================= */}

      {notice && (
        <div className="asd-toast">
          <Check size={17} />
          {notice}
        </div>
      )}

    </div>
  );
}

