// EditModal.jsx
import React, { useState } from "react";
import ReactDOM from "react-dom";
import "./EditModal.css";
import DynamicField from "../../FormField/DynamicField";

const EditModal = ({ field, type = "text", value, onClose, onSave, options = [] }) => {
  const [newValue, setNewValue] = useState(value || "");
  const [error, setError] = useState("");
  const handleChange = (e) => setNewValue(e.target.value);

  const handleSubmit =async (e) => {
    e.preventDefault();
     const success = await onSave(field, newValue, setError); // نمرر setError
    if (success) onClose();
  };

  return ReactDOM.createPortal(
    <div className="edit-emp-modal-backdrop" onClick={onClose}>
      <div className="edit-emp-modal-content" onClick={(e) => e.stopPropagation()}>
        <h3>تعديل {field}</h3>
        <form onSubmit={handleSubmit}>
          <DynamicField
            label={field}
            type={type}
            value={newValue}
            name={field}
            onChange={handleChange}
            options={options}
            error={error}
          />

          <div className="edit-emp-modal-buttons">
          
            <button type="button" className="edit-emp-button-cancel" onClick={onClose}>إلغاء</button>
              <button type="submit" className="edit-emp-button">حفظ</button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

export default EditModal;
