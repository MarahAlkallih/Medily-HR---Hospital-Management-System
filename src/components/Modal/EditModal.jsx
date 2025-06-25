// components/EditModal.jsx
import React, { useState } from "react";
import "./EditModal.css";

const EditModal = ({ field, value, onClose, onSave }) => {
  const [newValue, setNewValue] = useState(value);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(field, newValue);
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h3>تعديل {field}</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
          />
          <div className="modal-buttons">
            <button type="submit" className="text">حفظ</button>
            <button type="button" className="text" onClick={onClose}>إلغاء</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;
