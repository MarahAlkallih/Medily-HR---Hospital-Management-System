import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { changePassword, resetPasswordChangeState } from '../../features/auth/AuthSlice.js';
import useToast from '../../components/hooks/useToast.jsx';
import { getErrorMessage } from "../../components/utils/errorMessage.js";
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import './ProfilePage.css';

const ProfilePage = () => {
    const dispatch = useDispatch();
    const { name, username, role } = useSelector((state) => state.auth);
    const { passwordChange } = useSelector((state) => state.auth);
    const { notifySuccess, notifyError } = useToast();

    const [showChangePassword, setShowChangePassword] = useState(false);
    const [passwordForm, setPasswordForm] = useState({
        oldPassword: "",
        newPassword: "",
        confirmPassword: ""
    });
    const [passwordErrors, setPasswordErrors] = useState({});
    const [showPasswords, setShowPasswords] = useState({
        oldPassword: false,
        newPassword: false,
        confirmPassword: false
    });

    const handlePasswordChange = (e) => {
        const { name, value } = e.target;
        setPasswordForm(prev => ({
            ...prev,
            [name]: value
        }));

        if (passwordErrors[name]) {
            setPasswordErrors(prev => ({
                ...prev,
                [name]: ""
            }));
        }
    };

    const togglePasswordVisibility = (field) => {
        setShowPasswords(prev => ({
            ...prev,
            [field]: !prev[field]
        }));
    };

    const validatePasswordForm = () => {
        const errors = {};

        if (!passwordForm.oldPassword) {
            errors.oldPassword = "كلمة المرور الحالية مطلوبة";
        }

        if (!passwordForm.newPassword) {
            errors.newPassword = "كلمة المرور الجديدة مطلوبة";
        } else if (passwordForm.newPassword.length < 6) {
            errors.newPassword = "كلمة المرور يجب أن تكون على الأقل 6 أحرف";
        }

        if (!passwordForm.confirmPassword) {
            errors.confirmPassword = "تأكيد كلمة المرور مطلوب";
        } else if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            errors.confirmPassword = "كلمات المرور غير متطابقة";
        }

        setPasswordErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmitPasswordChange = async () => {
        if (!validatePasswordForm()) return;

        try {
            await dispatch(changePassword({
                oldPassword: passwordForm.oldPassword,
                newPassword: passwordForm.newPassword
            })).unwrap();

            notifySuccess("تم تغيير كلمة المرور بنجاح");
            setShowChangePassword(false);
            setPasswordForm({
                oldPassword: "",
                newPassword: "",
                confirmPassword: ""
            });
            setShowPasswords({
                oldPassword: false,
                newPassword: false,
                confirmPassword: false
            });

            setTimeout(() => {
                dispatch(resetPasswordChangeState());
            }, 3000);

        } catch (error) {
            notifyError(getErrorMessage(error) || "فشل في تغيير كلمة المرور");
        }
    };

    const cancelPasswordChange = () => {
        setShowChangePassword(false);
        setPasswordForm({
            oldPassword: "",
            newPassword: "",
            confirmPassword: ""
        });
        setPasswordErrors({});
        setShowPasswords({
            oldPassword: false,
            newPassword: false,
            confirmPassword: false
        });
        dispatch(resetPasswordChangeState());
    };

    return (
        <div className="personal-profile-container">
            <div className="personal-profile-header">
                <h1 className="personal-profile-title">
                    <i className="fas fa-user-cog"></i>
                    الملف الشخصي للمشرف
                </h1>
            </div>

            <div className="personal-profile-content">
                <div className="personal-profile-card">
                    <div className="personal-profile-card-header">
                        <h2>
                            <i className="fas fa-info-circle"></i>
                            المعلومات الأساسية
                        </h2>
                    </div>

                    <div className="personal-profile-card-body">
                        <div className="personal-profile-info">
                            <div className="personal-profile-info-row">
                                <label className="personal-profile-info-label">
                                    <i className="fas fa-signature"></i>
                                    الاسم الكامل:
                                </label>
                                <span className="personal-profile-info-value">{name || "غير معروف"}</span>
                            </div>

                            <div className="personal-profile-info-row">
                                <label className="personal-profile-info-label">
                                    <i className="fas fa-user-tag"></i>
                                    اسم المستخدم:
                                </label>
                                <span className="personal-profile-info-value">{username || "غير معروف"}</span>
                            </div>

                            <div className="personal-profile-info-row">
                                <label className="personal-profile-info-label">
                                    <i className="fas fa-shield-alt"></i>
                                    الدور:
                                </label>
                                <span className="personal-profile-role-badge">{role || "غير معروف"}</span>
                            </div>
                        </div>


                        <div className="personal-profile-password-section">
                            {!showChangePassword ? (
                                <button
                                    className="personal-profile-change-password-btn"
                                    onClick={() => setShowChangePassword(true)}
                                >
                                    <i className="fas fa-lock"></i>
                                    تغيير كلمة المرور
                                </button>
                            ) : (
                                <div className="personal-profile-password-form">
                                    <h3>
                                        <i className="fas fa-key"></i>
                                        تغيير كلمة المرور
                                    </h3>

                                    <div className="personal-profile-form-group">
                                        <label>كلمة المرور الحالية</label>
                                        <div className="password-input-wrapper">
                                            <input
                                                type={showPasswords.oldPassword ? "text" : "password"}
                                                name="oldPassword"
                                                value={passwordForm.oldPassword}
                                                onChange={handlePasswordChange}
                                                className={passwordErrors.oldPassword ? "error" : ""}
                                            />
                                            <span
                                                className="password-toggle"
                                                onClick={() => togglePasswordVisibility('oldPassword')}
                                            >
                                                {showPasswords.oldPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                            </span>
                                        </div>
                                        {passwordErrors.oldPassword && (
                                            <span className="personal-profile-error">{passwordErrors.oldPassword}</span>
                                        )}
                                    </div>

                                    <div className="personal-profile-form-group">
                                        <label>كلمة المرور الجديدة</label>
                                        <div className="password-input-wrapper">
                                            <input
                                                type={showPasswords.newPassword ? "text" : "password"}
                                                name="newPassword"
                                                value={passwordForm.newPassword}
                                                onChange={handlePasswordChange}
                                                className={passwordErrors.newPassword ? "error" : ""}
                                            />
                                            <span
                                                className="password-toggle"
                                                onClick={() => togglePasswordVisibility('newPassword')}
                                            >
                                                {showPasswords.newPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                            </span>
                                        </div>
                                        {passwordErrors.newPassword && (
                                            <span className="personal-profile-error">{passwordErrors.newPassword}</span>
                                        )}
                                    </div>

                                    <div className="personal-profile-form-group">
                                        <label>تأكيد كلمة المرور</label>
                                        <div className="password-input-wrapper">
                                            <input
                                                type={showPasswords.confirmPassword ? "text" : "password"}
                                                name="confirmPassword"
                                                value={passwordForm.confirmPassword}
                                                onChange={handlePasswordChange}
                                                className={passwordErrors.confirmPassword ? "error" : ""}
                                            />
                                            <span
                                                className="password-toggle"
                                                onClick={() => togglePasswordVisibility('confirmPassword')}
                                            >
                                                {showPasswords.confirmPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                            </span>
                                        </div>
                                        {passwordErrors.confirmPassword && (
                                            <span className="personal-profile-error">{passwordErrors.confirmPassword}</span>
                                        )}
                                    </div>

                                    <div className="personal-profile-password-actions">
                                        <button
                                            className="personal-profile-save-btn"
                                            onClick={handleSubmitPasswordChange}
                                            disabled={passwordChange.loading}
                                        >
                                            {passwordChange.loading ? (
                                                <>
                                                    <i className="fas fa-spinner fa-spin"></i>
                                                    جاري الحفظ...
                                                </>
                                            ) : (
                                                <>
                                                    <i className="fas fa-save"></i>
                                                    حفظ
                                                </>
                                            )}
                                        </button>

                                        <button
                                            className="personal-profile-cancel-btn"
                                            onClick={cancelPasswordChange}
                                            disabled={passwordChange.loading}
                                        >
                                            <i className="fas fa-times"></i>
                                            إلغاء
                                        </button>
                                    </div>

                                    {passwordChange.error && (
                                        <div className="personal-profile-password-error">
                                            <i className="fas fa-exclamation-circle"></i>
                                            {passwordChange.error}
                                        </div>
                                    )}

                                    {passwordChange.success && (
                                        <div className="personal-profile-password-success">
                                            <i className="fas fa-check-circle"></i>
                                            تم تغيير كلمة المرور بنجاح
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
