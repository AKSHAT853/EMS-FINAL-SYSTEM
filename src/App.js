import React, { useState, useEffect } from "react";
import { Routes, Route, NavLink, Navigate, useLocation } from "react-router-dom";

import {
  LayoutDashboard,
  User,
  CalendarCheck,
  FileText,
  ShieldCheck,
  BarChart3,
  LogOut,
  ChevronRight,
  Hexagon
} from "lucide-react";

import Login from "./pages/Login";
import HRDashboard from "./pages/HRDashboard";
import EmployeeProfile from "./pages/EmployeeProfile";
import AttendancePage from "./pages/Attendancepages";
import LeavePage from "./pages/LeavePage";
import AdminLeavePanel from "./pages/AdminLeavePanel";
import PerformancePanel from "./pages/PerformancePanel";
import SetPassword from "./pages/SetPassword";
import ProtectedRoute from "./auth/ProtectedRoute";

function App() {
  const location = useLocation();
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    setToken(localStorage.getItem("token"));
    setRole(localStorage.getItem("role"));
  }, [location]);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  const getDefaultRoute = () => {
    if (!token) return "/login";
    if (role === "Admin") return "/admin-leave";
    if (role === "HR") return "/hr";
    return "/profile";
  };

  const roleInitial = role ? role[0].toUpperCase() : "?";
  const roleColor =
    role === "Admin" ? "#2563eb" : role === "HR" ? "#10b981" : "#f59e0b";
  const roleBg =
    role === "Admin" ? "#eff6ff" : role === "HR" ? "#f0fdf4" : "#fffbeb";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          font-family: 'Inter', sans-serif;
          background: #f8fafc;
          color: #1e293b;
        }

        .app-shell {
          display: flex;
          min-height: 100vh;
        }

        /* ── SIDEBAR ── */
        .sidebar {
          position: fixed;
          top: 0; left: 0;
          height: 100vh;
          background: #ffffff;
          display: flex;
          flex-direction: column;
          border-right: 1px solid #e2e8f0;
          transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 100;
          overflow: hidden;
        }

        .sidebar.expanded { width: 260px; }
        .sidebar.collapsed { width: 72px; }

        /* Brand */
        .sidebar-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 20px;
          height: 72px;
          border-bottom: 1px solid #f1f5f9;
          flex-shrink: 0;
        }

        .brand-logo {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: #2563eb;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(37,99,235,0.25);
        }

        .brand-text {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 800;
          font-size: 1.1rem;
          color: #0f172a;
          letter-spacing: -0.4px;
          white-space: nowrap;
          transition: opacity 0.2s ease, width 0.2s ease;
        }

        .brand-text.hidden {
          opacity: 0;
          width: 0;
          overflow: hidden;
        }

        /* Toggle */
        .sidebar-toggle {
          position: absolute;
          right: -12px;
          top: 28px;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: 1px solid #e2e8f0;
          background: #ffffff;
          color: #94a3b8;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
          z-index: 10;
          box-shadow: 0 1px 4px rgba(0,0,0,0.08);
        }

        .sidebar-toggle:hover {
          color: #2563eb;
          border-color: #bfdbfe;
          background: #eff6ff;
        }

        .toggle-icon {
          transition: transform 0.3s ease;
        }

        .toggle-icon.rotated { transform: rotate(180deg); }

        /* Nav */
        .sidebar-nav {
          flex: 1;
          padding: 16px 12px;
          display: flex;
          flex-direction: column;
          gap: 1px;
          overflow-y: auto;
          overflow-x: hidden;
        }

        .sidebar-nav::-webkit-scrollbar { width: 0; }

        .nav-section-label {
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.2px;
          color: #94a3b8;
          padding: 16px 12px 8px;
          white-space: nowrap;
          transition: opacity 0.2s;
        }

        .nav-section-label.hidden {
          opacity: 0;
          height: 0;
          padding: 0;
          overflow: hidden;
        }

        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 10px 12px;
          border-radius: 9px;
          text-decoration: none;
          color: #64748b;
          font-weight: 500;
          font-size: 13.5px;
          transition: all 0.18s ease;
          white-space: nowrap;
          position: relative;
        }

        .sidebar-link:hover {
          background: #f8fafc;
          color: #1e293b;
          transform: translateX(2px);
        }

        .sidebar-link.active {
          background: #eff6ff;
          color: #2563eb;
          font-weight: 600;
        }

        .sidebar-link.active .link-icon {
          color: #2563eb;
        }

        .sidebar-link.active::before {
          content: '';
          position: absolute;
          left: 0;
          top: 22%;
          height: 56%;
          width: 3px;
          background: #2563eb;
          border-radius: 0 4px 4px 0;
        }

        .link-icon {
          flex-shrink: 0;
          color: #94a3b8;
          transition: color 0.18s;
        }

        .sidebar-link:hover .link-icon {
          color: #475569;
        }

        .link-label {
          white-space: nowrap;
        }

        /* Tooltip for collapsed */
        .sidebar.collapsed .sidebar-link {
          justify-content: center;
          padding: 10px 0;
        }

        .sidebar.collapsed .sidebar-link[data-tooltip]:hover::after {
          content: attr(data-tooltip);
          position: fixed;
          left: 80px;
          background: #1e293b;
          color: #f8fafc;
          padding: 6px 12px;
          border-radius: 7px;
          font-size: 12px;
          font-weight: 500;
          white-space: nowrap;
          z-index: 9999;
          pointer-events: none;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        /* Divider */
        .nav-divider {
          height: 1px;
          background: #f1f5f9;
          margin: 8px 4px;
        }

        /* Footer */
        .sidebar-footer {
          padding: 14px 12px;
          border-top: 1px solid #f1f5f9;
          flex-shrink: 0;
        }

        .user-card {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 10px;
          margin-bottom: 4px;
          transition: background 0.2s;
          cursor: default;
        }

        .user-card:hover {
          background: #f8fafc;
        }

        .user-avatar {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 13px;
          flex-shrink: 0;
        }

        .user-info-name {
          font-size: 13px;
          font-weight: 600;
          color: #1e293b;
          white-space: nowrap;
          line-height: 1.3;
        }

        .user-info-sub {
          font-size: 11px;
          color: #94a3b8;
          white-space: nowrap;
          line-height: 1.3;
        }

        .logout-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: 9px;
          border: none;
          background: transparent;
          color: #94a3b8;
          font-weight: 500;
          font-size: 13.5px;
          cursor: pointer;
          width: 100%;
          transition: all 0.2s ease;
          white-space: nowrap;
          font-family: 'Inter', sans-serif;
        }

        .logout-btn:hover {
          background: #fff1f2;
          color: #ef4444;
        }

        .logout-btn:hover .logout-icon {
          color: #ef4444;
        }

        /* ── MAIN CONTENT ── */
        .main-content {
          flex: 1;
          min-height: 100vh;
          transition: margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .main-content.with-sidebar-expanded { margin-left: 260px; }
        .main-content.with-sidebar-collapsed { margin-left: 72px; }
        .main-content.no-sidebar { margin-left: 0; }
      `}</style>

      <div className="app-shell">
        {token && (
          <aside className={`sidebar ${collapsed ? "collapsed" : "expanded"}`}>
            <button
              className="sidebar-toggle"
              onClick={() => setCollapsed(!collapsed)}
            >
              <ChevronRight
                size={13}
                className={`toggle-icon ${!collapsed ? "rotated" : ""}`}
              />
            </button>

            <div className="sidebar-brand">
              <div className="brand-logo">
                <Hexagon size={18} fill="currentColor" />
              </div>
              <span className={`brand-text ${collapsed ? "hidden" : ""}`}>
                CloudEdge
              </span>
            </div>

            <nav className="sidebar-nav">
              <div className={`nav-section-label ${collapsed ? "hidden" : ""}`}>
                Management
              </div>

              {role === "Admin" && (
                <>
                  <SidebarLink to="/hr" label="Dashboard" icon={<LayoutDashboard size={17} />} collapsed={collapsed} />
                  <SidebarLink to="/profile" label="My Profile" icon={<User size={17} />} collapsed={collapsed} />
                  <SidebarLink to="/attendance" label="Attendance" icon={<CalendarCheck size={17} />} collapsed={collapsed} />
                  <SidebarLink to="/leave" label="Leave Requests" icon={<FileText size={17} />} collapsed={collapsed} />
                  <div className="nav-divider" />
                  <SidebarLink to="/admin-leave" label="Admin Panel" icon={<ShieldCheck size={17} />} collapsed={collapsed} />
                  <SidebarLink to="/performance" label="Performance" icon={<BarChart3 size={17} />} collapsed={collapsed} />
                </>
              )}

              {role === "HR" && (
                <>
                  <SidebarLink to="/profile" label="Profile" icon={<User size={17} />} collapsed={collapsed} />
                  <SidebarLink to="/hr" label="Dashboard" icon={<LayoutDashboard size={17} />} collapsed={collapsed} />
                  <SidebarLink to="/attendance" label="Attendance" icon={<CalendarCheck size={17} />} collapsed={collapsed} />
                </>
              )}

              {role === "Employee" && (
                <>
                  <SidebarLink to="/profile" label="Profile" icon={<User size={17} />} collapsed={collapsed} />
                  <SidebarLink to="/attendance" label="My Attendance" icon={<CalendarCheck size={17} />} collapsed={collapsed} />
                  <SidebarLink to="/leave" label="Leave" icon={<FileText size={17} />} collapsed={collapsed} />
                </>
              )}
            </nav>

            <div className="sidebar-footer">
              <div
                className="user-card"
                style={collapsed ? { justifyContent: "center", padding: "10px 0" } : {}}
              >
                <div
                  className="user-avatar"
                  style={{ background: roleBg, color: roleColor }}
                >
                  {roleInitial}
                </div>
                {!collapsed && (
                  <div>
                    <div className="user-info-name">{role}</div>
                    <div className="user-info-sub">Logged in</div>
                  </div>
                )}
              </div>

              <button
                className="logout-btn"
                onClick={handleLogout}
                style={collapsed ? { justifyContent: "center" } : {}}
              >
                <LogOut size={17} className="logout-icon" />
                {!collapsed && <span>Logout</span>}
              </button>
            </div>
          </aside>
        )}

        <main
          className={`main-content ${
            !token
              ? "no-sidebar"
              : collapsed
              ? "with-sidebar-collapsed"
              : "with-sidebar-expanded"
          }`}
        >
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/set-password" element={<SetPassword />} />
            <Route
              path="/hr"
              element={
                <ProtectedRoute allowedRoles={["HR", "Admin"]}>
                  <HRDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute allowedRoles={["Employee", "Admin", "HR"]}>
                  <EmployeeProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/attendance"
              element={
                <ProtectedRoute allowedRoles={["HR", "Employee", "Admin"]}>
                  <AttendancePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/leave"
              element={
                <ProtectedRoute allowedRoles={["Employee", "Admin"]}>
                  <LeavePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin-leave"
              element={
                <ProtectedRoute allowedRoles={["Admin"]}>
                  <AdminLeavePanel />
                </ProtectedRoute>
              }
            />
            <Route
              path="/performance"
              element={
                <ProtectedRoute allowedRoles={["Admin"]}>
                  <PerformancePanel />
                </ProtectedRoute>
              }
            />
            <Route path="/" element={<Navigate to={getDefaultRoute()} />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default App;

function SidebarLink({ to, label, icon, collapsed }) {
  return (
    <NavLink
      to={to}
      data-tooltip={collapsed ? label : undefined}
      className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
    >
      <span className="link-icon">{icon}</span>
      {!collapsed && <span className="link-label">{label}</span>}
    </NavLink>
  );
}