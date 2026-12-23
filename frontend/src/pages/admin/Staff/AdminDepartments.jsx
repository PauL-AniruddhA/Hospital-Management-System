
import React, { useState } from "react";
import {
  Building2,
  Stethoscope,
  Users,
  Search,
  Plus,
  MoreHorizontal,
  LayoutGrid,
  List,
  ArrowUpRight,
  X,
  Pencil,
  Eye,
  CheckCircle2,
  ChevronDown,
  Activity,
  HeartPulse,
  Baby,
  Bone,
  Brain,
  FlaskConical,
  Microscope,
  Ambulance,
  BedDouble,
} from "lucide-react";

import "../../../styles/Admin/Staff/Admin-Departments.css";

// --------------------------------------------------
// DEPARTMENT DATA
// --------------------------------------------------

const ADMIN_DEPARTMENTS = [
  {
    id: 1,
    name: "General Medicine",
    category: "Medical",
    head: "Dr. James Wilson",
    doctors: 12,
    staff: 35,
    specialties: 4,
    status: "Active",
    image:"",
    icon: Stethoscope,
    description:
      "Comprehensive medical care, diagnosis and treatment for common and complex health conditions.",
  },
  {
    id: 2,
    name: "Pediatrics",
    category: "Medical",
    head: "Dr. Sarah Johnson",
    doctors: 8,
    staff: 28,
    specialties: 3,
    status: "Active",
    image:"",
    icon: Baby,
    description:
      "Specialized healthcare services focused on infants, children and adolescent patients.",
  },
  {
    id: 3,
    name: "Cardiology",
    category: "Medical",
    head: "Dr. Robert Smith",
    doctors: 10,
    staff: 32,
    specialties: 5,
    status: "Active",
    image:"",
    icon: HeartPulse,
    description:
      "Advanced cardiovascular diagnosis, preventive care and treatment services.",
  },
  {
    id: 4,
    name: "Orthopedics",
    category: "Surgical",
    head: "Dr. Michael Brown",
    doctors: 9,
    staff: 30,
    specialties: 4,
    status: "Active",
    image:"",
    icon: Bone,
    description:
      "Diagnosis and surgical treatment of bone, joint, muscle and skeletal conditions.",
  },
  {
    id: 5,
    name: "Neurology",
    category: "Medical",
    head: "Dr. David Miller",
    doctors: 7,
    staff: 26,
    specialties: 3,
    status: "Active",
    image:"",
    icon: Brain,
    description:
      "Specialized neurological care for disorders affecting the brain and nervous system.",
  },
  {
    id: 6,
    name: "Emergency",
    category: "Emergency",
    head: "Dr. William Davis",
    doctors: 15,
    staff: 55,
    specialties: 2,
    status: "Active",
    image:"",
    icon: Ambulance,
    description:
      "Round-the-clock emergency medical services and critical patient stabilization.",
  },
  {
    id: 7,
    name: "Radiology",
    category: "Diagnostic",
    head: "Dr. Emily Taylor",
    doctors: 6,
    staff: 24,
    specialties: 3,
    status: "Active",
    image:"",
    icon: Activity,
    description:
      "Medical imaging and diagnostic services including X-ray, MRI and CT scans.",
  },
  {
    id: 8,
    name: "Laboratory",
    category: "Diagnostic",
    head: "Dr. Daniel Thomas",
    doctors: 5,
    staff: 22,
    specialties: 4,
    status: "Under Maintenance",
    image:"",
    icon: FlaskConical,
    description:
      "Clinical laboratory testing, sample analysis and diagnostic investigation services.",
  },
];

// --------------------------------------------------
// ANALYTICS DATA
// --------------------------------------------------

const ADMIN_STAFF_CATEGORIES = [
  { name: "Senior Staff", color: "#D8EEEE" },
  { name: "Specialists", color: "#B4DADA" },
  { name: "Nurses", color: "#4B9F9D" },
  { name: "Doctors", color: "#174D50" },
];

const ADMIN_STAFF_BREAKDOWN = [
  {
    department: "General Medicine",
    values: [3, 5, 7, 8, 9, 10, 10, 11],
  },
  {
    department: "Pediatrics",
    values: [2, 4, 6, 7, 8, 8, 9, 10],
  },
  {
    department: "Cardiology",
    values: [4, 6, 8, 9, 10, 11, 12, 13],
  },
  {
    department: "Orthopedics",
    values: [3, 5, 7, 8, 9, 9, 10, 11],
  },
  {
    department: "Neurology",
    values: [2, 4, 5, 7, 8, 9, 9, 10],
  },
  {
    department: "Emergency",
    values: [5, 7, 9, 10, 11, 12, 13, 14],
  },
  {
    department: "Radiology",
    values: [2, 3, 5, 6, 7, 8, 8, 9],
  },
  {
    department: "Laboratory",
    values: [2, 4, 5, 6, 7, 7, 8, 9],
  },
];

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

export default function AdminDepartments() {
  const [departments, setDepartments] = useState(ADMIN_DEPARTMENTS);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [viewMode, setViewMode] = useState("grid");

  const [showModal, setShowModal] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    category: "Medical",
    head: "",
    doctors: "",
    staff: "",
    specialties: "",
    status: "Active",
    description: "",
    image: "",
  });

  const [selectedDepartment, setSelectedDepartment] = useState(null);

  // ------------------------------------------------
  // FILTER DEPARTMENTS
  // ------------------------------------------------

  const filteredDepartments = departments.filter((department) => {
    const matchesSearch =
      department.name.toLowerCase().includes(search.toLowerCase()) ||
      department.head.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || department.status === statusFilter;

    const matchesCategory =
      categoryFilter === "All" || department.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  // ------------------------------------------------
  // MODAL HANDLERS
  // ------------------------------------------------

  const openAddModal = () => {
    setEditingDepartment(null);

    setFormData({
      name: "",
      category: "Medical",
      head: "",
      doctors: "",
      staff: "",
      specialties: "",
      status: "Active",
      description: "",
      image: "",
    });

    setShowModal(true);
  };

  const openEditModal = (department) => {
    setEditingDepartment(department);

    setFormData({
      ...department,
      doctors: String(department.doctors),
      staff: String(department.staff),
      specialties: String(department.specialties),
    });

    setShowModal(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSaveDepartment = (e) => {
    e.preventDefault();

    if (editingDepartment) {
      setDepartments((previous) =>
        previous.map((department) =>
          department.id === editingDepartment.id
            ? {
                ...department,
                ...formData,
                doctors: Number(formData.doctors),
                staff: Number(formData.staff),
                specialties: Number(formData.specialties),
                image:
                  formData.image ||
                  editingDepartment.image,
              }
            : department
        )
      );
    } else {
      setDepartments((previous) => [
        ...previous,
        {
          ...formData,
          id: Date.now(),
          doctors: Number(formData.doctors),
          staff: Number(formData.staff),
          specialties: Number(formData.specialties),
          image: formData.image || "",
          icon: Building2,
        },
      ]);
    }

    setShowModal(false);
  };

  const getStatusClass = (status) => {
    return status === "Active"
      ? "admin-status-active"
      : "admin-status-maintenance";
  };

  // ------------------------------------------------
  // RENDER
  // ------------------------------------------------

  return (
    <div className="admin-departments">

      {/* PAGE HEADER */}

      <div className="admin-departments-header">

        <div className="admin-departments-heading">
          <h1>Departments</h1>
          <p>Manage hospital departments and their workforce.</p>
        </div>

        <button
          className="admin-add-department-btn"
          onClick={openAddModal}
        >
          <Plus size={17} />
          Add Department
        </button>

      </div>

      {/* ANALYTICS SECTION */}

      <section className="admin-departments-analytics">

        {/* LEFT KPI CARDS */}

        <div className="admin-department-stats">

          <div className="admin-department-stat-card">

            <div className="admin-stat-top">
              <span>Total Departments</span>
              <MoreHorizontal size={19} />
            </div>

            <div className="admin-stat-bottom">
              <div>
                <h2>{departments.length}</h2>
                <p>Across all hospital units</p>
              </div>

              <div className="admin-stat-icon">
                <Building2 size={21} />
              </div>
            </div>

          </div>

          <div className="admin-department-stat-card">

            <div className="admin-stat-top">
              <span>Total Specialties</span>
              <MoreHorizontal size={19} />
            </div>

            <div className="admin-stat-bottom">
              <div>
                <h2>
                  {departments.reduce(
                    (total, department) =>
                      total + department.specialties,
                    0
                  )}
                </h2>
                <p>Across all departments</p>
              </div>

              <div className="admin-stat-icon">
                <Stethoscope size={21} />
              </div>
            </div>

          </div>

          <div className="admin-department-stat-card">

            <div className="admin-stat-top">
              <span>Average Team per Department</span>
              <MoreHorizontal size={19} />
            </div>

            <div className="admin-stat-bottom">
              <div>
                <h2>
                  {departments.length
                    ? Math.round(
                        departments.reduce(
                          (total, department) =>
                            total + department.staff,
                          0
                        ) / departments.length
                      )
                    : 0}
                </h2>
                <p>Average staff distribution</p>
              </div>

              <div className="admin-stat-icon">
                <Users size={21} />
              </div>
            </div>

          </div>

        </div>

        {/* STAFF ANALYTICS */}

        <div className="admin-staff-analytics">

          <div className="admin-analytics-header">

            <div>
              <h3>Staff Breakdown by Departments</h3>
              <span>Total All Staff</span>
              <h2>1,475</h2>
            </div>

            <button
              className="admin-analytics-more"
              aria-label="More analytics options"
            >
              <MoreHorizontal size={20} />
            </button>

          </div>

          <div className="admin-staff-legend">

            {ADMIN_STAFF_CATEGORIES.map((item) => (
              <div
                className="admin-legend-item"
                key={item.name}
              >
                <span style={{ background: item.color }} />
                {item.name}
              </div>
            ))}

          </div>

          <div className="admin-staff-chart">

            <div className="admin-chart-y-axis">
              {[80, 60, 40, 20, 0].map((number) => (
                <span key={number}>{number}</span>
              ))}
            </div>

            <div className="admin-chart-content">

              {ADMIN_STAFF_BREAKDOWN.map((item) => (
                <div
                  className="admin-chart-column"
                  key={item.department}
                >

                  <div className="admin-chart-bars">

                    {item.values.map((value, index) => (
                      <div
                        className="admin-chart-bar"
                        key={index}
                        style={{
                          height: `${Math.max(value * 3.1, 9)}px`,
                          background:
                            index < 2
                              ? "#E5F2F1"
                              : index < 4
                              ? "#C2E0DE"
                              : index < 6
                              ? "#80B9B7"
                              : "#245F62",
                        }}
                        title={`${item.department}: ${value} staff`}
                      />
                    ))}

                  </div>

                  <span className="admin-chart-label">
                    {item.department}
                  </span>

                </div>
              ))}

            </div>

          </div>

        </div>

      </section>

      {/* DEPARTMENT DIRECTORY */}

      <section className="admin-department-directory">

        {/* DIRECTORY HEADER */}

        <div className="admin-directory-header">

          <div className="admin-directory-title">
            <h3>Department Directory</h3>
            <span>{filteredDepartments.length} Departments</span>
          </div>

          <div className="admin-directory-controls">

            <div className="admin-department-search">
              <Search size={16} />
              <input
                type="text"
                placeholder="Search departments..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="admin-department-filter"
            >
              <option value="All">All Categories</option>
              <option value="Medical">Medical</option>
              <option value="Surgical">Surgical</option>
              <option value="Diagnostic">Diagnostic</option>
              <option value="Emergency">Emergency</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="admin-department-filter"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Under Maintenance">
                Under Maintenance
              </option>
            </select>

            <div className="admin-view-toggle">

              <button
                className={viewMode === "grid" ? "admin-view-active" : ""}
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
              >
                <LayoutGrid size={17} />
              </button>

              <button
                className={viewMode === "list" ? "admin-view-active" : ""}
                onClick={() => setViewMode("list")}
                aria-label="List view"
              >
                <List size={18} />
              </button>

            </div>

          </div>

        </div>

        {/* DEPARTMENT CARDS */}

        {filteredDepartments.length > 0 ? (

          <div
            className={`admin-department-grid ${
              viewMode === "list"
                ? "admin-department-list"
                : ""
            }`}
          >

            {filteredDepartments.map((department) => {

              const DepartmentIcon = department.icon || Building2;

              return (

                <article
                  className="admin-department-card"
                  key={department.id}
                >

                  <div className="admin-department-image">

                    <img
                      src={department.image}
                      alt={department.name}
                    />

                    <span
                      className={`admin-department-status ${getStatusClass(
                        department.status
                      )}`}
                    >
                      {department.status}
                    </span>

                    <button
                      className="admin-department-menu"
                      onClick={() => openEditModal(department)}
                      aria-label="Edit department"
                    >
                      <MoreHorizontal size={20} />
                    </button>

                  </div>

                  <div className="admin-department-card-content">

                    <div className="admin-department-card-title">

                      <div>
                        <h3>{department.name}</h3>
                        <span>{department.category} Department</span>
                      </div>

                      <div className="admin-department-card-icon">
                        <DepartmentIcon size={19} />
                      </div>

                    </div>

                    <div className="admin-department-head">
                      <span>Department Head</span>
                      <strong>{department.head}</strong>
                    </div>

                    <div className="admin-department-metrics">

                      <div>
                        <strong>{department.doctors}</strong>
                        <span>Doctors</span>
                      </div>

                      <div>
                        <strong>{department.staff}</strong>
                        <span>Staff</span>
                      </div>

                      <div>
                        <strong>{department.specialties}</strong>
                        <span>Specialties</span>
                      </div>

                    </div>

                    <div className="admin-department-card-footer">

                      <button
                        onClick={() => setSelectedDepartment(department)}
                      >
                        View Details
                        <ArrowUpRight size={15} />
                      </button>

                      <button
                        className="admin-department-edit"
                        onClick={() => openEditModal(department)}
                      >
                        <Pencil size={14} />
                        Edit
                      </button>

                    </div>

                  </div>

                </article>

              );
            })}

          </div>

        ) : (

          <div className="admin-department-empty">
            <Building2 size={32} />
            <h3>No departments found</h3>
            <p>Try changing your search or filter criteria.</p>
          </div>

        )}

      </section>

      {/* ADD / EDIT DEPARTMENT MODAL */}

      {showModal && (

        <div
          className="admin-department-modal-overlay"
          onClick={() => setShowModal(false)}
        >

          <div
            className="admin-department-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="admin-modal-header">

              <div>
                <h2>
                  {editingDepartment
                    ? "Edit Department"
                    : "Add Department"}
                </h2>
                <p>Enter department information below.</p>
              </div>

              <button onClick={() => setShowModal(false)}>
                <X size={20} />
              </button>

            </div>

            <form onSubmit={handleSaveDepartment}>

              <div className="admin-modal-form-grid">

                <div className="admin-modal-field">
                  <label>Department Name</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="Enter department name"
                    required
                  />
                </div>

                <div className="admin-modal-field">
                  <label>Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleFormChange}
                  >
                    <option value="Medical">Medical</option>
                    <option value="Surgical">Surgical</option>
                    <option value="Diagnostic">Diagnostic</option>
                    <option value="Emergency">Emergency</option>
                  </select>
                </div>

                <div className="admin-modal-field">
                  <label>Department Head</label>
                  <input
                    name="head"
                    value={formData.head}
                    onChange={handleFormChange}
                    placeholder="Enter department head"
                    required
                  />
                </div>

                <div className="admin-modal-field">
                  <label>Number of Doctors</label>
                  <input
                    type="number"
                    min="0"
                    name="doctors"
                    value={formData.doctors}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <div className="admin-modal-field">
                  <label>Total Staff</label>
                  <input
                    type="number"
                    min="0"
                    name="staff"
                    value={formData.staff}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <div className="admin-modal-field">
                  <label>Specialties</label>
                  <input
                    type="number"
                    min="0"
                    name="specialties"
                    value={formData.specialties}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <div className="admin-modal-field">
                  <label>Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleFormChange}
                  >
                    <option value="Active">Active</option>
                    <option value="Under Maintenance">
                      Under Maintenance
                    </option>
                  </select>
                </div>

                <div className="admin-modal-field">
                  <label>Department Image URL</label>
                  <input
                    name="image"
                    value={formData.image}
                    onChange={handleFormChange}
                    placeholder="Paste image URL"
                  />
                </div>

                <div className="admin-modal-field admin-modal-full">
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleFormChange}
                    placeholder="Enter department description"
                    rows="3"
                  />
                </div>

              </div>

              <div className="admin-modal-footer">

                <button
                  type="button"
                  className="admin-modal-cancel"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="admin-modal-save"
                >
                  {editingDepartment
                    ? "Save Changes"
                    : "Create Department"}
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* DEPARTMENT DETAILS MODAL */}

      {selectedDepartment && (

        <div
          className="admin-department-modal-overlay"
          onClick={() => setSelectedDepartment(null)}
        >

          <div
            className="admin-department-details-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="admin-details-image">
              <img
                src={selectedDepartment.image}
                alt={selectedDepartment.name}
              />

              <button onClick={() => setSelectedDepartment(null)}>
                <X size={20} />
              </button>
            </div>

            <div className="admin-details-content">

              <span className="admin-details-category">
                {selectedDepartment.category}
              </span>

              <h2>{selectedDepartment.name}</h2>

              <p>{selectedDepartment.description}</p>

              <div className="admin-details-head">
                <span>Department Head</span>
                <strong>{selectedDepartment.head}</strong>
              </div>

              <div className="admin-details-stats">

                <div>
                  <strong>{selectedDepartment.doctors}</strong>
                  <span>Doctors</span>
                </div>

                <div>
                  <strong>{selectedDepartment.staff}</strong>
                  <span>Total Staff</span>
                </div>

                <div>
                  <strong>{selectedDepartment.specialties}</strong>
                  <span>Specialties</span>
                </div>

              </div>

              <button
                className="admin-details-edit-btn"
                onClick={() => {
                  const department = selectedDepartment;
                  setSelectedDepartment(null);
                  openEditModal(department);
                }}
              >
                <Pencil size={16} />
                Edit Department
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}
