import "./InputField.css";
import React from "react";
const InputField = ({ label,type, value, onChange,name }) => {
  return (
    <div className="input">
      <p className="text">{label}</p>
      <input
        type={type}
        className="input-form"
        value={value}
        name={name}
        onChange={onChange}
      />
    </div>
  );
};

export default InputField;
