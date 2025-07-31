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

  return ReactDOM.createPortal(
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>تعديل: {field}</h3>
        <form onSubmit={handleSubmit}>
          {selectOptions ? (
            <select value={newValue} onChange={handleChange}>
              <option value="">-- اختر --</option>
              {selectOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : (
            <input type="text" value={newValue} onChange={handleChange} />
          )}

          <div className="modal-actions">
            <button type="submit">حفظ</button>
            <button type="button" onClick={onClose}>إلغاء</button>
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
};

export default EditModal;
