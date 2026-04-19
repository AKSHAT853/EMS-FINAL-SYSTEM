import React, { useEffect, useState } from "react";

const PROFILE_API = "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/employee/";
const ATTENDANCE_API = "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/attendance/";
const LEAVE_API = "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/leave/";

function EmployeeProfile() {
  const [employee, setEmployee] = useState(null);
  const [attendance, setAttendance] = useState([]);
  const [leave, setLeave] = useState([]);
  const [searchId, setSearchId] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const employeeId = localStorage.getItem("employeeId");

  useEffect(() => {
    fetchAll(employeeId);
  }, [employeeId]);

  const fetchAll = async (id) => {
    if (!id) {
        setLoading(false);
        return;
    };

    try {
      setLoading(true);
      setError(""); // Reset error on new search

      const [profileRes, attendanceRes, leaveRes] = await Promise.all([
        fetch(PROFILE_API + id),
        fetch(ATTENDANCE_API + id),
        fetch(LEAVE_API + id)
      ]);

      const profileData = await profileRes.json();
      const attendanceData = await attendanceRes.json();
      const leaveData = await leaveRes.json();

      if (!profileRes.ok) throw new Error(profileData.message || "User not found");

      setEmployee(profileData);
      setAttendance(Array.isArray(attendanceData) ? attendanceData : [attendanceData]);
      setLeave(Array.isArray(leaveData) ? leaveData : [leaveData]);

    } catch (err) {
      console.error(err);
      setError("Unable to find employee records. Please check the ID.");
    }

    setLoading(false);
  };

  const handleSearch = () => {
    if (!searchId) return alert("Enter Employee ID");
    fetchAll(searchId.toUpperCase());
  };

  if (loading) return (
    <div style={styles.loaderContainer}>
        <div style={styles.loader}></div>
        <p>Fetching Records...</p>
    </div>
  );

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Employee Management</h1>
        <div style={styles.searchBox}>
          <input
            placeholder="Search ID (e.g. EMP101)"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            style={styles.input}
          />
          <button onClick={handleSearch} style={styles.button}>
            Search
          </button>
        </div>
      </header>

      {error && <div style={styles.errorAlert}>{error}</div>}

      <div style={styles.dashboardGrid}>
        {/* PROFILE CARD */}
        <div style={{ ...styles.card, ...styles.profileCard }}>
          <div style={styles.avatar}>
            {employee?.name ? employee.name.charAt(0) : "?"}
          </div>
          <h2 style={styles.employeeName}>{employee?.name || "N/A"}</h2>
          <span style={styles.badge}>{employee?.role || "Position Unknown"}</span>
          
          <div style={styles.infoList}>
            <div style={styles.infoItem}>
              <span style={styles.label}>ID</span>
              <span style={styles.value}>{employee?.id}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.label}>Email</span>
              <span style={styles.value}>{employee?.personalEmail}</span>
            </div>
            <div style={styles.infoItem}>
              <span style={styles.label}>Department</span>
              <span style={styles.value}>{employee?.department}</span>
            </div>
          </div>
        </div>

        {/* DATA SECTION */}
        <div style={styles.tablesContainer}>
          {/* ATTENDANCE */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Recent Attendance</h3>
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Check In</th>
                    <th>Check Out</th>
                  </tr>
                </thead>
                <tbody>
                  {attendance.length > 0 ? attendance.map((a, i) => (
                    <tr key={i}>
                      <td>{a.date}</td>
                      <td style={{color: '#059669'}}>{a.checkIn}</td>
                      <td style={{color: '#dc2626'}}>{a.checkOut}</td>
                    </tr>
                  )) : <tr><td colSpan="3" style={styles.noData}>No attendance records found</td></tr>}
                </tbody>
              </table>
            </div>
          </div>

          {/* LEAVE */}
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>Leave History</h3>
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Duration</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {leave.length > 0 ? leave.map((l, i) => (
                    <tr key={i}>
                      <td><span style={styles.leaveTypeTag}>{l.leaveType}</span></td>
                      <td>{l.startDate} - {l.endDate}</td>
                      <td>
                        <span style={{
                            ...styles.statusBadge, 
                            backgroundColor: l.status === 'Approved' ? '#dcfce7' : '#fee2e2',
                            color: l.status === 'Approved' ? '#166534' : '#991b1b'
                        }}>
                            {l.status}
                        </span>
                      </td>
                    </tr>
                  )) : <tr><td colSpan="3" style={styles.noData}>No leave records found</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmployeeProfile;

// ================= MODERN STYLES =================
const styles = {
  container: {
    padding: "40px 20px",
    background: "#f1f5f9",
    minHeight: "100vh",
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    color: "#1e293b"
  },
  header: {
    maxWidth: "1100px",
    margin: "0 auto 30px auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "20px"
  },
  title: {
    fontSize: "24px",
    fontWeight: "700",
    margin: 0,
    color: "#0f172a"
  },
  dashboardGrid: {
    maxWidth: "1100px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "320px 1fr",
    gap: "24px"
  },
  tablesContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "24px"
  },
  card: {
    background: "#ffffff",
    borderRadius: "16px",
    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    padding: "24px",
    border: "1px solid #e2e8f0"
  },
  profileCard: {
    textAlign: "center",
    height: "fit-content",
    position: "sticky",
    top: "20px"
  },
  avatar: {
    width: "80px",
    height: "80px",
    background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
    borderRadius: "50%",
    margin: "0 auto 16px auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "32px",
    color: "white",
    fontWeight: "600"
  },
  employeeName: {
    fontSize: "20px",
    margin: "0 0 8px 0",
    color: "#0f172a"
  },
  badge: {
    background: "#eef2ff",
    color: "#4338ca",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "600",
    textTransform: "uppercase"
  },
  infoList: {
    marginTop: "24px",
    textAlign: "left",
    borderTop: "1px solid #f1f5f9",
    paddingTop: "16px"
  },
  infoItem: {
    marginBottom: "12px",
    display: "flex",
    flexDirection: "column"
  },
  label: {
    fontSize: "11px",
    color: "#64748b",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    fontWeight: "600"
  },
  value: {
    fontSize: "14px",
    color: "#334155",
    fontWeight: "500"
  },
  searchBox: {
    display: "flex",
    gap: "8px",
    background: "#fff",
    padding: "6px",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
  },
  input: {
    padding: "10px 16px",
    borderRadius: "8px",
    border: "1px solid #e2e8f0",
    outline: "none",
    width: "220px",
    fontSize: "14px"
  },
  button: {
    padding: "10px 20px",
    background: "#0f172a",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "background 0.2s"
  },
  cardTitle: {
    fontSize: "18px",
    margin: "0 0 16px 0",
    fontWeight: "600"
  },
  tableWrapper: {
    overflowX: "auto"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    textAlign: "left",
    fontSize: "14px"
  },
  noData: {
    textAlign: "center",
    padding: "20px",
    color: "#94a3b8",
    fontStyle: "italic"
  },
  statusBadge: {
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: "600"
  },
  leaveTypeTag: {
    fontWeight: "600",
    color: "#475569"
  },
  errorAlert: {
    maxWidth: "1100px",
    margin: "0 auto 20px auto",
    padding: "12px 20px",
    background: "#fef2f2",
    color: "#dc2626",
    borderRadius: "8px",
    border: "1px solid #fee2e2",
    fontSize: "14px"
  },
  loaderContainer: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#f1f5f9",
    color: "#64748b"
  },
  loader: {
    border: "4px solid #e2e8f0",
    borderTop: "4px solid #6366f1",
    borderRadius: "50%",
    width: "40px",
    height: "40px",
    animation: "spin 1s linear infinite",
    marginBottom: "16px"
  }
};

// CSS Animation for Loader
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
  tr { border-bottom: 1px solid #f1f5f9; transition: background 0.2s; }
  tr:hover { background: #f8fafc; }
  th { color: #64748b; font-weight: 600; padding: 12px 8px; font-size: 12px; text-transform: uppercase; }
  td { padding: 12px 8px; }
`;
document.head.appendChild(styleSheet);