import "./InputField.css";
import React from "react";
const InputField = ({ label,type, value, onChange,name,error }) => {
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
        <p className={"field-error"}>{error}</p>
    </div>
  );
};

export default InputField;
