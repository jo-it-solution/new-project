import React from "react";

export default function CustomInputText({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}) {
  return (
    <div className="input-group">
      {label && <label>{label}</label>}
      {type === "textarea" ? (
        <textarea
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
          placeholder={placeholder}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
          placeholder={placeholder}
        />
      )}
    </div>
  );
}
