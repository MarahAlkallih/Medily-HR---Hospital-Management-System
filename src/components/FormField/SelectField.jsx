import "./InputField.css";
import React from "react";
const SelectorField = ({ label, type = "text", value, onChange, options,name }) => {
  return (
    <div className="input">
      <p className="text">{label}</p>

      {options ? (
  <select className="select-form"
          value={value}
          onChange={onChange}
          name={name}
  >
    {options.map((opt, index) => (
      <option key={index} value={opt}>
        {opt}
      </option>
    ))}
  </select>
) : (
  <input
    type={type}
    className="input-form"
    value={value}
    name={name}
    onChange={onChange}
  />
)}

    </div>
  );
};

export default SelectorField;
