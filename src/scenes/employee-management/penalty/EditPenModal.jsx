import React, { useEffect, useState } from "react";
import "./AddpenMod.css";
import { updatePen } from "../../../features/penalties/PenaltiesSlice";
import { useDispatch, useSelector } from "react-redux";
import InputField from "../../../components/FormField/InputField";
import { toast } from "react-toastify";
import { getErrorMessage } from "../../../components/utils/errorMessage";

const EditPenModal = ({ isOpen, onClose, penalty }) => {
  const dispatch = useDispatch();
  const { loading } = useSelector((s) => s.penalties);

  const [formData, setFormData] = useState({});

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

  const getChangedFields = () => {
    const changes = {};
    for (let key in formData) {
      if (formData[key] !== (penalty[key] || "")) {
        changes[key] = formData[key];
      }
    }
    return changes;
  };

  const handleSubmit = async () => {
    const changes = getChangedFields();
    if (Object.keys(changes).length === 0) {
      toast.info("⚠️ لم يتم إجراء أي تعديل", { toastId: "no-changes" });
      return;
    }

    try {
      const resultAction = await dispatch(
        updatePen({ id: penalty.id, data: changes })
      );

      if (updatePen.fulfilled.match(resultAction)) {
        toast.success("✅ تم تعديل العقوبة بنجاح", { toastId: "update-success" });
        onClose();
      } 
    } catch (error) {
      toast.error(getErrorMessage(error), { toastId: "update-error" });
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="pen-modal-overlay">
      <div className="card-container">
        <h3>تعديل العقوبة</h3>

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

        <div>
          <button onClick={onClose} className="btnmod">
            إغلاق
          </button>
          <button
            onClick={handleSubmit}
            className="btnmod"
            disabled={loading}
          >
            {loading ? "جارٍ الحفظ..." : "حفظ التغييرات"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditPenModal;
