import React from "react";
import { useParams } from 'react-router-dom';
import { useState } from "react";
import './EmployeeDetails.css';
const DisplayDetails=()=>{
    const [activeTab, setActiveTab] = useState('personal');
    const { id } = useParams();
    const renderContent = () => {
    switch (activeTab) {
      case 'personal':
        return (
          <div className="content">
            
              <p><strong>معلومات شخصية</strong></p>
             
           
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
    </div>
  );
}
export default DisplayDetails;