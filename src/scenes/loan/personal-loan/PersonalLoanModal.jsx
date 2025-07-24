import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../../../components/common/page-header/PageHeader';
import { createPersonalLoan } from '../../../features/loan/crud/LoanSlice';
import useToast from '../../../components/hooks/useToast';
import './personalLoan.css';
import EmployeeSelectModal from "../../../components/employee/EmployeeSelectModal.jsx";

const CreatePersonalLoanPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { notifySuccess, notifyError, notifyInfo } = useToast();

    const operationStatus = useSelector(state => state.loan.operationStatus);
    const operationError = useSelector(state => state.loan.operationError);

    const [formData, setFormData] = useState({
        employee_id: '',
        value: '',
        payment_months: ''
    });
    const [showEmployeeModal, setShowEmployeeModal] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [loading, setLoading] = useState(false);
    const [formErrors, setFormErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        if (formErrors[name]) {
            setFormErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateForm = () => {
        const errors = {};

        if (!formData.employee_id) errors.employee_id = 'يجب اختيار الموظف';
        if (!formData.value || formData.value <= 0) errors.value = 'يجب إدخال مبلغ صحيح';
        if (!formData.payment_months || formData.payment_months <= 0)
            errors.payment_months = 'يجب إدخال عدد أشهر صحيح';

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            notifyError('الرجاء تصحيح الأخطاء في النموذج');
            return;
        }

        setLoading(true);
        notifyInfo('جاري إضافة القرض...');

        const loanData = {
            employee_id: Number(formData.employee_id),
            value: Number(formData.value),
            payment_months: Number(formData.payment_months)
        };

        dispatch(createPersonalLoan(loanData));
    };

    useEffect(() => {
        if (operationStatus === 'succeeded') {
            notifySuccess('تم إضافة القرض الشخصي بنجاح');
            setTimeout(() => navigate('/loans'), 2000);
        } else if (operationStatus === 'failed') {
            notifyError(operationError || 'حدث خطأ أثناء إضافة القرض');
            setLoading(false);
        }
    }, [operationStatus, operationError, navigate, notifySuccess, notifyError]);

    const calculateMonthlyInstallment = () => {
        if (formData.value && formData.payment_months) {
            return (formData.value / formData.payment_months).toFixed(2);
        }
        return '-';
    };

    const handleEmployeeSelect = (employee) => {
        setSelectedEmployee(employee);
        setFormData(prev => ({ ...prev, employee_id: employee.id }));
        setShowEmployeeModal(false);
    };

    return (
        <div className="app-container">
            <div className="loan-main-content">
                <PageHeader
                    title="إضافة قرض شخصي جديد"
                    icon="fas fa-file-contract"
                    actions={
                        <button
                            className="btn btn-outline"
                            onClick={() => navigate('/loans')}
                            disabled={loading}
                        >
                            <i className="fas fa-arrow-left"></i> العودة
                        </button>
                    }
                />

                <div className="content-body">
                    <div className="personal-loan-container">
                        <div className="personal-loan-form-card">
                            <div className="personal-loan-card-header">
                                <h2><i className="fas fa-info-circle"></i> معلومات القرض الشخصي</h2>
                                <p>املأ الحقول التالية لإضافة قرض شخصي جديد للموظف</p>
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
                                        <div className="employee-select-container">
                                            <div
                                                className={`employee-select-display ${selectedEmployee ? 'has-employee' : ''}`}
                                                onClick={() => setShowEmployeeModal(true)}
                                            >
                                                {selectedEmployee ? (
                                                    <>
                                                        <div className="employee-info">
                                                            <span className="employee-name">{selectedEmployee.name}</span>
                                                            <span className="employee-position">{selectedEmployee.position}</span>
                                                        </div>
                                                        <i className="fas fa-user-tie"></i>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span className="placeholder">انقر لاختيار موظف</span>
                                                        <i className="fas fa-chevron-down"></i>
                                                    </>
                                                )}
                                            </div>
                                            {selectedEmployee && (
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-link change-employee"
                                                    onClick={() => {
                                                        setSelectedEmployee(null);
                                                        setFormData(prev => ({ ...prev, employee_id: '' }));
                                                    }}
                                                >
                                                    <i className="fas fa-times"></i> تغيير
                                                </button>
                                            )}
                                        </div>
                                    </div>

                                    <div className="personal-loan-form-group">
                                        <label className="personal-loan-form-label">
                                            قيمة القرض (ليرة سورية)
                                            {formErrors.value && (
                                                <span className="personal-loan-error-message"> - {formErrors.value}</span>
                                            )}
                                        </label>
                                        <input
                                            type="number"
                                            className={`personal-loan-form-control ${formErrors.value ? 'is-invalid' : ''}`}
                                            placeholder="أدخل المبلغ"
                                            name="value"
                                            value={formData.value}
                                            onChange={handleChange}
                                            disabled={loading}
                                            min="0"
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
                                            className={`personal-loan-form-control ${formErrors.payment_months ? 'is-invalid' : ''}`}
                                            placeholder="عدد الأشهر"
                                            name="payment_months"
                                            value={formData.payment_months}
                                            onChange={handleChange}
                                            disabled={loading}
                                            min="1"
                                        />
                                        <div className="personal-loan-form-hint">
                                            عادةً بين 6 إلى 36 شهرًا
                                        </div>
                                    </div>

                                    <div className="personal-loan-form-group">
                                        <label className="personal-loan-form-label">
                                            القسط الشهري التقديري
                                        </label>
                                        <div className="monthly-installment-display">
                                            {calculateMonthlyInstallment()} ل.س
                                        </div>
                                        <div className="personal-loan-form-hint">
                                            (قيمة القرض ÷ عدد الأشهر)
                                        </div>
                                    </div>
                                </div>

                                <div className="personal-loan-summary">
                                    <h3><i className="fas fa-calculator"></i> ملخص القرض</h3>
                                    <div className="personal-loan-summary-grid">
                                        <div className="personal-loan-summary-item">
                                            <span className="personal-loan-summary-label">قيمة القرض:</span>
                                            <span className="personal-loan-summary-value">
                                                {formData.value ?
                                                    Number(formData.value).toLocaleString() + ' ل.س' :
                                                    '-'
                                                }
                                            </span>
                                        </div>
                                        <div className="personal-loan-summary-item">
                                            <span className="personal-loan-summary-label">مدة السداد:</span>
                                            <span className="personal-loan-summary-value">
                                                {formData.payment_months ?
                                                    formData.payment_months + ' شهر' :
                                                    '-'
                                                }
                                            </span>
                                        </div>
                                        <div className="personal-loan-summary-item">
                                            <span className="personal-loan-summary-label">القسط الشهري:</span>
                                            <span className="personal-loan-summary-value">
                                                {calculateMonthlyInstallment()} ل.س
                                            </span>
                                        </div>
                                        <div className="personal-loan-summary-item">
                                            <span className="personal-loan-summary-label">إجمالي المدفوع:</span>
                                            <span className="personal-loan-summary-value">
                                                {formData.value ?
                                                    Number(formData.value).toLocaleString() + ' ل.س' :
                                                    '-'
                                                }
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="personal-loan-form-footer">
                                    <button
                                        type="button"
                                        className="btn btn-outline"
                                        onClick={() => navigate('/loans')}
                                        disabled={loading}
                                    >
                                        إلغاء
                                    </button>
                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={loading}
                                    >
                                        {loading ? (
                                            <>
                                                <i className="fas fa-spinner fa-spin"></i> جاري الإضافة...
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

                        {/*<div className="personal-loan-guidelines">*/}
                        {/*    <h3><i className="fas fa-lightbulb"></i> إرشادات إضافة القروض</h3>*/}
                        {/*    <ul>*/}
                        {/*        <li>تأكد من اختيار الموظف الصحيح من القائمة</li>*/}
                        {/*        <li>يجب أن يكون المبلغ متناسباً مع راتب الموظف</li>*/}
                        {/*        <li>تأكد من صحة جميع البيانات قبل الحفظ</li>*/}
                        {/*        <li>يتم احتساب القسط الشهري تلقائياً بناءً على القيمة وعدد الأشهر</li>*/}
                        {/*        <li>جميع القروض الشخصية بدون فوائد في نظامنا</li>*/}
                        {/*    </ul>*/}
                        {/*</div>*/}
                    </div>
                </div>
            </div>

            {showEmployeeModal && (
                <EmployeeSelectModal
                    onClose={() => setShowEmployeeModal(false)}
                    onSelect={handleEmployeeSelect}
                />
            )}
        </div>
    );
};

export default CreatePersonalLoanPage;
