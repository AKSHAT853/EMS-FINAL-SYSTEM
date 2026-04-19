import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SetPassword() {

  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = () => {

    if (loading) return;

    setLoading(true);
    setError("");

    const user = window.tempUser;

    if (!user) {
      setError("Session expired. Please login again.");
      setLoading(false);
      return;
    }

    // ✅ IMPORTANT: DO NOT PASS ATTRIBUTES (fixes your error)
    user.completeNewPasswordChallenge(newPassword, {}, {

      onSuccess: () => {
        alert("Password set successfully. Please login again.");
        window.tempUser = null;
        setLoading(false);
        navigate("/login");
      },

      onFailure: (err) => {
        console.error("Password Error:", err);

        setError(err.message || "Failed to set password");
        setLoading(false);
      }

    });
  };

  return (
    <div style={container}>
      <h2>Set New Password</h2>

      <input
        type="password"
        placeholder="Enter strong password (e.g. Hr@12345)"
        value={newPassword}
        onChange={(e)=>setNewPassword(e.target.value)}
        style={input}
      />

      <button onClick={handleSubmit} style={button} disabled={loading}>
        {loading ? "Updating..." : "Update Password"}
      </button>

      {error && <p style={{color:"red", marginTop:"10px"}}>{error}</p>}
    </div>
  );
}

export default SetPassword;


// ================= STYLES =================
const container = {
  maxWidth: "400px",
  margin: "100px auto",
  padding: "30px",
  background: "#ffffff",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  textAlign: "center"
};

const input = {
  width: "100%",
  padding: "12px",
  margin: "15px 0",
  borderRadius: "8px",
  border: "1px solid #d1d5db"
};

const button = {
  width: "100%",
  padding: "12px",
  background: "#10b981",
  color: "#fff",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer"
};