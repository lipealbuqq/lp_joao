import React from "react";

export default function FormatPicker({ formats = [], activeFormatId, onSelectFormat, brandColor = "#162F87", accentColor = "#E65100" }) {
  if (!formats.length) return null;

  return (
    <div className="flex items-center justify-between gap-2.5 w-full">
      {formats.map((fmt) => {
        const isActive = fmt.id === activeFormatId;
        return (
          <button
            key={fmt.id}
            type="button"
            onClick={() => onSelectFormat(fmt.id)}
            className="flex-1 py-2.5 px-4 rounded-full font-black text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 cursor-pointer text-center"
            style={{
              background: isActive ? accentColor : "white",
              color: isActive ? "white" : brandColor,
              border: isActive ? `1.5px solid ${accentColor}` : `1.5px solid ${brandColor}`,
              boxShadow: isActive ? `0 4px 14px ${accentColor}40` : "none",
            }}
          >
            {fmt.label}
          </button>
        );
      })}
    </div>
  );
}
