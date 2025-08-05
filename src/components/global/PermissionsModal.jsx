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
    const { allPermissions, loading, error } = useSelector((state) => state.permissions);
    const [selectedPermissions, setSelectedPermissions] = useState([]);
    const [localLoading, setLocalLoading] = useState(false);

    // Fetch data when modal opens
    useEffect(() => {
        const fetchData = async () => {
            if (!open || !id) return;

            try {
                setLocalLoading(true);
                await dispatch(getAllPermissions()).unwrap();
                const permsRole = await dispatch(getPermissionsByRole(id)).unwrap();

                const rolePermsArray = Array.isArray(permsRole)
                    ? permsRole
                    : (permsRole.permissions || []);

                setSelectedPermissions(rolePermsArray);
            } catch (err) {
                console.error('فشل جلب التصاريح:', err);
                toast.error('فشل في جلب التصاريح');
            } finally {
                setLocalLoading(false);
            }
        };

        fetchData();
    }, [open, id, dispatch]);

    const handleCheckboxChange = (permName, checked) => {
        setSelectedPermissions(prev =>
            checked
                ? [...prev, permName]
                : prev.filter(name => name !== permName)
        );
    };

    const handleSave = async () => {
        try {
            await dispatch(assignPermissionsToRole({
                roleId: id,
                permissions: selectedPermissions
            })).unwrap();

            toast.success('تم حفظ التصاريح بنجاح');
            onClose();
        } catch (err) {
            toast.error('فشل في حفظ التصاريح');
            console.error(err);
        }
    };

    // لا تفتح النافذة إذا لم يكن مطلوبًا
    if (!open) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-container" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h2 className="modal-title">تحديد التصاريح للدور: {roleName}</h2>
                    <button className="close-button" onClick={onClose}>×</button>
                </div>

                {localLoading || loading ? (
                    <div className="loading-container">
                        <p>جاري التحميل...</p>
                    </div>
                ) : (
                    <>
                        {error && <p className="error-message">{error}</p>}

                        <div className="permissions-list">
                            {allPermissions?.length ? (
                                allPermissions.map(perm => (
                                    <label key={perm} className="permission-item">
                                        <input
                                            type="checkbox"
                                            checked={selectedPermissions.includes(perm)}
                                            onChange={(e) => handleCheckboxChange(perm, e.target.checked)}
                                            className="permission-checkbox"
                                        />
                                        <span className="permission-label">{perm}</span>
                                    </label>
                                ))
                            ) : (
                                <p className="no-permissions">لا توجد تصاريح متاحة</p>
                            )}
                        </div>

                        <div className="modal-actions-permission">
                            <button onClick={handleSave} className="button-save-per">
                                حفظ
                            </button>
                            <button onClick={onClose} className="button-c">
                                إلغاء
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
