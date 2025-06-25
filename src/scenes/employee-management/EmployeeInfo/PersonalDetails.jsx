import React, { useState,useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import EditIcon from "@mui/icons-material/Edit";
import EditModal from "../../../components/Modal/EditModal";
import "./PersonalDetails.css";
import {editEmp,fetchByID,resetSuccess} from "../../../features/employees/EmpSlice";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const PersonalDetails = ({ details }) => {
  const {success,error}=useSelector((state)=>state.employees);
  const dispatch = useDispatch();
 
  const [editingField, setEditingField] = useState(null);
  const [editingValue, setEditingValue] = useState("");

  const handleEditClick = (label, value) => {
    setEditingField(label);
    setEditingValue(value);
  };

  const handleModalClose = () => {
    setEditingField(null);
    setEditingValue("");
  };
  const fieldMap = {
  "الاسم الأول": "first_name",
  "الاسم الأخير": "last_name",
  "الاسم الكامل": "full_name",
  "الرقم الوطني": "ntional_number",
  "العنوان": "address",
  "الفئة": "class_id",
  "نوع العقد": "contract_type",
  "الراتب": "current_gross_salary",
  "رقم الهاتف": "phone_number",
  "الوضع الحالي": "current_situation",
  "الوضع العائلي": "family_situation",
  "المسمى الوظيفي": "job_title_id",
  "الشهادة": "ce_id",
  "التخصص الفرعي": "subs_id",
};

const numericFields = ["ntional_number", "current_gross_salary", "ce_id", "class_id", "job_title_id", "subs_id"];
useEffect(() => {
  if (success) {
    toast.success("تم تعديل البيانات بنجاح");
     dispatch(resetSuccess());
  }
}, [success,dispatch]);
const handleSave = (label, newValue) => {
  const field = fieldMap[label];

  if (!field) {
    console.error("حقل غير معروف:", label);
    return;
  }

  const formattedValue = numericFields.includes(field) ? Number(newValue) : newValue;

  const data = {
    [field]: formattedValue,
  };

  console.log("البيانات المرسلة:", data);

  dispatch(editEmp({ id: details.id, data }))
    .unwrap()
    .then(() => {
        dispatch(fetchByID(details.id));
      handleModalClose();
    })
    .catch((error) => {
      console.error("خطأ أثناء التعديل:", error);
    });
};




  if (!details) return null;

  const rows = [
    ["الاسم الأول", details.first_name],
    ["الاسم الأخير", details.last_name],
    ["الاسم الكامل", details.full_name],
    ["الرقم الوطني", details.ntional_number],
    ["العنوان", details.address],
    ["الفئة", details.class?.name],
    ["نوع العقد", details.contract_type],
    ["الراتب", details.current_gross_salary],
    ["رقم الهاتف", details.phone_number],
    ["الوضع الحالي", details.current_situation],
    ["الوضع العائلي", details.family_situation],
    ["المسمى الوظيفي", details.jobTitle?.name],
    ["الشهادة", details.Specialization?.name],
    ["التخصص الفرعي", details.Subspecialty?.name],
  ];

  return (
    <div className="details-container">
      <table className="details-table">
        <thead>
          <tr>
            <th>اسم الحقل</th>
            <th>القيمة</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([label, value], index) => (
            <tr key={index}>
              <td>{label}</td>
              <td className="value-cell">
                <span>{value}</span>
                <EditIcon
                  className="edit-icon"
                  onClick={() => handleEditClick(label, value)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editingField && (
        <EditModal
          field={editingField}
          value={editingValue}
          onClose={handleModalClose}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

export default PersonalDetails;
