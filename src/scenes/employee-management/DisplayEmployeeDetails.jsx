  import React, { useEffect, useState } from "react";
  import { useParams } from "react-router-dom";
  import { useSelector, useDispatch } from "react-redux";
  import { fetchByID, editEmp } from "../../features/employees/EmpSlice";
  import './EmployeeDetails.css';

  import EditIcon from "@mui/icons-material/Edit";
  import EditModal from "../../components/Modal/EditModal";
  import PersonalDetails from "./EmployeeInfo/PersonalDetails";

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
      dispatch(updateEmployee(updated)).then(() => {
        setEditField(null);
      });
    };

    const renderContent = () => {
      switch (activeTab) {
        case 'personal':
          return (
            <div className="content">
              <PersonalDetails details={selectedEmployee} />
            </div>
          );
        case 'deductions':
          return (
            <div className="content">
              <p>محتوى الحسميات الخاصة</p>
            </div>
          );
        case 'benefits':
          return (
            <div className="content">
              <p>محتوى المستحقات الخاصة</p>
            </div>
          );
        default:
          return null;
      }
    };

    // ✅ عرض رسالة تحميل
    if (loading || !selectedEmployee) {
      return <div className="loading">جاري تحميل بيانات الموظف...</div>;
    }

    // ✅ عرض رسالة في حال حدوث خطأ
    if (error) {
      return <div className="error">حدث خطأ أثناء تحميل البيانات. الرجاء المحاولة لاحقًا.</div>;
    }

    return (
      <div className="employee-details">
        <div className="tabs">
          <button
            className={activeTab === 'personal' ? 'active' : ''}
            onClick={() => setActiveTab('personal')}
          >
            معلومات شخصية
          </button>
          <button
            className={activeTab === 'deductions' ? 'active' : ''}
            onClick={() => setActiveTab('deductions')}
          >
            الحسميات الخاصة
          </button>
          <button
            className={activeTab === 'benefits' ? 'active' : ''}
            onClick={() => setActiveTab('benefits')}
          >
            المستحقات الخاصة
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
