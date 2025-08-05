// src/pages/loans/CreateAdvancedLoanPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { createAdvancedLoan, resetOperationStatus } from '../../../features/loan/crud/LoanSlice.js';
import useToast from "../../../components/hooks/useToast.jsx";
import EmployeeSelect from "../../../components/employee/EmployeeSelectModal.jsx";
import './CreateAdvancedLoanPage.css';
import {getErrorMessage} from "../../../components/utils/errorMessage.js";

const CreateAdvancedLoanPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { notifySuccess, notifyError, notifyInfo } = useToast();
    const operationStatus = useSelector(state => state.loan.operationStatus);
    const operationError = useSelector(state => state.loan.operationError);

    const [loading, setLoading] = useState(false);
    const [formErrors, setFormErrors] = useState({});
    const [formData, setFormData] = useState({
        employee_id: '',
        employee_name: ''
    });

    useEffect(() => {
        if (operationStatus === 'succeeded') {
            notifySuccess('تم إنشاء السلفة بنجاح', 'success');
            dispatch(resetOperationStatus());
            navigate('/loans');
        } else if (operationStatus === 'failed') {
            notifyError(operationError || 'حدث خطأ أثناء إنشاء السلفة', 'error');
            dispatch(resetOperationStatus());
            setLoading(false);
        }
    }, [operationStatus, operationError, dispatch, navigate]);

    const handleEmployeeSelect = (employee) => {
        setFormData(prev => ({
            ...prev,
            employee_id: employee.id,
            employee_name: employee.full_name
        }));
    };

    const validateForm = () => {
        const errors = {};

        if (!formData.employee_id) {
            errors.employee_id = 'يجب اختيار موظف';
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            notifyInfo('يرجى اختيار موظف');
            return;
        }
        try {
            setLoading(true);

            const loanData = {
                employee_id: formData.employee_id
            };

            dispatch(createAdvancedLoan(loanData));

        }
        catch (error) {
            notifyError(getErrorMessage(error))
        }
        finally {

        setLoading(false)

        }


    };

    return (
        <div className="advanced-loan-container">

            <div className="advanced-loan-form-container">
                <form onSubmit={handleSubmit} className="advanced-loan-form">
                    <div className="advanced-loan-section">
                        <h3 className="advanced-loan-section-title">تفاصيل الموظف</h3>
                        <div className="advanced-loan-group">
                            <label className="advanced-loan-label">الموظف</label>
                            <EmployeeSelect
                                onSelect={handleEmployeeSelect}
                                disabled={loading}
                                error={formErrors.employee_id}
                            />
                            {formErrors.employee_id && (
                                <div className="advanced-loan-error">{formErrors.employee_id}</div>
                            )}
                            {formData.employee_name && (
                                <div className="advanced-loan-selected-employee">
                                    <span>تم اختيار: </span>
                                    <strong>{formData.employee_name}</strong>
                                </div>
                            )}
                        </div>
                    </div>

                    {/*<div className="advanced-loan-section advanced-loan-info-box">*/}
                    {/*    <h3 className="advanced-loan-section-title">معلومات السلفة المتقدمة</h3>*/}
                    {/*    <div className="advanced-loan-info-content">*/}
                    {/*        <p>*/}
                    {/*            <i className="fas fa-info-circle"></i> سيتم إنشاء سلفة متقدمة للموظف المحدد*/}
                    {/*            وفقاً للسياسات المالية للمؤسسة.*/}
                    {/*        </p>*/}
                    {/*        <ul className="advanced-loan-info-list">*/}
                    {/*            <li>المبلغ: سيتم تحديده تلقائياً بناءً على راتب الموظف وسياسات المؤسسة</li>*/}
                    {/*            <li>تاريخ الصرف: سيكون في أقرب فرصة مالية متاحة</li>*/}
                    {/*            <li>تاريخ السداد: سيتم تحديده وفقاً لسياسات المؤسسة</li>*/}
                    {/*        </ul>*/}
                    {/*    </div>*/}
                    {/*</div>*/}

                    <div className="advanced-loan-actions">
                        <button
                            type="button"
                            className="advanced-loan-btn advanced-loan-btn-secondary"
                            onClick={() => navigate('/loans')}
                            disabled={loading}
                        >
                            إلغاء
                        </button>
                        <button
                            type="submit"
                            className="advanced-loan-btn advanced-loan-btn-primary"
                            disabled={loading}
                        >
                            {loading ? (
                                <>
                                    <span className="advanced-loan-spinner"></span>
                                    جاري إنشاء السلفة...
                                </>
                            ) : (
                                <>
                                    <i className="fas fa-file-invoice-dollar"></i> إنشاء السلفة
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateAdvancedLoanPage;
