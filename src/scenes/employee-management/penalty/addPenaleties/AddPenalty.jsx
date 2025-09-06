import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createPen, resetStatus } from "../../../../features/penalties/PenaltiesSlice.js";
import "./AddPenalty.css";
import useToast from "../../../../components/hooks/useToast.jsx";
import {getErrorMessage} from "../../../../components/utils/errorMessage.js";

const AddPenalty = ({ empId, onClose }) => {
    const dispatch = useDispatch();
    const { loading, addSuccess, error } = useSelector((s) => s.penalties);
    const {notifyError,notifySuccess} = useToast();

    const [formData, setFormData] = useState({
        employee_id: Number(empId),
        title: "",
        add_date: "",
        value: "",
        start_month: "",
        months: "",
        description: "",
    });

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
            dispatch(createPen(payload));
        }
        catch (error) {
            notifyError(getErrorMessage(error));
        }
        finally {
            dispatch(resetStatus());
            onClose();
        }

    };


    return (
        <div className="emp-pen-add-overlay">
            <div className="emp-pen-add-modal">
                <h2 className="emp-pen-add-title">إضافة عقوبة جديدة</h2>

                {error && <div className="emp-pen-add-error-alert">{error}</div>}

                <form className="emp-pen-add-form" onSubmit={handleSubmit}>
                    <div className="emp-pen-add-grid">
                        <div className="emp-pen-add-form-group">
                            <label>العنوان</label>
                            <input
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="أدخل عنوان العقوبة"
                                required
                            />
                        </div>

                        <div className="emp-pen-add-form-group">
                            <label>تاريخ الإضافة</label>
                            <input
                                type="date"
                                name="add_date"
                                value={formData.add_date}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="emp-pen-add-form-group">
                            <label>القيمة</label>
                            <input
                                type="number"
                                name="value"
                                value={formData.value}
                                onChange={handleChange}
                                placeholder="أدخل القيمة"
                                required
                            />
                        </div>

                        <div className="emp-pen-add-form-group">
                            <label>تاريخ البداية</label>
                            <input
                                type="date"
                                name="start_month"
                                value={formData.start_month}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="emp-pen-add-form-group">
                            <label>عدد الأشهر</label>
                            <input
                                type="number"
                                name="months"
                                value={formData.months}
                                onChange={handleChange}
                                placeholder="عدد الأشهر"
                                required
                            />
                        </div>
                    </div>

                    <div className="emp-pen-add-form-group emp-pen-add-full-width">
                        <label>الوصف</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="أدخل وصفاً للعقوبة"
                        />
                    </div>

                    <div className="emp-pen-add-buttons">
                        <button type="submit" disabled={loading} className="emp-pen-add-btn-submit">
                            {loading ? "جاري الإضافة..." : "إضافة"}
                        </button>
                        <button type="button" className="emp-pen-add-btn-cancel" onClick={onClose}>
                            إلغاء
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddPenalty;
