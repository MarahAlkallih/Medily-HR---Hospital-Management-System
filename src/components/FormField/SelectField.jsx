// SelectField.jsx
import "./InputField.css";
import React from "react";

const SelectorField = ({ label, value, onChange, options = [], name }) => {
  return (
    <div className="input">
      <p className="text">{label}</p>
      <select
        className="select-form"
        value={value}
        onChange={onChange}
        name={name}
      >
        <option value=""> </option>
        {options.map((opt, index) => (
          <option key={index} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectorField;
