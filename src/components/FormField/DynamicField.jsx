// DynamicField.jsx
import "./InputField.css";
import React from "react";

const DynamicField = ({ label, type, value, onChange, options = [], name, error }) => {
  return (
    <div className="input">
      <p className="text">{label}</p>

      {type === "select" ? (
        <select
          className="select-form"
          value={value}
          onChange={onChange}
          name={name}
        >
          <option value="">اختر...</option>
          {options.map((opt, index) => (
            <option key={index} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type} // هون ممكن يكون text أو number أو date
          className="input-form"
          value={value}
          name={name}
          onChange={onChange}
        />
      )}

      {error && <p className="field-error">{error}</p>}
    </div>
  );
};

export default DynamicField;
