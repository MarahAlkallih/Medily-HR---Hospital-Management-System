import React, { useEffect, useState } from "react";
import "./AddPenMod.css";
import InputField from "../../../components/FormField/InputField";
import { useSelector, useDispatch } from "react-redux";
import { createPen, resetStatus } from "../../../features/penalties/PenaltiesSlice";
import { toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import { getErrorMessage } from "../../../components/utils/errorMessage";

const AddPenPage = () => {
  const { id } = useParams();
  const numericEmpId = Number(id);

  const { addSuccess, error, loading } = useSelector((s) => s.penalties);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [pen, setPen] = useState({
    title: "",
    add_date: "",
    value: "",
    start_month: "",
    months: "",
    description: "",
  });

  const handleChange = (field, value) => {
    const newValue = ["value", "months"].includes(field) ? Number(value) : value;
    setPen((prev) => ({ ...prev, [field]: newValue }));
  };

  const handleSubmit = async () => {
 
    const emptyFields = Object.entries(pen).filter(([_, val]) => val === "" || val === null);
    if (emptyFields.length > 0) {
      toast.error("⚠️ جميع الحقول يجب أن تكون ممتلئة");
      return;
    }

    const penData = {
      ...pen,
      employee_id: numericEmpId,
    };

    try {
      await dispatch(createPen(penData)).unwrap(); 
      toast.success(" تمت إضافة العقوبة بنجاح");
      setPen({
        title: "",
        add_date: "",
        value: "",
        start_month: "",
        months: "",
        description: "",
      });
      dispatch(resetStatus());
      navigate(-1);
    } catch (error) {
    
      toast.error(getErrorMessage(error) || "❌ فشل إضافة العقوبة، تحقق من الاتصال بالشبكة");
      dispatch(resetStatus());
    }
  };

  // useEffect(() => {
  //   if (error) {
  //     toast.error(getErrorMessage(error));
  //     dispatch(resetStatus());
  //   }
  // }, [error, dispatch]);

  return (
    <div className="pen-page-container">
      <div className="pen-form">
        <h3>إضافة عقوبة</h3>

        <div className="pen-fields">
          <InputField
            label="العنوان"
            type="text"
            value={pen.title}
            onChange={(e) => handleChange("title", e.target.value)}
          />
          <InputField
            label="تاريخ الإضافة"
            type="date"
            value={pen.add_date}
            onChange={(e) => handleChange("add_date", e.target.value)}
          />
          <InputField
            label="الغرامة"
            type="number"
            value={pen.value}
            onChange={(e) => handleChange("value", e.target.value)}
          />
          <InputField
            label="تاريخ البداية"
            type="date"
            value={pen.start_month}
            onChange={(e) => handleChange("start_month", e.target.value)}
          />
          <InputField
            label="عدد الأشهر"
            type="number"
            value={pen.months}
            onChange={(e) => handleChange("months", e.target.value)}
          />
          <InputField
            label="الوصف"
            type="text"
            value={pen.description}
            onChange={(e) => handleChange("description", e.target.value)}
          />
        </div>

        <div className="pen-actions">
          <button onClick={() => navigate(-1)} className="btn-pen">رجوع</button>
          <button onClick={handleSubmit} className="btn-pen" disabled={loading}>
            {loading ? "جارٍ الإضافة..." : "إضافة"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddPenPage;
