import React, { useState } from "react";
import {
  CognitoUser,
  AuthenticationDetails
} from "amazon-cognito-identity-js";

import UserPool from "../config/cognito";
import { useNavigate } from "react-router-dom";
import { Lock, Mail, Loader2, Hexagon } from "lucide-react"; // Icons for a modern look

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    const user = new CognitoUser({
      Username: email.trim(),
      Pool: UserPool
    });

    const authDetails = new AuthenticationDetails({
      Username: email.trim(),
      Password: password
    });

    user.authenticateUser(authDetails, {
      onSuccess: (result) => {
        const token = result.getIdToken().getJwtToken();
        localStorage.setItem("token", token);

        const payload = JSON.parse(atob(token.split(".")[1]));
        const groups = payload["cognito:groups"] || [];
        const role = groups[0] || "Employee";

        localStorage.setItem("role", role);

        const empId = email.split("@")[0].toUpperCase();
        localStorage.setItem("employeeId", empId);

        setLoading(false);
        if (role === "Admin") navigate("/admin-leave");
        else if (role === "HR") navigate("/hr");
        else navigate("/profile");
      },

      onFailure: (err) => {
        console.error(err);
        if (err.message.includes("Password attempts exceeded")) {
          setError("Account locked. Try again after 10 minutes.");
        } else {
          setError(err.message || "Login failed. Please check your credentials.");
        }
        setLoading(false);
      },

      newPasswordRequired: (userAttributes) => {
        delete userAttributes.email_verified;
        window.tempUser = user;
        window.tempAttributes = userAttributes;
        setLoading(false);
        navigate("/set-password");
      }
    });
  };

  return (
    <div style={styles.pageWrapper}>
      {/* Dynamic Background Blur */}
      <div style={styles.blob1}></div>
      <div style={styles.blob2}></div>

      <div style={styles.loginCard}>
        <div style={styles.header}>
          <div style={styles.logoIcon}>
            <Hexagon size={28} fill="#fff" />
          </div>
          <h2 style={styles.title}>Welcome Back</h2>
          <p style={styles.subtitle}>Log in to your CloudEdge account</p>
        </div>

        <form onSubmit={handleLogin} style={styles.form}>
          <div style={styles.inputGroup}>
            <Mail size={18} style={styles.icon} />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <Lock size={18} style={styles.icon} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          {error && <div style={styles.errorBox}>{error}</div>}

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? (
              <Loader2 className="spinner" size={20} style={{ animation: "spin 1s linear infinite" }} />
            ) : (
              "Sign In"
            )}
          </button>
        </form>

        <p style={styles.footerText}>
          Having trouble? <span style={{ color: "#2563eb", cursor: "pointer" }}>Contact HR Support</span>
        </p>
      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        input:focus { outline: none; border-color: #2563eb !important; box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1); }
      `}</style>
    </div>
  );
}

const styles = {
  pageWrapper: {
    height: "100vh",
    width: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f8fafc",
    position: "relative",
    overflow: "hidden",
    fontFamily: "'Inter', sans-serif",
  },
  blob1: {
    position: "absolute",
    width: "400px",
    height: "400px",
    background: "rgba(37, 99, 235, 0.15)",
    borderRadius: "50%",
    filter: "blur(80px)",
    top: "-100px",
    right: "-100px",
  },
  blob2: {
    position: "absolute",
    width: "300px",
    height: "300px",
    background: "rgba(139, 92, 246, 0.15)",
    borderRadius: "50%",
    filter: "blur(80px)",
    bottom: "-50px",
    left: "-50px",
  },
  loginCard: {
    width: "100%",
    maxWidth: "420px",
    padding: "48px",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    backdropFilter: "blur(10px)",
    borderRadius: "24px",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
    border: "1px solid rgba(255, 255, 255, 0.5)",
    zIndex: 1,
  },
  header: {
    textAlign: "center",
    marginBottom: "32px",
  },
  logoIcon: {
    width: "56px",
    height: "56px",
    backgroundColor: "#2563eb",
    borderRadius: "14px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 16px",
    color: "#fff",
    boxShadow: "0 10px 15px -3px rgba(37, 99, 235, 0.3)",
  },
  title: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#0f172a",
    margin: "0 0 8px 0",
  },
  subtitle: {
    fontSize: "14px",
    color: "#64748b",
    margin: 0,
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  inputGroup: {
    position: "relative",
    display: "flex",
    alignItems: "center",
  },
  icon: {
    position: "absolute",
    left: "14px",
    color: "#94a3b8",
  },
  input: {
    width: "100%",
    padding: "14px 14px 14px 44px",
    borderRadius: "12px",
    border: "1px solid #e2e8f0",
    fontSize: "15px",
    transition: "all 0.2s ease",
    backgroundColor: "#fff",
  },
  button: {
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    boxShadow: "0 4px 6px -1px rgba(37, 99, 235, 0.2)",
    transition: "transform 0.1s active",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  errorBox: {
    padding: "12px",
    borderRadius: "8px",
    backgroundColor: "#fef2f2",
    color: "#ef4444",
    fontSize: "13px",
    fontWeight: "500",
    border: "1px solid #fee2e2",
  },
  footerText: {
    textAlign: "center",
    marginTop: "24px",
    fontSize: "13px",
    color: "#94a3b8",
  },
};

export default Login;