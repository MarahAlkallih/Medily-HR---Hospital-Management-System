import React, { useEffect, useState } from 'react';
import './PermissionsModal.css';
import { useDispatch, useSelector } from 'react-redux';
import {
    assignPermissionsToRole,
    getAllPermissions,
    getPermissionsByRole
} from '../../features/permissions/PermissionSlice.js';
import { toast } from 'react-toastify';

export default function PermissionsModal({ open, onClose, roleName, id }) {
    const dispatch = useDispatch();
    const { allPermissions, rolePermissions, loading, error } = useSelector((state) => state.permissions);
    const [selectedPermissions, setSelectedPermissions] = useState([]);

    useEffect(() => {
        if (open && id) {
            const fetchData = async () => {
                try {
                    await dispatch(getAllPermissions()).unwrap();
                    const permsRole = await dispatch(getPermissionsByRole(id)).unwrap();
                    const rolePermsArray = Array.isArray(permsRole.permissions)
                        ? permsRole.permissions
                        : permsRole;
                    setSelectedPermissions(rolePermsArray);
                } catch (err) {
                    console.error('فشل جلب التصاريح:', err);
                }
            };
            fetchData();
        } else {
            setSelectedPermissions([]);
        }
    }, [dispatch, id, open]);

    const handleCheckboxChange = (permName, checked) => {
        setSelectedPermissions((prev) =>
            checked ? [...prev, permName] : prev.filter((name) => name !== permName)
        );
    };

    const handleSave = async () => {
        try {
            await dispatch(assignPermissionsToRole({ roleId: id, permissions: selectedPermissions })).unwrap();
            toast.success('تم حفظ التصاريح بنجاح');
            onClose();
        } catch (err) {
            toast.error('فشل في حفظ التصاريح');
            console.error(err);
        }
    };

    if (!open) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-container">
                <h2 className="modal-title">تحديد التصاريح لدور: {roleName}</h2>
                {loading && <p>جاري التحميل...</p>}
                {error && <p className="error-message">{error}</p>}
                <div className="permissions-list">
                    {Array.isArray(allPermissions) && allPermissions.length > 0 ? (
                        allPermissions.map((perm) => (
                            <label key={perm} className="permission-item">
                                <input
                                    type="checkbox"
                                    checked={selectedPermissions.includes(perm)}
                                    onChange={(e) => handleCheckboxChange(perm, e.target.checked)}
                                />
                                {perm}
                            </label>
                        ))
                    ) : (
                        <p style={{ textAlign: 'center', color: '#888' }}>لا توجد تصاريح متاحة</p>
                    )}
                </div>
                <div className="modal-actions-permission">
                    <button onClick={handleSave} className="button-save-per">حفظ</button>
                    <button onClick={onClose} className="button-c">إلغاء</button>
                </div>
            </div>
        </div>
    );
}
