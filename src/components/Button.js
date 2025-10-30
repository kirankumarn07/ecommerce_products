import React from "react";

const Button = ({ label, onClick, variant = "primary", disabled }) => {
  const styles = {
    primary: {
      backgroundColor: "#007bff",
      color: "#fff",
      border: "none",
      padding: "8px 14px",
      borderRadius: "5px",
      cursor: "pointer",
    },
    secondary: {
      backgroundColor: "#f0f0f0",
      color: "#333",
      border: "1px solid #ccc",
      padding: "8px 14px",
      borderRadius: "5px",
      cursor: "pointer",
    },
  };
  return (
    <button style={styles[variant]} onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
};
export default Button;
