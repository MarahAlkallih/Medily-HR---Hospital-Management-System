import React from "react";
import { useState } from "react";
import { FileText, User, DollarSign, Calendar } from "lucide-react";
import "./PersonalDetails.css";
import EditModal from "../../../components/Modal/editModal/EditModal";
// const formatDate = (dateString) => {
//   if (!dateString) return "غير محدد";
//   const d = new Date(dateString);
//   if (isNaN(d.getTime())) return "غير محدد";
//   return d.toLocaleDateString("ar-EG", {
//     day: "2-digit",
//     month: "2-digit", // أو "long" إذا بدك اسم الشهر
//     year: "numeric",
//     timeZone: "UTC", // نتجنب فرق التوقيت
//   });
// };

const PersonalDetails = ({ details }) => {
  const [editingField, setEditingField] = useState(null);
  const [editingValue, setEditingValue] = useState("");
  if (!details) return <p>لا يوجد بيانات لعرضها</p>;

  const formatDate = (dateString) => {
    if (!dateString) return "غير محدد";
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return "غير محدد";
    return d.toLocaleDateString("ar-EG", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC" });
  };

  const sections = [
    {
      title: "المعلومات الشخصية",
      fields: [
        { label: "الاسم الأول", value: details.first_name, type: "text", icon: <User /> },
        { label: "الاسم الأخير", value: details.last_name, type: "text", icon: <User /> },
        { label: "الاسم الكامل", value: details.full_name, type: "text", icon: <User /> },
        { label: "تاريخ الميلاد", value: details.birth_date, type: "date", icon: <Calendar /> },
        { label: "مكان الميلاد", value: details.birthplace, type: "text", icon: <FileText /> },
        {
          label: "الجنس", value: details.gender, type: "select", options: [
            { label: "ذكر", value: "ذكر" },
            { label: "أنثى", value: "أنثى" }
          ], icon: <FileText />
        },
        { label: "الرقم الوطني", value: details.national_number, type: "text", icon: <FileText /> },
        { label: "الجنسية", value: details.nationality, type: "text", icon: <FileText /> },
      ],
    },
    {
      title: "المعلومات الوظيفية",
      fields: [
        { label: "الاسم الوظيفي", value: details.jobTitle?.name, type: "text", icon: <FileText /> },
        { label: "الشهادة", value: details.Certificate?.name, type: "text", icon: <FileText /> },
        { label: "التخصص", value: details.Specialization?.name, type: "text", icon: <FileText /> },
        { label: "التخصص الفرعي", value: details.Subspecialty?.name, type: "text", icon: <FileText /> },
        {
          label: "نوع العقد", value: details.contract_type, type: "select", options: [
            { label: "دائم", value: "دائم" },
            { label: "مؤقت", value: "مؤقت" }
          ], icon: <FileText />
        },
        { label: "تاريخ التعيين", value: details.participation_date, type: "date", icon: <Calendar /> },
        { label: "الراتب الحالي", value: details.current_gross_salary, type: "number", icon: <DollarSign /> },
      ],
    },
    {
      title: "معلومات أخرى",
      fields: [
        { label: "الفئة", value: details.class?.name, type: "text", icon: <FileText /> },
        { label: "الفرع", value: details.branch, type: "text", icon: <FileText /> },
        { label: "رقم الهاتف", value: details.phone_number, type: "text", icon: <FileText /> },
        { label: "العنوان", value: details.address, type: "text", icon: <FileText /> },
      ],
    },
  ];

const handleCardClick = (field) => {
  setEditingField(field); 
};

  const handleSave = (field, newValue) => {
    console.log("حفظ الحقل:", field, newValue);

  };

  return (
    <div className="details-sections">
      {sections.map((section, sIdx) => (
        <div key={sIdx} className="details-section">
          <h3 className="section-title">{section.title}</h3>
          <div className="section-grid">
            {section.fields.map((field, idx) => (
              <div
                key={idx}
                className="detail-card"
                onClick={() => handleCardClick(field)}
              >
                <div className="icon">{field.icon}</div>
                <div className="info">
                  <div className="label">{field.label}</div>
                  <div className="value">{field.type === "date" ? formatDate(field.value) : (field.value ?? "غير محدد")}</div>
                </div>
              </div>

            ))}
          </div>
        </div>
      ))}

      {editingField && (
        <EditModal
          field={editingField.label}
          type={editingField.type}
          value={editingField.value}
          options={editingField.options || []}
          onClose={() => setEditingField(null)}
          onSave={handleSave}
        />
      )}

    </div>
  );
};

export default PersonalDetails;