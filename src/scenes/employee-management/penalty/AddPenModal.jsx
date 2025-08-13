import React from "react";
import "./AddpenMod.css";

const Addpen = ({ onClose }) => {
  return (
    <div className="modal-overlay">
      <div className="card-container">
        <h3>إضافة عقوبة</h3>
        <p>هنا يمكن وضع الفورم أو المدخلات</p>
        <button onClick={onClose}>إغلاق</button>
      </div>
    </div>
  );
};

export default Addpen;
