// pages/loans/personal/CreatePersonalLoanPage.js
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { createPersonalLoan, selectOperationStatus, selectOperationError } from '../../../features/loan/crud/LoanSlice.js';
import useToast from '../../../components/hooks/useToast';
import EmployeeSelect from '../../../components/employee/EmployeeSelectModal.jsx';
import './personalLoan.css';
import {getErrorMessage} from "../../../components/utils/errorMessage.js";

const CreatePersonalLoanPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { notifySuccess, notifyError, notifyInfo } = useToast();

    const operationStatus = useSelector(selectOperationStatus);
    const operationError = useSelector(selectOperationError);

    const [formData, setFormData] = useState({
        employee_id: '',
        value: '',
        payment_months: ''
    });

    const [formErrors, setFormErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (formErrors[name]) {
            setFormErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleEmployeeSelect = (employee) => {
        setFormData(prev => ({
            ...prev,
            employee_id: employee?.value  || ''
        }));
        if (formErrors.employee_id) {
            setFormErrors(prev => ({ ...prev, employee_id: '' }));
        }
    };

    const validateForm = () => {
        const errors = {};
        if (!formData.employee_id) errors.employee_id = 'يجب اختيار الموظف';
        if (!formData.value || Number(formData.value) <= 0) errors.value = 'يجب إدخال مبلغ صحيح';
        if (!formData.payment_months || Number(formData.payment_months) <= 0)
            errors.payment_months = 'يجب إدخال عدد أشهر صحيح';

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            notifyError('الرجاء تصحيح الأخطاء');
            return;
        }

        const loanData = {
            employee_id: Number(formData.employee_id),
            value: Number(formData.value),
            payment_months: Number(formData.payment_months),
        };
        try {

            setLoading(true);
            notifyInfo('جاري الإرسال...');

            dispatch(createPersonalLoan(loanData));
            notifySuccess('تمت إضافة القرض بنجاح');
        }
        catch (error) {
            notifyError(getErrorMessage(error))
        }
        finally {
            setLoading(false)
            setFormData({
                employee_id: '',
                value: '',
                payment_months: ''
            })
        }

    };


    const calculateInstallment = () => {
        const { value, payment_months } = formData;
        if (value && payment_months) {
            return (Number(value) / Number(payment_months)).toFixed(2);
        }
        return '-';
    };

    return (
        <div className="app-container">
            <div className="loan-main-content">
                <div className="personal-loan-form-card">
                    <div className="personal-loan-card-header">
                        <h2><i className="fas fa-info-circle"></i> قرض شخصي جديد</h2>
                    </div>

                    <form onSubmit={handleSubmit} className="personal-loan-form">
                        <div className="personal-loan-form-row">
                            <div className="personal-loan-form-group">
                                <label className="personal-loan-form-label">
                                    الموظف
                                    {formErrors.employee_id && (
                                        <span className="personal-loan-error-message"> - {formErrors.employee_id}</span>
                                    )}
                                </label>
                                <EmployeeSelect
                                    onSelect={handleEmployeeSelect}
                                    disabled={loading}
                                    error={formErrors.employee_id}
                                />
                            </div>

                            <div className="personal-loan-form-group">
                                <label className="personal-loan-form-label">
                                    قيمة القرض
                                    {formErrors.value && (
                                        <span className="personal-loan-error-message"> - {formErrors.value}</span>
                                    )}
                                </label>
                                <input
                                    type="number"
                                    name="value"
                                    min="0"
                                    value={formData.value}
                                    onChange={handleChange}
                                    disabled={loading}
                                    className={`personal-loan-form-control ${formErrors.value ? 'is-invalid' : ''}`}
                                    placeholder="أدخل المبلغ"
                                />
                            </div>
                        </div>

                        <div className="personal-loan-form-row">
                            <div className="personal-loan-form-group">
                                <label className="personal-loan-form-label">
                                    عدد أشهر السداد
                                    {formErrors.payment_months && (
                                        <span className="personal-loan-error-message"> - {formErrors.payment_months}</span>
                                    )}
                                </label>
                                <input
                                    type="number"
                                    name="payment_months"
                                    min="1"
                                    value={formData.payment_months}
                                    onChange={handleChange}
                                    disabled={loading}
                                    className={`personal-loan-form-control ${formErrors.payment_months ? 'is-invalid' : ''}`}
                                    placeholder="عدد الأشهر"
                                />
                            </div>

                            <div className="personal-loan-form-group">
                                <label className="personal-loan-form-label">القسط الشهري</label>
                                <div className="monthly-installment-display">
                                    {calculateInstallment()} ل.س
                                </div>
                            </div>
                        </div>

                        <div className="personal-loan-form-footer">
                            <button
                                type="submit"
                                className="btn btn-primary btn-sm"
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <i className="fas fa-spinner fa-spin"></i> جاري الحفظ...
                                    </>
                                ) : (
                                    <>
                                        <i className="fas fa-save"></i> حفظ القرض
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreatePersonalLoanPage;
