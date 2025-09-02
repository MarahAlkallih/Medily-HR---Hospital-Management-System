import React, { useEffect, useState } from "react";
import "./AddpenMod.css";
import InputField from "../../../components/FormField/InputField";
import { useSelector, useDispatch } from "react-redux";
import { createPen, resetStatus } from "../../../features/penalties/PenaltiesSlice";
import { toast } from "react-toastify";

const Addpen = ({ onClose, isOpen, empId }) => {
  const { addSuccess, error, loading } = useSelector((s) => s.penalties);
  const dispatch = useDispatch();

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

  const handleSubmit = () => {

    const emptyFields = Object.entries(pen).filter(([key, val]) => val === "" || val === null);
    if (emptyFields.length > 0) {
      toast.error("⚠️ جميع الحقول يجب أن تكون ممتلئة");
      return;
    }

    const numericEmpId = Number(String(empId.id).trim());
    const penData = {
      ...pen,
      employee_id: numericEmpId,
    };

    dispatch(createPen(penData));
  };

  // بعد نجاح الإضافة
  useEffect(() => {
    if (addSuccess) {
      toast.success("✅ تمت إضافة العقوبة بنجاح");
      // إعادة تعيين القيم
      setPen({
        title: "",
        add_date: "",
        value: "",
        start_month: "",
        months: "",
        description: "",
      });
      dispatch(resetStatus());
      onClose(); // إغلاق المودال تلقائيًا
    }
  }, [addSuccess, dispatch, onClose]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(resetStatus());
    }
  }, [error, dispatch]);

  return (
    <div className={isOpen ? "pen-modal-overlay" : "pen-modal-overlay-closed"}>
      <div className="card-container">
        <h3>إضافة عقوبة</h3>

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

        <button onClick={onClose} className="btnmod">إغلاق</button>
        <button onClick={handleSubmit} className="btnmod" disabled={loading}>
          {loading ? "جارٍ الإضافة..." : "إضافة"}
        </button>
      </div>
    </div>
  );
};

export default Addpen;
