import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchByID, editEmp } from "../../features/employees/EmpSlice";
import './EmployeeDetails.css';
import EditModal from "../../components/Modal/editModal/EditModal.jsx";
import PersonalDetails from "./EmployeeInfo/PersonalDetails";
import SalaryModsDetails from "./EmployeeInfo/SalaryModsDetails";
import EmpPenList from "./penalty/empPenalties.jsx";
const DisplayDetails = () => {
  const [activeTab, setActiveTab] = useState('personal');
  const [editField, setEditField] = useState(null);
  const dispatch = useDispatch();
  const { id } = useParams();

  const { selectedEmployee, loading, error } = useSelector((state) => state.employees);

  useEffect(() => {
    dispatch(fetchByID(id));
  }, [dispatch, id]);

  const handleSave = (field, newValue) => {
    const updated = { ...selectedEmployee, [field]: newValue };
    dispatch(editEmp(updated)).then(() => {
      setEditField(null);
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'personal':
        return (
            <div className="employee-details-content">
              <PersonalDetails details={selectedEmployee} />
            </div>
        );
      case 'deductions':
        return (
            <div className="employee-details-content">
              <SalaryModsDetails />
            </div>
        );
      case 'penalties':
        return (
            <div className="employee-details-content">
             <EmpPenList/>
            </div>
        );
      default:
        return null;
    }
  };

  if (loading || !selectedEmployee) {
    return <div className="employee-details-loading">جاري تحميل بيانات الموظف...</div>;
  }

  if (error) {
    return <div className="employee-details-error">حدث خطأ أثناء تحميل البيانات. الرجاء المحاولة لاحقًا.</div>;
  }

  return (
      <div className="employee-details-wrapper">
        <div className="employee-details-tabs">
          <button
              className={activeTab === 'personal' ? 'employee-details-tab-button active' : 'employee-details-tab-button'}
              onClick={() => setActiveTab('personal')}
          >
            معلومات شخصية
          </button>
          <button
              className={activeTab === 'deductions' ? 'employee-details-tab-button active' : 'employee-details-tab-button'}
              onClick={() => setActiveTab('deductions')}
          >
            الحسميات والمستحقات
          </button>
          <button
              className={activeTab === 'penalties' ? 'employee-details-tab-button active' : 'employee-details-tab-button'}
              onClick={() => setActiveTab('penalties')}
          >
            العقوبات الخاصة
          </button>
        </div>

        {renderContent()}

        {editField && (
            <EditModal
                field={editField}
                value={selectedEmployee?.[editField]}
                onClose={() => setEditField(null)}
                onSave={handleSave}
            />
        )}
      </div>
  );
};

export default DisplayDetails;
