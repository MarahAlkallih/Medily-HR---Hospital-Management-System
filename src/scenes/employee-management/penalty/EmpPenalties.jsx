import "./EmpPenalties.css";
import React, { useState } from "react";
import Addpen from "./AddPenModal";

const EmpPenList = () => {
  const [showModal, setShowModal] = useState(false);

  const handleOpenMod = () => {
    setShowModal(true);
  };

  const handleCloseMod = () => {
    setShowModal(false);
  };

  return (
    <div className="pen-container">
      <div className="pen-header">
        <h2>عقوبات الموظف</h2>
        <button className="add-pen" onClick={handleOpenMod}>
          اضافة عقوبة
        </button>
      </div>

 
      {showModal && <Addpen onClose={handleCloseMod} />}
    </div>
  );
};

export default EmpPenList;
