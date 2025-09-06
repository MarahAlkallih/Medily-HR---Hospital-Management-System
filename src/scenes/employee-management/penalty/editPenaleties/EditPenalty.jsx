import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    fetchPenById,
    updatePen,
    resetStatus,
} from "../../../../features/penalties/PenaltiesSlice.js";
import "./EditPenalty.css";
import useToast from "../../../../components/hooks/useToast.jsx";
import {getErrorMessage} from "../../../../components/utils/errorMessage.js";

const EditPenalty = ({ penId, empId, onClose }) => {
    const dispatch = useDispatch();
    const { penalty, loading, updateSuccess, error } = useSelector(
        (s) => s.penalties
    );
    const {notifyError, notifySuccess} = useToast();

    const [formData, setFormData] = useState({
        employee_id: Number(empId),
        title: "",
        add_date: "",
        value: "",
        start_month: "",
        months: "",
        description: "",
    });


    const formatDate = (dateStr) => {
        if (!dateStr) return "";
        const d = new Date(dateStr);
        if (isNaN(d)) return "";
        return d.toISOString().split("T")[0];
    };

    useEffect(() => {
        dispatch(fetchPenById(Number(penId)));
    }, [dispatch, penId]);

    useEffect(() => {
        if (penalty) {
            setFormData({
                employee_id: penalty.employee_id,
                title: penalty.title || "",
                add_date: formatDate(penalty.add_date),
                value: penalty.value || "",
                start_month: formatDate(penalty.start_month),
                months: penalty.months || "",
                description: penalty.description || "",
            });
        }
    }, [penalty]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const payload = {
            ...formData,
            value: Number(formData.value),
            months: Number(formData.months),
        };
        try {
            dispatch(updatePen({ id: Number(penId), data: payload }));
            notifySuccess("تم التعديل بنجاح");
        }
        catch (error){
            notifyError(getErrorMessage(error))
        }
        finally {
            dispatch(resetStatus());
            onClose?.();
        }

        dispatch(updatePen({ id: Number(penId), data: payload }));
    };

    return (
        <div className="emp-pen-edit-modal-overlay">
            <div className="emp-pen-edit-modal">
                <h2 className="emp-pen-edit-title">تعديل العقوبة</h2>

                {error && <div className="emp-pen-edit-error">{error}</div>}

                <form className="emp-pen-edit-form" onSubmit={handleSubmit}>
                    <div className="emp-pen-edit-grid">
                        <div className="emp-pen-edit-group">
                            <label>العنوان</label>
                            <input
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="أدخل عنوان العقوبة"
                                required
                            />
                        </div>

                        <div className="emp-pen-edit-group">
                            <label>تاريخ الإضافة</label>
                            <input
                                type="date"
                                name="add_date"
                                value={formData.add_date}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="emp-pen-edit-group">
                            <label>القيمة</label>
                            <input
                                type="number"
                                name="value"
                                value={formData.value}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="emp-pen-edit-group">
                            <label>تاريخ البداية</label>
                            <input
                                type="date"
                                name="start_month"
                                value={formData.start_month}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="emp-pen-edit-group">
                            <label>عدد الأشهر</label>
                            <input
                                type="number"
                                name="months"
                                value={formData.months}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="emp-pen-edit-group emp-pen-edit-full">
                        <label>الوصف</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="أدخل وصفاً للعقوبة"
                        />
                    </div>

                    <div className="emp-pen-edit-buttons">
                        <button
                            type="submit"
                            className="emp-pen-edit-btn-submit"
                            disabled={loading}
                        >
                            {loading ? "جاري التحديث..." : "تحديث"}
                        </button>
                        <button
                            type="button"
                            className="emp-pen-edit-btn-cancel"
                            onClick={onClose}
                        >
                            إلغاء
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditPenalty;
