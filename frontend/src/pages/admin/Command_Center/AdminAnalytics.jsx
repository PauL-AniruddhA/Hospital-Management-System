import React, { useState } from "react";
import {
  LayoutDashboard, Activity, CalendarDays, Building2, Users, IndianRupee, BedDouble, ShoppingCart, Pill,
  FlaskConical, Truck, Wallet, TrendingUp, ArrowDownRight, RotateCcw, Download, BarChart3, FileBarChart,
  Clock, Package, ChevronDown, ClipboardList,
} from "lucide-react";
import "../../../styles/Admin/Command_Center/Admin-Analytics.css";

/* ---------- helpers ---------- */
const K = (label, value, change, icon, color) => ({ label, value, change, icon, color });
const M = (label, key, format) => ({ label, key, format });
const C = (label, key, type, scale) => ({ label, key, type, scale });
const TREND = C("Trend", "trend", "trend");

const num = v => Number(v).toLocaleString("en-IN", { maximumFractionDigits: 1 });
// mode: "axis" | "bar" | "full" (summary) | "cell" (table)
const fmt = (v, t, mode = "full") => {
  v = Number(v);
  if (t === "currency") return mode === "axis" ? `₹${v.toFixed(1)}L` : mode === "bar" ? `₹${v.toFixed(2)}L` : `₹${v.toFixed(2)} L`;
  if (t === "percentage") return `${v.toFixed(mode === "axis" ? 0 : 1)}%`;
  if (t === "decimal" && mode === "cell") return v.toFixed(1);
  return num(v);
};

const PERIODS = [
  { value: "7", label: "Last 7 Days", factor: 0.25 },
  { value: "30", label: "Last 30 Days", factor: 1 },
  { value: "90", label: "Last 90 Days", factor: 2.8 },
  { value: "180", label: "Last 6 Months", factor: 5.5 },
  { value: "365", label: "Last 12 Months", factor: 10.5 },
];

const COLORS = ["#4388ed", "#9370e8", "#36bca5", "#f2a24b", "#55b5dc", "#df7eaa", "#35a6b7"];
const FILTER_LABEL = { online: "Order Status", pharmacy: "Medicine Category", finance: "Business Unit" };

/* ---------- data ---------- */
const ANALYTICS_DATA = {
  hospital: {
    label: "Hospital Operations",
    kpis: [
      K("Total Patients", "4,892", "+12.4%", Users, "blue"),
      K("Appointments", "3,420", "+8.9%", CalendarDays, "green"),
      K("Admissions", "428", "+6.2%", BedDouble, "purple"),
      K("Total Revenue", "₹76.48 L", "+14.7%", IndianRupee, "orange"),
    ],
    metrics: [
      M("Patient Volume", "patients", "number"), M("Admissions", "admissions", "number"),
      M("Revenue", "revenue", "currency"), M("Average Stay", "avgStay", "decimal"),
    ],
    columns: [
      C("Department", "name", "text"), C("Patients", "patients", "number", 1), C("Admissions", "admissions", "number", 1),
      C("Avg. Stay", "avgStay", "decimal"), C("Revenue", "revenue", "currency", 1), TREND,
    ],
    rows: [
      { name: "General Medicine", patients: 1390, admissions: 122, avgStay: 3.8, revenue: 24.56, trend: "+11.2%" },
      { name: "Orthopedics", patients: 793, admissions: 87, avgStay: 4.6, revenue: 12.98, trend: "+9.4%" },
      { name: "Cardiology", patients: 612, admissions: 68, avgStay: 4.1, revenue: 11.32, trend: "+15.8%" },
      { name: "Gynecology", patients: 542, admissions: 56, avgStay: 3.2, revenue: 9.76, trend: "+7.9%" },
      { name: "Pediatrics", patients: 480, admissions: 42, avgStay: 2.8, revenue: 8.25, trend: "+6.5%" },
      { name: "Neurology", patients: 390, admissions: 32, avgStay: 5.1, revenue: 6.8, trend: "+10.5%" },
      { name: "Emergency", patients: 685, admissions: 95, avgStay: 1.2, revenue: 2.81, trend: "+13.1%" },
    ],
  },

  pharmacy: {
    label: "Physical Pharmacy",
    kpis: [
      K("Total Sales", "₹18.6 L", "+12.8%", IndianRupee, "blue"),
      K("Orders", "2,840", "+9.2%", ShoppingCart, "green"),
      K("Active Medicines", "1,240", "+4.1%", Pill, "purple"),
      K("Low Stock Items", "38", "-8.4%", Package, "orange"),
    ],
    metrics: [
      M("Units Sold", "units", "number"), M("Revenue", "revenue", "currency"),
      M("Stock Level", "stock", "percentage"), M("Orders", "orders", "number"),
    ],
    columns: [
      C("Medicine Category", "name", "text"), C("Units Sold", "units", "number", 1), C("Orders", "orders", "number", 1),
      C("Revenue", "revenue", "currency", 1), C("Stock Level", "stock", "percentage"), TREND,
    ],
    rows: [
      { name: "Antibiotics", units: 820, orders: 540, revenue: 4.8, stock: 92, trend: "+12.0%" },
      { name: "Analgesics", units: 640, orders: 420, revenue: 3.2, stock: 88, trend: "+8.0%" },
      { name: "Cardiac Drugs", units: 420, orders: 310, revenue: 5.1, stock: 95, trend: "+15.0%" },
      { name: "Vitamins", units: 580, orders: 390, revenue: 2.4, stock: 84, trend: "+6.0%" },
      { name: "Antidiabetics", units: 510, orders: 360, revenue: 3.1, stock: 90, trend: "+10.0%" },
      { name: "Dermatology", units: 280, orders: 190, revenue: 1.8, stock: 76, trend: "+5.0%" },
    ],
  },

  online: {
    label: "Online Pharmacy",
    kpis: [
      K("Total Orders", "3,820", "+16.2%", ShoppingCart, "blue"),
      K("Online Revenue", "₹24.8 L", "+18.4%", IndianRupee, "green"),
      K("Delivered", "3,420", "+12.5%", Truck, "purple"),
      K("Customers", "2,180", "+11.6%", Users, "orange"),
    ],
    metrics: [
      M("Order Volume", "orders", "number"), M("Revenue", "revenue", "currency"),
      M("Order Share", "share", "percentage"), M("Customers", "customers", "number"),
    ],
    columns: [
      C("Order Status", "name", "text"), C("Orders", "orders", "number", 1), C("Revenue", "revenue", "currency", 1),
      C("Share", "share", "percentage"), C("Customers", "customers", "number", 1), TREND,
    ],
    rows: [
      { name: "Delivered", orders: 3420, revenue: 19.8, share: 89.5, customers: 2180, trend: "+12.0%" },
      { name: "Processing", orders: 180, revenue: 2.4, share: 4.7, customers: 145, trend: "+5.0%" },
      { name: "Pending", orders: 120, revenue: 1.2, share: 3.1, customers: 98, trend: "-2.0%" },
      { name: "Cancelled", orders: 100, revenue: 1.4, share: 2.7, customers: 85, trend: "-4.0%" },
    ],
  },

  laboratory: {
    label: "Laboratory",
    kpis: [
      K("Total Tests", "6,420", "+13.2%", FlaskConical, "blue"),
      K("Reports Generated", "5,890", "+10.4%", FileBarChart, "green"),
      K("Pending Tests", "186", "-5.2%", Clock, "purple"),
      K("Lab Revenue", "₹12.4 L", "+9.8%", IndianRupee, "orange"),
    ],
    metrics: [
      M("Test Volume", "tests", "number"), M("Reports", "reports", "number"),
      M("Revenue", "revenue", "currency"), M("Turnaround Time", "tat", "decimal"),
    ],
    columns: [
      C("Department", "name", "text"), C("Tests", "tests", "number", 1), C("Reports", "reports", "number", 1),
      C("Avg. TAT (Hrs)", "tat", "decimal"), C("Revenue", "revenue", "currency", 1), TREND,
    ],
    rows: [
      { name: "Hematology", tests: 1820, reports: 1740, tat: 2.4, revenue: 3.2, trend: "+12.0%" },
      { name: "Biochemistry", tests: 2140, reports: 1980, tat: 3.1, revenue: 4.8, trend: "+14.0%" },
      { name: "Microbiology", tests: 1120, reports: 980, tat: 5.2, revenue: 2.1, trend: "+8.0%" },
      { name: "Immunology", tests: 1340, reports: 1190, tat: 4.1, revenue: 2.3, trend: "+10.0%" },
      { name: "Pathology", tests: 780, reports: 720, tat: 3.4, revenue: 1.8, trend: "+7.0%" },
      { name: "Serology", tests: 620, reports: 590, tat: 2.8, revenue: 1.2, trend: "+5.0%" },
    ],
  },

  finance: {
    label: "Finance & Accounts",
    kpis: [
      K("Gross Revenue", "₹1.42 Cr", "+14.8%", IndianRupee, "blue"),
      K("Collections", "₹1.18 Cr", "+12.2%", Wallet, "green"),
      K("Total Expenses", "₹68.4 L", "+4.2%", TrendingUp, "purple"),
      K("Outstanding", "₹24.6 L", "-8.5%", Activity, "orange"),
    ],
    metrics: [
      M("Revenue", "revenue", "currency"), M("Collections", "collected", "currency"),
      M("Expenses", "expenses", "currency"), M("Outstanding", "balance", "currency"),
    ],
    columns: [
      C("Business Unit", "name", "text"), C("Revenue", "revenue", "currency", 1), C("Collected", "collected", "currency", 1),
      C("Expenses", "expenses", "currency", 1), C("Balance", "balance", "currency", 1), TREND,
    ],
    rows: [
      { name: "Hospital", revenue: 76.4, collected: 62.2, expenses: 32.1, balance: 14.2, trend: "+14.0%" },
      { name: "Physical Pharmacy", revenue: 18.6, collected: 17.2, expenses: 10.4, balance: 1.4, trend: "+12.0%" },
      { name: "Online Pharmacy", revenue: 24.8, collected: 22.6, expenses: 12.8, balance: 2.2, trend: "+18.0%" },
      { name: "Laboratory", revenue: 12.4, collected: 11.8, expenses: 7.2, balance: 0.6, trend: "+9.0%" },
    ],
  },

  workforce: {
    label: "Workforce",
    kpis: [
      K("Total Workforce", "284", "+4.2%", Users, "blue"),
      K("Present Today", "256", "+2.8%", CalendarDays, "green"),
      K("Attendance Rate", "90.1%", "+1.4%", Activity, "purple"),
      K("Active Departments", "18", "+5.0%", Building2, "orange"),
    ],
    metrics: [
      M("Staff Strength", "staff", "number"), M("Present Staff", "present", "number"),
      M("Attendance", "attendance", "percentage"), M("Open Roles", "openRoles", "number"),
    ],
    columns: [
      C("Department", "name", "text"), C("Staff", "staff", "number"), C("Present", "present", "number"),
      C("Attendance", "attendance", "percentage"), C("Open Roles", "openRoles", "number"), TREND,
    ],
    rows: [
      { name: "Doctors", staff: 68, present: 64, attendance: 94.1, openRoles: 18, trend: "+8.0%" },
      { name: "Nursing", staff: 92, present: 86, attendance: 93.4, openRoles: 12, trend: "+5.0%" },
      { name: "Reception", staff: 32, present: 28, attendance: 87.5, openRoles: 6, trend: "+3.0%" },
      { name: "Laboratory", staff: 28, present: 25, attendance: 89.3, openRoles: 8, trend: "+6.0%" },
      { name: "Pharmacy", staff: 24, present: 22, attendance: 91.6, openRoles: 5, trend: "+4.0%" },
      { name: "Administration", staff: 40, present: 31, attendance: 77.5, openRoles: 9, trend: "-2.0%" },
    ],
  },
};

/* ---------- small components ---------- */
const Field = ({ label, icon: Icon, value, onChange, options }) => (
  <div className="analysis-filter">
    <label>{label}</label>
    <div className="analysis-select-wrap">
      <Icon size={15} />
      <select value={value} onChange={e => onChange(e.target.value)}>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      <ChevronDown size={14} />
    </div>
  </div>
);

const GraphHeader = ({ icon: Icon, tone = "", title, children }) => (
  <div className="analysis-graph-header">
    <div className="analysis-graph-title">
      <div className={`analysis-graph-icon${tone}`}><Icon size={15} /></div>
      <div><h3>{title}</h3></div>
    </div>
    {children}
  </div>
);

function AnalysisHistogram({ rows, metric, get }) {
  const max = Math.ceil(Math.max(...rows.map(get), 1) / 4) * 4;
  const f = metric.format;

  return (
    <div className="analysis-histogram">
      <div className="analysis-histogram-yaxis">
        {[4, 3, 2, 1, 0].map(n => <span key={n}>{fmt(max * n / 4, f, "axis")}</span>)}
      </div>
      <div className="analysis-histogram-main">
        <div className="analysis-histogram-grid">
          {[0, 1, 2, 3, 4].map(n => <span key={n} />)}
        </div>
        <div className="analysis-histogram-bars">
          {rows.map((r, i) => (
            <div className="analysis-histogram-column" key={r.name}>
              <div className="analysis-histogram-track">
                <strong className="analysis-histogram-value">{fmt(get(r), f, "bar")}</strong>
                <div
                  className="analysis-histogram-bar"
                  style={{ height: `${Math.max((get(r) / max) * 100, 1)}%`, background: COLORS[i % COLORS.length] }}
                />
              </div>
              <span className="analysis-histogram-label">{r.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- page ---------- */
export default function AdminAnalytics() {
  const [category, setCategory] = useState("hospital");
  const [metricKey, setMetricKey] = useState("patients");
  const [department, setDepartment] = useState("All");
  const [period, setPeriod] = useState("30");

  const current = ANALYTICS_DATA[category];
  const metric = current.metrics.find(m => m.key === metricKey) || current.metrics[0];
  const { factor, label: periodLabel } = PERIODS.find(p => p.value === period) || PERIODS[1];

  const rows = current.rows.filter(r => department === "All" || r.name === department);
  const val = (row, col) => (col.scale ? row[col.key] * factor : row[col.key]);
  // chart + summary use the same scaling rule as the table column of the same key
  const mCol = current.columns.find(c => c.key === metric.key) || metric;
  const mval = r => val(r, mCol);
  const total = rows.reduce((t, r) => t + mval(r), 0);
  const avg = rows.length ? total / rows.length : 0;

  const pickCategory = v => {
    setCategory(v);
    setMetricKey(ANALYTICS_DATA[v].metrics[0].key);
    setDepartment("All");
  };
  const reset = () => { pickCategory("hospital"); setPeriod("30"); };

  const exportData = () => {
    const body = rows.map(r => current.columns.map(c => {
      const v = val(r, c);
      return c.type === "currency" || c.type === "number" ? fmt(v, c.type) : c.type === "percentage" ? `${v}%` : v;
    }));
    const csv = [current.columns.map(c => c.label), ...body]
      .map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${category}-analysis.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="admin-analysis">
      {/* FILTERS */}
      <section className="analysis-filter-panel">
        <Field label="Category" icon={LayoutDashboard} value={category} onChange={pickCategory}
          options={Object.entries(ANALYTICS_DATA).map(([k, d]) => [k, d.label])} />
        <Field label="Metric" icon={Activity} value={metricKey} onChange={setMetricKey}
          options={current.metrics.map(m => [m.key, m.label])} />
        <Field label={FILTER_LABEL[category] || "Department"} icon={Building2} value={department} onChange={setDepartment}
          options={[["All", "All Departments"], ...current.rows.map(r => [r.name, r.name])]} />
        <Field label="Reporting Period" icon={CalendarDays} value={period} onChange={setPeriod}
          options={PERIODS.map(p => [p.value, p.label])} />
        <button className="analysis-reset-btn" onClick={reset}><RotateCcw size={15} />Reset</button>
      </section>

      {/* KPI CARDS */}
      <section className="analysis-kpi-grid">
        {current.kpis.map(({ label, value, change, icon: Icon, color }) => (
          <article className={`analysis-kpi ${color}`} key={label}>
            <div className="analysis-kpi-top">
              <div className="analysis-kpi-icon"><Icon size={15} /></div>
              <span className="analysis-kpi-label">{label}</span>
            </div>
            <div className="analysis-kpi-bottom">
              <div>
                <h2>{value}</h2>
                <span className="analysis-kpi-change"><TrendingUp size={14} />{change}</span>
                <small>vs previous period</small>
              </div>
              <div className="analysis-mini-chart">
                <svg viewBox="0 0 100 40">
                  <path d="M0 34 C15 29 20 20 34 24 S52 29 66 15 S85 18 100 3"
                    fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* MAIN WORKSPACE */}
      <section className="analysis-main-grid">
        {/* HISTOGRAM */}
        <article className="analysis-panel analysis-histogram-panel">
          <GraphHeader icon={BarChart3} title={`${current.label} Analysis`}>
            <span className="analysis-graph-badge">{rows.length} Units</span>
          </GraphHeader>

          <div className="analysis-histogram-wrapper">
            <AnalysisHistogram rows={rows} metric={metric} get={mval} />
          </div>

          <div className="analysis-histogram-summary">
            {[
              [`Total ${metric.label}`, total, Users, ""],
              ["Average per unit", avg, TrendingUp, " purple"],
            ].map(([label, v, Icon, tone]) => (
              <div key={label}>
                <div className={`analysis-summary-icon${tone}`}><Icon size={15} /></div>
                <div>
                  <span>{label}</span>
                  <strong>{fmt(v, metric.format)}</strong>
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* TABLE */}
        <article className="analysis-panel analysis-main-table">
          <GraphHeader icon={ClipboardList} tone=" purple" title="Detailed Analysis">
            <button className="analysis-export-btn" onClick={exportData}><Download size={14} />Export</button>
          </GraphHeader>

          <div className="analysis-main-table-scroll">
            <table>
              <thead>
                <tr>{current.columns.map(c => <th key={c.key}>{c.label}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map(r => (
                  <tr key={r.name}>
                    {current.columns.map(c => {
                      const v = val(r, c);
                      const neg = String(v).startsWith("-");
                      return (
                        <td key={c.key}>
                          {c.type === "text" ? <strong>{v}</strong>
                            : c.type === "trend" ? (
                              <span className={neg ? "analysis-negative" : "analysis-positive"}>
                                {neg ? <ArrowDownRight size={13} /> : <TrendingUp size={13} />}{v}
                              </span>
                            ) : fmt(v, c.type, "cell")}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>

            {rows.length === 0 && (
              <div className="analysis-empty">
                <FileBarChart size={27} />
                <p>No records found for the selected filters.</p>
              </div>
            )}
          </div>

          <div className="analysis-table-footer">
            <span> Showing {rows.length} records </span>
            <span> {periodLabel} </span>
          </div>
        </article>
      </section>
    </main>
  );
}