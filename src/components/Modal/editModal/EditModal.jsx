import React, { useState } from "react";
import ReactDOM from "react-dom";
import "./EditModal.css"; 

const EditModal = ({ field, value, onClose, onSave, selectOptions }) => {
  const [newValue, setNewValue] = useState(value);

  const handleChange = (e) => {
    setNewValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(field, newValue);
  };

  return (
    <div className="edit-emp-modal-backdrop">
      <div className="edit-emp-modal-content">
        <h3>تعديل {field}</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={newValue}
            onChange={(e) => setNewValue(e.target.value)}
          />
          <div className="edit-emp-modal-buttons">
            <button type="submit" className="edit-emp-button">حفظ</button>
            <button type="button" className="edit-emp-button-cancel" onClick={onClose}>إلغاء</button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

export default EditModal;
