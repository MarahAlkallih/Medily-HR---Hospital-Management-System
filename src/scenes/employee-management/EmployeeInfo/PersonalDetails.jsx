// PersonalDetails.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FileText, User, DollarSign, Calendar } from "lucide-react";
import PlaceIcon from "@mui/icons-material/Place";
import PersonPinIcon from "@mui/icons-material/PersonPin";
import WorkIcon from "@mui/icons-material/Work";
import CategoryIcon from "@mui/icons-material/Category";
import ClassIcon from "@mui/icons-material/Class";
import SchoolIcon from "@mui/icons-material/School";
import PhoneIcon from "@mui/icons-material/Phone";
import "./PersonalDetails.css";
import EditModal from "../../../components/Modal/editModal/EditModal";
import { getClasses } from "../../../features/classes/ClassSlice.js";
import { getJobs } from "../../../features/job title/jobTitlesSlice.js";
import { getAQ } from "../../../features/academic qualifications/aqSlice.js";
import { editEmp, fetchByID } from "../../../features/employees/EmpSlice";
import { toast } from "react-toastify";
import {getErrorMessage} from "../../../components/utils/errorMessage.ts"
const PersonalDetails = ({ details }) => {
  const [editingField, setEditingField] = useState(null);

  const { classes } = useSelector((state) => state.classes);
  const { jobTitles } = useSelector((state) => state.jobTitles);
  const { aq } = useSelector((state) => state.qualifications);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getClasses());
    dispatch(getAQ());
    dispatch(getJobs());
    console.log(details.gender);

  }, [dispatch]);

  if (!details) return <p>لا يوجد بيانات لعرضها</p>;

  const certificates = aq.filter((q) => q.type === "certificate");
  const specializations = aq.filter((q) => q.type === "specialization");
  const subspecialties = aq.filter((q) => q.type === "subspecialty");

  const formatDate = (dateString) => {
    if (!dateString) return "غير محدد";
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return "غير محدد";
    return d.toLocaleDateString("ar-EG", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  const sections = [
    {
      title: "المعلومات الشخصية",
      fields: [
        { label: "الاسم الأول", value: details.first_name, type: "text", icon: <User /> },
        { label: "الاسم الأخير", value: details.last_name, type: "text", icon: <User /> },
        { label: "الاسم الكامل", value: details.full_name, type: "text", icon: <User /> },
        { label: "تاريخ الميلاد", value: details.birth_date, type: "date", icon: <Calendar /> },
        { label: "مكان الميلاد", value: details.birthplace, type: "text", icon: <PlaceIcon /> },
        {
          label: "الجنس",
          value: details.gender === "ذكر" ? "male" : details.gender === "أنثى" ? "female" : details.gender,
          type: "select",
          options: [
            { label: "ذكر", value: "male" },
            { label: "أنثى", value: "female" }
          ],
          icon: <FileText />,
        }
        ,
        { label: "الرقم الوطني", value: details.national_number, type: "text", icon: <FileText /> },
        { label: "الجنسية", value: details.nationality, type: "text", icon: <PersonPinIcon /> },
      ],
    },
    {
      title: "المعلومات الوظيفية",
      fields: [
        {
          label: "الاسم الوظيفي",
          value: details.jobTitle?.id || "",
          type: "select",
          options: jobTitles.map((j) => ({ label: j.name, value: j.id })),
          icon: <WorkIcon />,
        },
        {
          label: "الشهادة",
          value: details.Certificate?.id || "",
          type: "select",
          options: certificates.map((c) => ({ label: c.name, value: c.id })),
          icon: <SchoolIcon />,
        },
        {
          label: "التخصص",
          value: details.Specialization?.id || "",
          type: "select",
          options: specializations.map((s) => ({ label: s.name, value: s.id })),
          icon: <CategoryIcon />,
        },
        {
          label: "التخصص الفرعي",
          value: details.Subspecialty?.id || "",
          type: "select",
          options: subspecialties.map((ss) => ({ label: ss.name, value: ss.id })),
          icon: <FileText />,
        },
        {
          label: "نوع العقد",
          value: details.contract_type,
          type: "select",
          options: [
            { label: "دائم", value: "دائم" },
            { label: "مؤقت", value: "مؤقت" },
          ],
          icon: <FileText />,
        },
        { label: "تاريخ التعيين", value: details.participation_date, type: "date", icon: <Calendar /> },
        { label: "الراتب الحالي", value: details.current_gross_salary, type: "number", icon: <DollarSign /> },
      ],
    },
    {
      title: "معلومات أخرى",
      fields: [
        {
          label: "الفئة",
          value: details.class?.id || "",
          type: "select",
          options: classes.map((c) => ({ label: c.name, value: c.id })),
          icon: <ClassIcon />,
        },
        { label: "الفرع", value: details.branch, type: "text", icon: <FileText /> },
        { label: "رقم الهاتف", value: details.phone_number, type: "text", icon: <PhoneIcon /> },
        { label: "العنوان", value: details.address, type: "text", icon: <PlaceIcon /> },
      ],
    },
  ];

  const handleCardClick = (field) => {
    setEditingField(field);
  };

  const handleSave = async (field, newValue, setError) => {
    try {
      const fieldMap = {
        "الاسم الأول": "first_name",
        "الاسم الأخير": "last_name",
        "الاسم الكامل": "full_name",
        "تاريخ الميلاد": "birth_date",
        "مكان الميلاد": "birthplace",
        "الجنس": "gender",
        "الرقم الوطني": "national_number",
        "الجنسية": "nationality",
        "الاسم الوظيفي": "job_title_id",
        "الشهادة": "ce_id",
        "التخصص": "sp_id",
        "التخصص الفرعي": "subs_id",
        "نوع العقد": "contract_type",
        "تاريخ التعيين": "participation_date",
        "الراتب الحالي": "current_gross_salary",
        "الفئة": "class_id",
        "الفرع": "branch",
        "رقم الهاتف": "phone_number",
        "العنوان": "address",
      };

      const key = fieldMap[field];
      if (!key) return;

      let formattedValue = newValue?.toString().trim() || "";

      // تحقق من القيم الفارغة
      if (formattedValue === "") {
        setError(`${field} لا يمكن أن يكون فارغًا`);
        return false;
      }

      // تحقق من رقم الهاتف
      if (key === "phone_number") {
        const regex = /^[0-9]+$/;
        if (!regex.test(formattedValue)) {
          setError(`${field} يجب أن يحتوي على أرقام فقط`);
          return false;
        }
        if (formattedValue.length < 10 || formattedValue.length > 15) {
          setError(`${field} يجب أن يكون بين 10 و 15 رقم`);
          return false;
        }
      }

      // تحقق من الرقم الوطني
      if (key === "national_number") {
        const regex = /^[0-9]+$/;
        if (!regex.test(formattedValue)) {
          setError(`${field} يجب أن يحتوي على أرقام فقط`);
          return false;
        }
      }

      // حول IDs وأرقام الراتب لأرقام
      if (["job_title_id", "ce_id", "sp_id", "subs_id", "class_id"].includes(key)) {
        formattedValue = Number(formattedValue);
      }
      if (key === "current_gross_salary") {
        formattedValue = Number(formattedValue);
      }

      const payload = {
        id: details.id,
        data: { [key]: formattedValue },
      };

      await dispatch(editEmp(payload)).unwrap();
      dispatch(fetchByID(details.id));
      toast.success("تم التعديل بنجاح");
      return true;
    } catch (error) {
      console.error(error);
      toast.error(getErrorMessage(error));
      return false;
    }
  };

  return (
      <div className="personal-emp-details-sections">
        {sections.map((section, sIdx) => (
            <div key={sIdx} className="personal-emp-details-section">
              <h3 className="personal-emp-section-title">{section.title}</h3>
              <div className="personal-emp-section-grid">
                {section.fields.map((field, idx) => (
                    <div
                        key={idx}
                        className="personal-emp-detail-card"
                        onClick={() => handleCardClick(field)}
                    >
                      <div className="personal-emp-icon">{field.icon}</div>
                      <div className="personal-emp-info">
                        <div className="personal-emp-label">{field.label}</div>
                        <div className="personal-emp-value">
                          {field.type === "date"
                              ? formatDate(field.value)
                              : field.type === "select"
                                  ? field.options.find((o) => o.value === field.value)?.label || "غير محدد"
                                  : field.value ?? "غير محدد"}
                        </div>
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
