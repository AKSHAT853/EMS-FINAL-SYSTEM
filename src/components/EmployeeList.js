import React, { useState } from "react";
// Removed 'User' from the list below to fix the ESLint warning
import { Search, Edit2, Trash2, Check, X, Mail, Briefcase, Building2 } from "lucide-react";

const API = "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/employee";

function EmployeeList({ employees = [], refreshEmployees }) {
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({ name: "", personalEmail: "", role: "", department: "" });
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const startEdit = (emp) => {
    setEditingId(emp.id);
    setFormData({
      name: emp.name || "",
      personalEmail: emp.personalEmail || "",
      role: emp.role || "",
      department: emp.department || ""
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const updateEmployee = async () => {
    try {
      const res = await fetch(`${API}/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (!res.ok) { alert("Update failed"); return; }
      setEditingId(null);
      if (refreshEmployees) refreshEmployees();
    } catch (error) {
      console.error("Update error:", error);
    }
  };

  const deleteEmployee = async (id) => {
    if (!window.confirm("Are you sure you want to delete this employee?")) return;
    try {
      await fetch(`${API}/${id}`, { method: "DELETE" });
      if (refreshEmployees) refreshEmployees();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  const filteredEmployees = employees.filter(emp => {
    const text = search.toLowerCase();
    return (
      String(emp.id || "").toLowerCase().includes(text) ||
      String(emp.name || "").toLowerCase().includes(text) ||
      String(emp.role || "").toLowerCase().includes(text) ||
      String(emp.department || "").toLowerCase().includes(text)
    );
  });

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredEmployees.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h3 style={styles.title}>Team Directory</h3>
        <div style={styles.searchBox}>
          <Search size={18} style={styles.searchIcon} />
          <input
            style={styles.searchInput}
            placeholder="Search employees..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
          />
        </div>
      </header>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Employee</th>
              <th style={styles.th}>Role & Department</th>
              <th style={styles.th}>Contact</th>
              <th style={styles.th}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((emp) => (
              <tr key={emp.id} style={styles.tr}>
                <td style={styles.td}>
                  <div style={styles.userInfo}>
                    <div style={styles.avatar}>{emp.name?.charAt(0) || "U"}</div>
                    {editingId === emp.id ? (
                      <input style={styles.editInput} name="name" value={formData.name} onChange={handleChange} />
                    ) : (
                      <div>
                        <div style={styles.userName}>{emp.name}</div>
                        <div style={styles.userId}>ID: {emp.id}</div>
                      </div>
                    )}
                  </div>
                </td>
                <td style={styles.td}>
                  {editingId === emp.id ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                      <input style={styles.editInput} name="role" value={formData.role} onChange={handleChange} placeholder="Role" />
                      <input style={styles.editInput} name="department" value={formData.department} onChange={handleChange} placeholder="Department" />
                    </div>
                  ) : (
                    <div>
                      <div style={styles.badge}><Briefcase size={12} /> {emp.role}</div>
                      <div style={{ ...styles.badge, backgroundColor: '#f0fdf4', color: '#16a34a', marginTop: '4px' }}>
                        <Building2 size={12} /> {emp.department}
                      </div>
                    </div>
                  )}
                </td>
                <td style={styles.td}>
                  <div style={styles.emailWrapper}>
                    <Mail size={14} /> <span>{emp.companyEmail}</span>
                  </div>
                </td>
                <td style={styles.td}>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {editingId === emp.id ? (
                      <>
                        <button onClick={updateEmployee} style={styles.actionBtnSuccess}><Check size={16} /></button>
                        <button onClick={() => setEditingId(null)} style={styles.actionBtnDanger}><X size={16} /></button>
                      </>
                    ) : (
                      <>
                        <button onClick={() => startEdit(emp)} style={styles.actionBtnEdit}><Edit2 size={16} /></button>
                        <button onClick={() => deleteEmployee(emp.id)} style={styles.actionBtnDelete}><Trash2 size={16} /></button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <footer style={styles.footer}>
        <span style={styles.footerText}>
          Showing <b>{indexOfFirstItem + 1}</b> to <b>{Math.min(indexOfLastItem, filteredEmployees.length)}</b> of <b>{filteredEmployees.length}</b>
        </span>
        <div style={{ display: 'flex', gap: '5px' }}>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              style={currentPage === i + 1 ? styles.pageBtnActive : styles.pageBtn}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </footer>
    </div>
  );
}

const styles = {
  container: { backgroundColor: "#fff", borderRadius: "16px", padding: "24px", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1)", border: "1px solid #f1f5f9", fontFamily: "'Inter', sans-serif" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" },
  title: { fontSize: "18px", fontWeight: "700", color: "#1e293b", margin: 0 },
  searchBox: { position: "relative", width: "300px" },
  searchIcon: { position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#94a3b8" },
  searchInput: { width: "100%", padding: "10px 12px 10px 40px", borderRadius: "10px", border: "1px solid #e2e8f0", backgroundColor: "#f8fafc", outline: "none", fontSize: "14px" },
  tableWrapper: { overflowX: "auto", border: "1px solid #f1f5f9", borderRadius: "12px" },
  table: { width: "100%", borderCollapse: "collapse", textAlign: "left" },
  th: { padding: "12px 16px", backgroundColor: "#f8fafc", color: "#64748b", fontSize: "12px", fontWeight: "600", textTransform: "uppercase", letterSpacing: "0.5px" },
  tr: { borderBottom: "1px solid #f1f5f9", transition: "0.2s" },
  td: { padding: "16px", verticalAlign: "middle" },
  userInfo: { display: "flex", alignItems: "center", gap: "12px" },
  avatar: { width: "40px", height: "40px", borderRadius: "10px", backgroundColor: "#eff6ff", color: "#2563eb", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "700", fontSize: "16px" },
  userName: { fontSize: "14px", fontWeight: "600", color: "#1e293b" },
  userId: { fontSize: "12px", color: "#94a3b8" },
  badge: { display: "inline-flex", alignItems: "center", gap: "6px", padding: "4px 10px", borderRadius: "6px", backgroundColor: "#f1f5f9", color: "#475569", fontSize: "12px", fontWeight: "600" },
  emailWrapper: { display: "flex", alignItems: "center", gap: "8px", fontSize: "13px", color: "#64748b" },
  editInput: { padding: "6px 10px", border: "1px solid #2563eb", borderRadius: "6px", fontSize: "13px", width: "100%" },
  actionBtnEdit: { border: "none", padding: "8px", borderRadius: "8px", cursor: "pointer", backgroundColor: "#eff6ff", color: "#2563eb" },
  actionBtnDelete: { border: "none", padding: "8px", borderRadius: "8px", cursor: "pointer", backgroundColor: "#fef2f2", color: "#ef4444" },
  actionBtnSuccess: { border: "none", padding: "8px", borderRadius: "8px", cursor: "pointer", backgroundColor: "#f0fdf4", color: "#16a34a" },
  actionBtnDanger: { border: "none", padding: "8px", borderRadius: "8px", cursor: "pointer", backgroundColor: "#fff1f2", color: "#e11d48" },
  footer: { display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "24px" },
  footerText: { fontSize: "13px", color: "#64748b" },
  pageBtn: { padding: "6px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", backgroundColor: "#fff", cursor: "pointer", fontSize: "13px" },
  pageBtnActive: { padding: "6px 12px", borderRadius: "8px", border: "1px solid #2563eb", backgroundColor: "#2563eb", color: "#fff", cursor: "pointer", fontSize: "13px", fontWeight: "600" }
};

export default EmployeeList;