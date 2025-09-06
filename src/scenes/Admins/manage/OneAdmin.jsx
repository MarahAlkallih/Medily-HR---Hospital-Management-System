import React, { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { fetchOneAdmin, resetCurrentAdmin, updateAdminRole } from '../../../features/admins/AdminSlice.js';
import { resetPassword, resetPasswordResetState } from '../../../features/auth/AuthSlice.js';
import { getRoles } from '../../../features/admins/roles/RoleSlice.js';
import useToast from '../../../components/hooks/useToast.jsx';
import { getErrorMessage } from "../../../components/utils/errorMessage.js";
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import './OneAdmin.css';

export const OneAdmin = () => {
    const { id } = useParams();
    const dispatch = useDispatch();

    const { currentAdmin, fetchOneAdmin: { loading, error } } = useSelector(state => state.admins);
    const { passwordReset } = useSelector(state => state.auth);
    const { roles } = useSelector(state => state.roles);

    const { notifySuccess, notifyError } = useToast();

    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [passwordErrors, setPasswordErrors] = useState({});
    const [selectedRole, setSelectedRole] = useState("");


    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        if (id) {
            dispatch(fetchOneAdmin(id));
        }
        dispatch(getRoles());

        return () => {
            dispatch(resetCurrentAdmin());
            dispatch(resetPasswordResetState());
        };
    }, [dispatch, id]);

    useEffect(() => {
        if (currentAdmin) {
            setSelectedRole(currentAdmin.role_id?.toString() || "");
        }
    }, [currentAdmin]);

    const handleRoleChange = async (newRoleId) => {
        setSelectedRole(newRoleId);
        try {
            await dispatch(updateAdminRole({
                id: currentAdmin.id,
                data: { role_id: parseInt(newRoleId) }
            })).unwrap();
            notifySuccess("تم تحديث دور المشرف بنجاح");
        } catch (error) {
            notifyError(getErrorMessage(error) || "فشل في تحديث الدور");
            setSelectedRole(currentAdmin.role_id?.toString() || "");
        }
    };

    const validatePassword = () => {
        const errors = {};

        if (!newPassword) {
            errors.newPassword = "كلمة المرور الجديدة مطلوبة";
        } else if (newPassword.length < 6) {
            errors.newPassword = "كلمة المرور يجب أن تكون على الأقل 6 أحرف";
        }

        if (!confirmPassword) {
            errors.confirmPassword = "تأكيد كلمة المرور مطلوب";
        } else if (newPassword !== confirmPassword) {
            errors.confirmPassword = "كلمات المرور غير متطابقة";
        }

        setPasswordErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleResetPassword = async () => {
        if (!validatePassword()) return;

        try {
            await dispatch(resetPassword({
                username: currentAdmin.username,
                newPassword: newPassword
            })).unwrap();

            notifySuccess("تم إعادة تعيين كلمة المرور بنجاح");
            setNewPassword("");
            setConfirmPassword("");
            setPasswordErrors({});

            setTimeout(() => {
                dispatch(resetPasswordResetState());
            }, 3000);

        } catch (error) {
            notifyError(getErrorMessage(error) || "فشل في إعادة تعيين كلمة المرور");
        }
    };

    if (loading) {
        return (
            <div className="one-admin-loading">
                <div className="one-admin-spinner"></div>
                <p>جاري تحميل بيانات المشرف...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="one-admin-error">
                <i className="fas fa-exclamation-circle"></i>
                <h3>حدث خطأ في تحميل البيانات</h3>
                <p>{error || 'يرجى المحاولة مرة أخرى لاحقًا'}</p>
                <button
                    onClick={() => dispatch(fetchOneAdmin(id))}
                    className="one-admin-retry-btn"
                >
                    إعادة المحاولة
                </button>
            </div>
        );
    }

    if (!currentAdmin) {
        return (
            <div className="one-admin-not-found">
                <i className="fas fa-user-slash"></i>
                <h3>لم يتم العثور على المشرف</h3>
                <p>الرجاء التحقق من المعرف والمحاولة مرة أخرى</p>
            </div>
        );
    }

    return (
        <div className="one-admin-container">
            <div className="one-admin-header">
                <h1 className="one-admin-title">
                    <i className="fas fa-user-cog"></i>
                    تفاصيل المشرف
                </h1>
                <div className="one-admin-id">
                    ID: #{currentAdmin.id}
                </div>
            </div>

            <div className="one-admin-content">

                <div className="one-admin-section">
                    <div className="one-admin-section-header">
                        <h2>
                            <i className="fas fa-info-circle"></i>
                            المعلومات الشخصية
                        </h2>
                    </div>
                    <div className="one-admin-section-body">
                        <div className="one-admin-info-grid">
                            <div className="one-admin-info-item">
                                <label className="one-admin-info-label">
                                    <i className="fas fa-signature"></i>
                                    الاسم الكامل:
                                </label>
                                <span className="one-admin-info-value">{currentAdmin.name}</span>
                            </div>

                            <div className="one-admin-info-item">
                                <label className="one-admin-info-label">
                                    <i className="fas fa-user-tag"></i>
                                    اسم المستخدم:
                                </label>
                                <span className="one-admin-info-value">{currentAdmin.username}</span>
                            </div>

                            <div className="one-admin-info-item">
                                <label className="one-admin-info-label">
                                    <i className="fas fa-id-card"></i>
                                    المعرف:
                                </label>
                                <span className="one-admin-info-value">{currentAdmin.id}</span>
                            </div>
                        </div>
                    </div>
                </div>


                <div className="one-admin-section">
                    <div className="one-admin-section-header">
                        <h2>
                            <i className="fas fa-shield-alt"></i>
                            الدور
                        </h2>
                    </div>
                    <div className="one-admin-section-body">
                        <div className="one-admin-role-selector">
                            <label>دور المشرف:</label>
                            <select
                                value={selectedRole}
                                onChange={(e) => handleRoleChange(e.target.value)}
                                className="one-admin-role-select"
                            >
                                {roles && roles.filter((r) => r.name !=="super").map(role => (
                                    <option key={role.id} value={role.id}>
                                        {role.name}
                                    </option>
                                ))}
                            </select>
                            <div className="one-admin-current-role">
                                الدور الحالي: <span className="one-admin-role-badge">{currentAdmin.role_name}</span>
                            </div>
                        </div>
                    </div>
                </div>


                <div className="one-admin-section">
                    <div className="one-admin-section-header">
                        <h2>
                            <i className="fas fa-lock"></i>
                            إعادة تعيين كلمة المرور
                        </h2>
                    </div>
                    <div className="one-admin-section-body">
                        <div className="one-admin-password-form">
                            <div className="one-admin-form-group">
                                <label>كلمة المرور الجديدة</label>
                                <div className="password-input-wrapper">
                                    <input
                                        type={showNewPassword ? "text" : "password"}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className={passwordErrors.newPassword ? "error" : ""}
                                    />
                                    <span
                                        className="password-toggle-icon"
                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                    >
                                        {showNewPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                    </span>
                                </div>
                                {passwordErrors.newPassword && (
                                    <span className="one-admin-error">{passwordErrors.newPassword}</span>
                                )}
                            </div>

                            <div className="one-admin-form-group">
                                <label>تأكيد كلمة المرور</label>
                                <div className="password-input-wrapper">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className={passwordErrors.confirmPassword ? "error" : ""}
                                    />
                                    <span
                                        className="password-toggle-icon"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    >
                                        {showConfirmPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                    </span>
                                </div>
                                {passwordErrors.confirmPassword && (
                                    <span className="one-admin-error">{passwordErrors.confirmPassword}</span>
                                )}
                            </div>

                            <button
                                className="one-admin-reset-btn"
                                onClick={handleResetPassword}
                                disabled={passwordReset.loading}
                            >
                                {passwordReset.loading ? (
                                    <>
                                        <i className="fas fa-spinner fa-spin"></i>
                                        جاري الإعادة...
                                    </>
                                ) : (
                                    <>
                                        <i className="fas fa-key"></i>
                                        إعادة تعيين كلمة المرور
                                    </>
                                )}
                            </button>

                            {passwordReset.error && (
                                <div className="one-admin-password-error">
                                    <i className="fas fa-exclamation-circle"></i>
                                    {passwordReset.error}
                                </div>
                            )}

                            {passwordReset.success && (
                                <div className="one-admin-password-success">
                                    <i className="fas fa-check-circle"></i>
                                    تم إعادة تعيين كلمة المرور بنجاح
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
