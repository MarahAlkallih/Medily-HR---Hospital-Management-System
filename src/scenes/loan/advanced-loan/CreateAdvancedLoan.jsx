// src/pages/loans/CreateAdvancedLoanPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../../components/common/page-header/PageHeader';
import useToast from "../../../components/hooks/useToast.jsx";

const CreateAdvancedLoanPage = () => {
    const navigate = useNavigate();

    const {} = useToast();
    const [formData, setFormData] = useState({
        employee: '',
        amount: '',
        reason: '',
        disbursementDate: '',
        repaymentDate: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('تم إرسال بيانات السلفة:', formData);
    };

    return (
        <div className="app-container">
            <div className="loan-main-content">
                <PageHeader
                    title="إضافة سلفة جديدة"
                    icon="fas fa-file-invoice-dollar"
                    actions={
                        <button
                            className="btn btn-outline"
                            onClick={() => navigate('/loans')}
                        >
                            <i className="fas fa-arrow-left"></i> العودة
                        </button>
                    }
                />

                <div className="content-body">
                    <form onSubmit={handleSubmit} className="loan-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">الموظف</label>
                                <select
                                    className="form-control"
                                    name="employee"
                                    value={formData.employee}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">اختر الموظف</option>
                                    <option value="1">محمد أحمد</option>
                                    <option value="2">سارة خالد</option>
                                    <option value="3">علي حسن</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">المبلغ (ليرة سورية)</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    placeholder="أدخل المبلغ"
                                    name="amount"
                                    value={formData.amount}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">سبب السلفة</label>
                            <textarea
                                className="form-control"
                                rows="3"
                                placeholder="وصف الغرض من السلفة"
                                name="reason"
                                value={formData.reason}
                                onChange={handleChange}
                                required
                            ></textarea>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">تاريخ الصرف المتوقع</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    name="disbursementDate"
                                    value={formData.disbursementDate}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">تاريخ الاسترداد المتوقع</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    name="repaymentDate"
                                    value={formData.repaymentDate}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-footer">
                            <button
                                type="button"
                                className="btn btn-outline"
                                onClick={() => navigate('/loans')}
                            >
                                إلغاء
                            </button>
                            <button type="submit" className="btn btn-primary">
                                <i className="fas fa-save"></i> حفظ السلفة
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateAdvancedLoanPage;
