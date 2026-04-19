import React, { useEffect, useState } from "react";

function ThemeToggle() {
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    if (dark) {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        padding: "10px 14px",
        borderRadius: "12px",
        border: "none",
        background: "#2563eb",
        color: "#fff",
        cursor: "pointer",
        zIndex: 9999
      }}
    >
      {dark ? "☀ Light" : "🌙 Dark"}
    </button>
  );
}

export default ThemeToggle;