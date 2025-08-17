import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { createAdvancedLoan } from '../../../features/loan/crud/LoanSlice.js';
import useToast from "../../../components/hooks/useToast.jsx";
import EmployeeSelect from "../../../components/employee/EmployeeSelectModal.jsx";
import './CreateAdvancedLoanPage.css';
import { getErrorMessage } from "../../../components/utils/errorMessage.js";

const CreateAdvancedLoanPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { notifySuccess, notifyError, notifyInfo } = useToast();

  const [loading, setLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({});
  const [formData, setFormData] = useState({
    employee_id: '',
    employee_name: ''
  });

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      notifyInfo('يرجى اختيار موظف');
      return;
    }

    setLoading(true);

    try {
      await dispatch(createAdvancedLoan({ employee_id: formData.employee_id })).unwrap();
      notifySuccess('تم إنشاء السلفة بنجاح');
    } catch (error) {

      notifyError(getErrorMessage(error) || 'حدث خطأ أثناء إنشاء السلفة');
      console.error("تفاصيل الخطأ:", error);
    } finally {
      setLoading(false);
      setFormData({
        employee_id: '',
        employee_name: ''
      })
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
