import React, { useState, useEffect } from "react";
import "./AddModModal.css";
import SelectorField from "../../../components/FormField/SelectField.jsx";
import { useDispatch, useSelector } from "react-redux";
import { getAllSalaryMod } from "../../../features/salary-modifications/CRUD/SalaryModSlice.js";
import { addMods,getAllMods,resetStatus } from "../../../features/employees/SalaryMods/SalaryModsSlice.js";
import { useParams } from "react-router-dom";

import { toast } from "react-toastify";
const AddModModal = ({ onClose,empId,isOpen }) => {
  const dispatch = useDispatch();
  const [modType, setModType] = useState(""); 
  const [selectedMod, setSelectedMod] = useState(""); 
  const { salaryMods } = useSelector((state) => state.salaryMod);
  
  const {allMods,addSuccess,error}=useSelector((state)=>state.empSalaryModsSlice);
const handleTypeChange = (e) => {
  setModType(e.target.value);
};

useEffect(() => {
  if (modType) {
    dispatch(getAllSalaryMod(modType));
  }
}, [dispatch, modType]);

 

 
  const modOptions = salaryMods?.map((mod) => ({
    label: mod.name,
    value: mod.id,
  })) || [];
const handleSubmit = (e) => {
  e.preventDefault();
  dispatch(addMods({ empId, id: { id: Number(selectedMod) } }));
};
useEffect(() => {
  if (addSuccess) {
    toast.success("تمت الإضافة بنجاح");
    dispatch(getAllMods(empId)); 
    dispatch(resetStatus());
    onClose(); 
  } else if (error) {
    toast.error(`${error}`);
    dispatch(resetStatus());
  }
}, [addSuccess, error]);



  return (
    <div className={isOpen?"add-mod-modal-overlay":"add-mod-modal-overlay-closed"}>
      <div className="add-mod-modal-content" style={{background:"white"}}>
        <h3>إضافة محدد جديد</h3>
        <form>
          <SelectorField
            label="نوع المحدد"
            value={modType}
            onChange={handleTypeChange}
            options={[
              { label: "خصم", value: "deduction" },
              { label: "مستحقات", value: "allowance" },
            ]}
          />

    
          <SelectorField
            label="اختر المحدد"
            value={selectedMod}
            onChange={(e) => setSelectedMod(e.target.value)}
            options={modOptions}
          />

          <div className="add-mod-modal-actions">
            <button type="submit" className="add-mod-butn" onClick={handleSubmit}>حفظ</button>
            <button type="button" className ="add-mod-butn"
            onClick={onClose}>
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
export default AddModModal;
