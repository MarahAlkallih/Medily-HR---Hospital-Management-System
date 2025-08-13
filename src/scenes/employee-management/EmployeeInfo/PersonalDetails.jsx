import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import EditIcon from "@mui/icons-material/Edit";
import EditModal from "../../../components/Modal/editModal/EditModal.jsx";
import "./PersonalDetails.css";
import { editEmp, fetchByID, resetSuccess } from "../../../features/employees/EmpSlice";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getClasses } from "../../../features/classes/ClassSlice.js";
import { getJobs } from "../../../features/job title/jobTitlesSlice.js";
import { getAQ } from "../../../features/academic qualifications/aqSlice.js";

const PersonalDetails = ({ details }) => {
  const { success } = useSelector((state) => state.employees);
  const { classes } = useSelector((state) => state.classes);
  const { jobTitles } = useSelector((state) => state.jobTitles);
  const { aq } = useSelector((state) => state.qualifications);
  const dispatch = useDispatch();

  const [editingField, setEditingField] = useState(null);
  const [editingValue, setEditingValue] = useState("");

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
    "التخصص": "sb_id",
    "التخصص الفرعي" : "subs_id",
  
  };

  const numericFields = [
    "current_gross_salary",
    "ce_id",
    "class_id",
    "job_title_id",
    "subs_id",
  ];

  const selectFields = {
    "الفئة": classes.map((c) => ({ label: c.name, value: c.id })),
    "المسمى الوظيفي": jobTitles.map((j) => ({ label: j.name, value: j.id })),
    "الشهادة": aq.map((q) => ({ label: q.name, value: q.id })),
  };


useEffect(() => {
  dispatch(getAQ());
  dispatch(getClasses());
  dispatch(getJobs());
}, [dispatch]);


const numericFields = [ "current_gross_salary", "ce_id", "class_id", "job_title_id", "subs_id"];

const handleSave = (label, newValue) => {
  const field = fieldMap[label];

  const handleEditClick = (label, value) => {
    let actualValue = value;

    if (label === "الفئة") {
      actualValue = classes.find((c) => c.name === value)?.id || "";
    } else if (label === "المسمى الوظيفي") {
      actualValue = jobTitles.find((j) => j.name === value)?.id || "";
    } else if (label === "الشهادة") {
      actualValue = aq.find((q) => q.name === value)?.id || "";
    }

    setEditingField(label);
    setEditingValue(actualValue);
  };

  console.log("البيانات المرسلة:", data);

  dispatch(editEmp({ id: details.id, data }))
    .unwrap()
    .then(() => {
        dispatch(fetchByID(details.id));
      toast.success("تم تعديل البيانات بنجاح");
      handleModalClose();
    })
    .catch((error) => {
      console.error("خطأ أثناء التعديل:", error);
    });
};


  const handleSave = (label, newValue) => {
    const field = fieldMap[label];

    if (!field) {
      console.error("حقل غير معروف:", label);
      return;
    }

    const formattedValue = numericFields.includes(field)
      ? Number(newValue)
      : newValue;

    const data = {
      [field]: formattedValue,
    };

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
    ["الرقم الوطني", details.national_number],
    ["العنوان", details.address],
    ["نوع العقد", details.contract_type],
    ["الراتب", details.current_gross_salary],
    ["رقم الهاتف", details.phone_number],
    ["الوضع الحالي", details.current_situation],
    ["الوضع العائلي", details.family_situation],
    ["الفئة", details.class.name],
    ["المسمى الوظيفي", details.jobTitle.name],
    ["الشهادة", details.Certificate.name],
    ["التخصص", details.Specialization.name],
    ["التخصص الفرعي", details.Subspecialty.name],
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
          selectOptions={selectFields[editingField] || null}
        />
      )}
    </div>
  );
};

export default PersonalDetails;
