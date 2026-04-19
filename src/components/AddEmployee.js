import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Mail, 
  Briefcase, 
  Building2, 
  UserPlus, 
  CheckCircle, 
  Loader2, 
  Sparkles 
} from "lucide-react";

const API = "https://a4xwzmy45l.execute-api.ap-south-1.amazonaws.com/dev/employee";

function AddEmployee({ refreshEmployees }) {
  const [formData, setFormData] = useState({ name: "", personalEmail: "", role: "", department: "" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(API, { 
        method: "POST", 
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify(formData) 
      });
      const data = await res.json();
      setResult(data);
      setFormData({ name: "", personalEmail: "", role: "", department: "" });
      refreshEmployees();
    } catch (err) {
      console.error(err);
      alert("Submission failed. Please check the console.");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    { name: "name", label: "Full Name", placeholder: "Akshat Shukla", icon: <User size={18} />, type: "text" },
    { name: "personalEmail", label: "Personal Email", placeholder: "name@example.com", icon: <Mail size={18} />, type: "email" },
    { name: "role", label: "Role", placeholder: "Cloud Engineer", icon: <Briefcase size={18} />, type: "text" },
    { name: "department", label: "Department", placeholder: "Engineering", icon: <Building2 size={18} />, type: "text" },
  ];

  return (
    <div className="ae-container" style={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={styles.card}
      >
        {/* Header Section */}
        <div style={styles.header}>
          <div style={styles.iconBox}>
            <UserPlus size={24} color="#fff" />
          </div>
          <div>
            <h2 style={styles.title}>Onboard New Talent</h2>
            <p style={styles.subtitle}>Fill in the details to provision company credentials.</p>
          </div>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.grid}>
            {fields.map((field) => (
              <div key={field.name} style={styles.inputGroup}>
                <label style={styles.label}>{field.label}</label>
                <div style={styles.inputWrapper}>
                  <span style={styles.inputIcon}>{field.icon}</span>
                  <input
                    style={styles.input}
                    name={field.name}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={formData[field.name]}
                    onChange={handleChange}
                    required={field.name === "name" || field.name === "personalEmail"}
                  />
                </div>
              </div>
            ))}
          </div>

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            disabled={loading}
            style={{
              ...styles.submitBtn,
              backgroundColor: loading ? "#94a3b8" : "#2563eb"
            }}
          >
            {loading ? (
              <Loader2 className="spin" size={20} />
            ) : (
              <>
                <Sparkles size={18} />
                <span>Finalize Onboarding</span>
              </>
            )}
          </motion.button>
        </form>

        {/* Success Panel */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              style={styles.successPanel}
            >
              <div style={styles.successHeader}>
                <CheckCircle size={20} color="#10b981" />
                <span style={{ color: "#065f46", fontWeight: "600" }}>Provisioning Complete</span>
              </div>
              
              <div style={styles.resultBox}>
                <div style={styles.resultRow}>
                  <span style={styles.resultLabel}>Employee ID</span>
                  <span style={styles.idBadge}>{result.employeeId}</span>
                </div>
                <div style={styles.resultRow}>
                  <span style={styles.resultLabel}>Work Email</span>
                  <span style={styles.emailText}>{result.companyEmail}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .spin { animation: spin 1s linear infinite; }
        input:focus { outline: none; border-color: #2563eb !important; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }
      `}</style>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    fontFamily: "'Inter', sans-serif",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "20px",
    padding: "32px",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    border: "1px solid #f1f5f9",
  },
  header: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "32px",
  },
  iconBox: {
    width: "48px",
    height: "48px",
    backgroundColor: "#2563eb",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 10px 15px -3px rgba(37, 99, 235, 0.2)",
  },
  title: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "700",
    color: "#0f172a",
  },
  subtitle: {
    margin: "4px 0 0 0",
    fontSize: "14px",
    color: "#64748b",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#475569",
  },
  inputWrapper: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  inputIcon: {
    position: "absolute",
    left: "12px",
    color: "#94a3b8",
  },
  input: {
    width: "100%",
    padding: "12px 12px 12px 40px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    fontSize: "14px",
    backgroundColor: "#f8fafc",
    transition: "all 0.2s",
  },
  submitBtn: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
    marginTop: "10px",
  },
  successPanel: {
    marginTop: "32px",
    padding: "24px",
    backgroundColor: "#f0fdf4",
    borderRadius: "16px",
    border: "1px solid #dcfce7",
    overflow: "hidden",
  },
  successHeader: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px",
  },
  resultBox: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  resultRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    backgroundColor: "#ffffff",
    borderRadius: "10px",
    border: "1px solid rgba(16, 185, 129, 0.1)",
  },
  resultLabel: {
    fontSize: "13px",
    color: "#64748b",
    fontWeight: "500",
  },
  idBadge: {
    fontSize: "12px",
    fontWeight: "700",
    color: "#2563eb",
    backgroundColor: "#eff6ff",
    padding: "4px 10px",
    borderRadius: "6px",
    fontFamily: "monospace",
  },
  emailText: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#0f172a",
  }
};

export default AddEmployee;