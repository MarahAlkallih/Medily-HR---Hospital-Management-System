import React from 'react';
import './AdminDetailsPopup.css';
import { useSelector } from 'react-redux';

const AdminDetailsPopup = ({ onClose }) => {
    const { name, username, role } = useSelector((state) => state.auth);

    return (
        <div className="admin-modal-overlay">
            <div className="admin-modal-content">
                <div className="popup-header">
                    <h4>تفاصيل المشرف</h4>
                    <button className="close-btn" onClick={onClose}>×</button>
                </div>
                <div className="popup-content">
                    <p><strong>الاسم:</strong> {name || "غير معروف"}</p>
                    <p><strong>اسم المستخدم:</strong> {username || "غير معروف"}</p>
                    <p><strong>الدور:</strong> {role || "غير معروف"}</p>
                </div>
            </div>
        </div>
    );
};

export default AdminDetailsPopup;
