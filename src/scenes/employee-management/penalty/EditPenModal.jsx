// EditPenPage.jsx
import React, { useEffect, useState } from "react";
import "./EditPenPage.css";
import { updatePen } from "../../../features/penalties/PenaltiesSlice";
import { useDispatch, useSelector } from "react-redux";
import InputField from "../../../components/FormField/InputField";
import { toast } from "react-toastify";
import { getErrorMessage } from "../../../components/utils/errorMessage";
import { useParams, useNavigate } from "react-router-dom";

const EditPenPage = () => {
  const { penId } = useParams(); 
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { penalties, loading } = useSelector((s) => s.penalties);

  const penalty = penalties.find((p) => p.id === Number(penId));

  const [formData, setFormData] = useState({
    title: "",
    add_date: "",
    value: "",
    start_month: "",
    months: "",
    description: "",
  });

  useEffect(() => {
    if (penalty) {
      setFormData({
        title: penalty.title || "",
        add_date: formatDate(penalty.add_date),
        value: penalty.value || "",
        start_month: formatDate(penalty.start_month),
        months: penalty.months || "",
        description: penalty.description || "",
      });
    }
  }, [penalty]);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toISOString().split("T")[0];
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: ["value", "months"].includes(field) ? Number(value) : value,
    }));
  };

  const handleSubmit = async () => {
    try {
      const resultAction = await dispatch(
        updatePen({ id: penalty.id, data: formData })
      );

      if (updatePen.fulfilled.match(resultAction)) {
        toast.success("تم تعديل العقوبة بنجاح");
        navigate(-1); 
      }
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="edit-pen-page">
      <h2>تعديل العقوبة</h2>

      <div className="edit-form-grid">
        <InputField
          label="العنوان"
          type="text"
          value={formData.title}
          onChange={(e) => handleChange("title", e.target.value)}
        />
        <InputField
          label="تاريخ الإضافة"
          type="date"
          value={formData.add_date}
          onChange={(e) => handleChange("add_date", e.target.value)}
        />
        <InputField
          label="الغرامة"
          type="number"
          value={formData.value}
          onChange={(e) => handleChange("value", e.target.value)}
        />
        <InputField
          label="تاريخ البداية"
          type="date"
          value={formData.start_month}
          onChange={(e) => handleChange("start_month", e.target.value)}
        />
        <InputField
          label="عدد الأشهر"
          type="number"
          value={formData.months}
          onChange={(e) => handleChange("months", e.target.value)}
        />
        <InputField
          label="الوصف"
          type="text"
          value={formData.description}
          onChange={(e) => handleChange("description", e.target.value)}
        />
      </div>

      <div className="edit-pen-actions">
        <button onClick={() => navigate(-1)} className="edit-pen-btnmod">
          إلغاء
        </button>
        <button onClick={handleSubmit} className="edit-pen-btnmod" disabled={loading}>
          {loading ? "جارٍ الحفظ..." : "حفظ التغييرات"}
        </button>
      </div>
    </div>
  );
};

export default EditPenPage;
