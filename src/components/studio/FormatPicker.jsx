import React from "react";

export default function FormatPicker({ templates, selectedId, onSelect, accentColor = "#E65100" }) {
  if (!templates?.length) return null;

  return (
    <div style={{
      display: "inline-flex",
      background: "#F1F5F9",
      padding: "4px",
      borderRadius: "50px",
      gap: "4px",
      width: "100%",
      maxWidth: "380px",
    }}>
      {templates.map((tpl) => {
        const isActive = tpl.id === selectedId;
        const label = tpl.name.split(" ")[0]; // "Avatar", "Feed", "Story"
        return (
          <button
            key={tpl.id}
            type="button"
            onClick={() => onSelect(tpl)}
            style={{
              flex: 1,
              padding: "10px 14px",
              borderRadius: "50px",
              border: "none",
              background: isActive ? accentColor : "transparent",
              color: isActive ? "white" : "#475569",
              fontWeight: "800",
              fontSize: "13px",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.15s ease",
              textAlign: "center",
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
