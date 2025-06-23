import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { createPortal } from 'react-dom';
import './AdminDetailsPopup.css';

const AdminDetailsPopup = ({ onClose }) => {
    const { name, username, role } = useSelector((state) => state.auth);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return createPortal(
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
        </div>,
        document.body
    );
};

export default AdminDetailsPopup;
