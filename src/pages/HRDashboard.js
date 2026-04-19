import React, { useEffect, useState } from "react";

import AddEmployee from "../components/AddEmployee";
import EmployeeList from "../components/EmployeeList";
import AttendanceChart from "../components/AttendanceChart";
import DepartmentChart from "../components/DepartmentChart";
import ImportAttendance from "../components/ImportAttendance";
import AttendanceStats from "../components/AttendanceStats";
import MonthlyAttendanceReport from "../components/MonthlyAttendanceReport";
import UploadDocument from "../components/UploadDocument";
import PayrollPage from "./PayrollPage";
import GenratePayroll from "./GenratePayroll";

const EMPLOYEE_API =
  "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/employee";
const ANALYTICS_API =
  "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/attendance/analytics";

function DashboardIcon({ color = "white" }) {
  return (
    <svg width="15" height="15" fill={color} viewBox="0 0 20 20">
      <path d="M2 4a2 2 0 012-2h3v6H2V4zm0 7h5v7H4a2 2 0 01-2-2v-5zm7 7V9h9v7a2 2 0 01-2 2h-7zm0-9V2h3a2 2 0 012 2v5H9z" />
    </svg>
  );
}
function EmployeesIcon({ color = "#34d399" }) {
  return (
    <svg width="15" height="15" fill={color} viewBox="0 0 20 20">
      <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
    </svg>
  );
}
function AttendanceIcon({ color = "#fbbf24" }) {
  return (
    <svg width="15" height="15" fill={color} viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
        clipRule="evenodd"
      />
    </svg>
  );
}
function ReportsIcon({ color = "#f87171" }) {
  return (
    <svg width="15" height="15" fill={color} viewBox="0 0 20 20">
      <path d="M9 2a2 2 0 00-2 2v1H5a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2V4a2 2 0 00-2-2H9z" />
    </svg>
  );
}
function PayrollIcon({ color = "#22d3ee" }) {
  return (
    <svg width="15" height="15" fill={color} viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z"
        clipRule="evenodd"
      />
    </svg>
  );
}
function DocumentsIcon({ color = "#c4b5fd" }) {
  return (
    <svg width="15" height="15" fill={color} viewBox="0 0 20 20">
      <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
    </svg>
  );
}

const NAV_GROUPS = [
  {
    group: "Main",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        icon: <DashboardIcon />,
        iconBg: "rgba(99,102,241,0.35)",
        activeBg: "#6366f1",
      },
      {
        id: "employees",
        label: "Employees",
        icon: <EmployeesIcon />,
        iconBg: "rgba(16,185,129,0.2)",
        activeBg: "#059669",
      },
      {
        id: "attendance",
        label: "Attendance",
        icon: <AttendanceIcon />,
        iconBg: "rgba(245,158,11,0.2)",
        activeBg: "#d97706",
      },
      {
        id: "reports",
        label: "Reports",
        icon: <ReportsIcon />,
        iconBg: "rgba(239,68,68,0.2)",
        activeBg: "#dc2626",
      },
    ],
  },
  {
    group: "Finance",
    items: [
      {
        id: "payroll",
        label: "Payroll",
        icon: <PayrollIcon />,
        iconBg: "rgba(6,182,212,0.2)",
        activeBg: "#0891b2",
      },
      {
        id: "documents",
        label: "Documents",
        icon: <DocumentsIcon />,
        iconBg: "rgba(167,139,250,0.3)",
        activeBg: "#7c3aed",
      },
    ],
  },
];

const STAT_THEMES = [
  { bg: "#ede9fe", labelColor: "#5b21b6", valueColor: "#4c1d95", subColor: "#7c3aed" },
  { bg: "#d1fae5", labelColor: "#065f46", valueColor: "#064e3b", subColor: "#059669" },
  { bg: "#fef3c7", labelColor: "#92400e", valueColor: "#78350f", subColor: "#b45309" },
];

function StatCard({ label, value, sub, theme }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: theme.bg,
        borderRadius: "12px",
        padding: "18px 20px",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        transition: "transform 0.2s ease",
        cursor: "default",
      }}
    >
      <p
        style={{
          fontSize: "12px",
          fontWeight: "500",
          color: theme.labelColor,
          marginBottom: "8px",
          margin: "0 0 8px 0",
        }}
      >
        {label}
      </p>
      <p
        style={{
          fontSize: "26px",
          fontWeight: "500",
          color: theme.valueColor,
          lineHeight: 1,
          margin: 0,
        }}
      >
        {value}
      </p>
      {sub && (
        <p style={{ fontSize: "11px", color: theme.subColor, marginTop: "6px", marginBottom: 0 }}>
          {sub}
        </p>
      )}
    </div>
  );
}

function HRDashboard() {
  const [employees, setEmployees] = useState([]);
  const [analytics, setAnalytics] = useState({
    presentToday: 0,
    totalRecords: 0,
    averageHours: 0,
  });
  const [attendanceData, setAttendanceData] = useState([]);
  const [page, setPage] = useState("dashboard");

  // ── Smooth page transition state ──
  const [visible, setVisible] = useState(true);

  const handleNav = (id) => {
    if (id === page) return;
    setVisible(false);
    setTimeout(() => {
      setPage(id);
      setVisible(true);
    }, 160);
  };

  const fetchEmployees = async () => {
    try {
      const res = await fetch(EMPLOYEE_API);
      const data = await res.json();
      if (Array.isArray(data)) setEmployees(data);
    } catch (err) {
      console.error("Employee API error:", err);
    }
  };

  const fetchAnalytics = async () => {
    try {
      const res = await fetch(ANALYTICS_API);
      const data = await res.json();
      setAnalytics({
        presentToday: data.presentToday || 0,
        totalRecords: data.totalRecords || 0,
        averageHours: data.averageHours || 0,
      });
      setAttendanceData([
        { name: "Mon", hours: 7 },
        { name: "Tue", hours: 6 },
        { name: "Wed", hours: 8 },
        { name: "Thu", hours: 7.5 },
        { name: "Fri", hours: 6.5 },
      ]);
    } catch (err) {
      console.error("Analytics error:", err);
    }
  };

  useEffect(() => {
    fetchEmployees();
    fetchAnalytics();
  }, []);

  const attendancePct =
    employees.length > 0
      ? Math.round((analytics.presentToday / employees.length) * 100)
      : 0;

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const pageTitles = {
    dashboard: "Dashboard",
    employees: "Employees",
    attendance: "Attendance",
    reports: "Reports",
    payroll: "Payroll",
    documents: "Documents",
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        backgroundColor: "#f8fafc",
        fontFamily: "'Segoe UI', Roboto, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* ── SIDEBAR ── */}
      <aside
        style={{
          width: "260px",
          background: "#1e1b4b",
          display: "flex",
          flexDirection: "column",
          padding: "28px 16px",
          flexShrink: 0,
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "32px",
            paddingLeft: "4px",
          }}
        >
          <div
            style={{
              width: "36px",
              height: "36px",
              background: "#6366f1",
              borderRadius: "10px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg width="18" height="18" fill="white" viewBox="0 0 20 20">
              <path d="M10 2L3 7v11h5v-5h4v5h5V7z" />
            </svg>
          </div>
          <div>
            <div
              style={{ fontSize: "16px", fontWeight: "500", color: "#fff", lineHeight: 1.2 }}
            >
              CloudEdge
            </div>
            <div style={{ fontSize: "11px", color: "#a5b4fc", letterSpacing: "0.03em" }}>
              HR Platform
            </div>
          </div>
        </div>

        {/* Nav groups */}
        <nav style={{ flex: 1 }}>
          {NAV_GROUPS.map((group) => (
            <div key={group.group}>
              <div
                style={{
                  fontSize: "10px",
                  color: "#6366f1",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  padding: "0 12px",
                  margin: "16px 0 6px",
                  fontWeight: "500",
                }}
              >
                {group.group}
              </div>

              {group.items.map((item) => {
                const isActive = page === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: "10px",
                      border: "none",
                      textAlign: "left",
                      cursor: "pointer",
                      fontSize: "13px",
                      fontWeight: isActive ? "500" : "400",
                      backgroundColor: isActive ? item.activeBg : "transparent",
                      color: isActive ? "#fff" : "#c7d2fe",
                      marginBottom: "2px",
                      transition: "background 0.15s ease, color 0.15s ease, transform 0.1s ease",
                    }}
                    onMouseEnter={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.07)";
                        e.currentTarget.style.transform = "translateX(2px)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isActive) {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.transform = "translateX(0)";
                      }
                    }}
                  >
                    <div
                      style={{
                        width: "28px",
                        height: "28px",
                        borderRadius: "7px",
                        background: isActive ? "rgba(255,255,255,0.18)" : item.iconBg,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        transition: "background 0.15s ease",
                      }}
                    >
                      {item.icon}
                    </div>
                    {item.label}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* User profile */}
        <div
          style={{
            paddingTop: "16px",
            borderTop: "1px solid rgba(99,102,241,0.3)",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            paddingLeft: "4px",
          }}
        >
          <div
            style={{
              width: "34px",
              height: "34px",
              borderRadius: "50%",
              background: "#4f46e5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "12px",
              fontWeight: "500",
              color: "#e0e7ff",
              flexShrink: 0,
            }}
          >
            HR
          </div>
          <div>
            <div style={{ fontSize: "13px", fontWeight: "500", color: "#e0e7ff" }}>
              HR Admin
            </div>
            <div style={{ fontSize: "11px", color: "#818cf8" }}>Administrator</div>
          </div>
        </div>
      </aside>

      {/* ── MAIN CONTENT ── */}
      <main
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "36px 40px",
          backgroundColor: "#f8fafc",
          position: "relative",
        }}
      >
        {/* Page header */}
        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ fontSize: "22px", fontWeight: "500", color: "#1e293b", margin: 0 }}>
            {pageTitles[page]}
          </h1>
          <p style={{ fontSize: "13px", color: "#94a3b8", marginTop: "4px" }}>{today}</p>
        </div>

        {/* ── ANIMATED PAGE WRAPPER ── */}
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0px)" : "translateY(8px)",
            transition: "opacity 0.18s ease, transform 0.18s ease",
          }}
        >
          {/* ── DASHBOARD ── */}
          {page === "dashboard" && (
            <>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                  gap: "14px",
                  marginBottom: "20px",
                }}
              >
                <StatCard
                  label="Total employees"
                  value={employees.length}
                  sub="+3 this month"
                  theme={STAT_THEMES[0]}
                />
                <StatCard
                  label="Present today"
                  value={analytics.presentToday}
                  sub={`${attendancePct}% attendance`}
                  theme={STAT_THEMES[1]}
                />
                <StatCard
                  label="Total records"
                  value={analytics.totalRecords.toLocaleString()}
                  sub="All time"
                  theme={STAT_THEMES[2]}
                />
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)",
                  gap: "14px",
                }}
              >
                <AttendanceChart data={attendanceData} />
                <DepartmentChart employees={employees} />
              </div>
            </>
          )}

          {/* ── EMPLOYEES ── */}
          {page === "employees" && (
            <>
              <AddEmployee refreshEmployees={fetchEmployees} />
              <EmployeeList employees={employees} refreshEmployees={fetchEmployees} />
            </>
          )}

          {/* ── ATTENDANCE ── */}
          {page === "attendance" && (
            <>
              <ImportAttendance />
              <AttendanceStats
                employees={employees}
                presentToday={analytics.presentToday}
              />
            </>
          )}

          {/* ── REPORTS ── */}
          {page === "reports" && <MonthlyAttendanceReport />}

          {/* ── PAYROLL ── */}
          {page === "payroll" && (
            <>
              <PayrollPage />
              <GenratePayroll />
            </>
          )}

          {/* ── DOCUMENTS ── */}
          {page === "documents" && <UploadDocument />}
        </div>
      </main>
    </div>
  );
}

export default HRDashboard;