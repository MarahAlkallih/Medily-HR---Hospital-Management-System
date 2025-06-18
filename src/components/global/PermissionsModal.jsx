import React from 'react';
import './PermissionsModal.css';

export default function PermissionsModal({ open, onClose, permissions, selected, onChange, onSubmit, roleName }) {
    if (!open) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-container">
                <h2 className="modal-title">تحديد التصاريح لدور: {roleName}</h2>
                <div className="permissions-list">
                    {permissions.map((perm) => (
                        <label key={perm.id} className="permission-item">
                            <input
                                type="checkbox"
                                checked={selected.includes(perm.id)}
                                onChange={(e) => onChange(perm.id, e.target.checked)}
                            />
                            {perm.name}
                        </label>
                    ))}
                </div>
                <div className="modal-actions">
                    <button onClick={onSubmit} className="button submit-button">حفظ</button>
                    <button onClick={onClose} className="button cancel-button">إلغاء</button>
                </div>
            </div>
        </div>
    );
}
