import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import {addAdmin, resetStatus} from '../../../features/admins/AdminSlice.js';
import { getRoles } from '../../../features/admins/roles/RoleSlice.js';
import './AddAdmin.css';
import useToast from '../../../components/hooks/useToast.jsx'

const AddAdmin = () => {
    const dispatch = useDispatch();
    const { loading, success, error } = useSelector((state) => state.admins);
    const { notifySuccess, notifyError, notifyInfo } = useToast()
    const {
        success:rolesSuccess,
        roles,
        loading: rolesLoading,
        error: rolesError,
    } = useSelector((state) => state.roles);

    const [formData, setFormData] = useState({
        name: '',
        username: '',
        password: '',
        role_id: 1,
    });
    const [showPassword,setShowPassword] = useState(false)

    useEffect(() => {
        if (!roles || roles.length === 0) {
            dispatch(getRoles());
        }
    }, [dispatch]);

    useEffect(() => {
        if (success) {
            notifySuccess(' تمت إضافة المشرف بنجاح');
            setFormData({ name: '', username: '', password: '', role_id: '' });
            dispatch(resetStatus());
        }
    }, [success, dispatch]);

    useEffect(() => {
        if (error) {
            notifyError('حدث خطأ أثناء الإضافة');
            dispatch(resetStatus());
        }
    }, [error, dispatch]);



    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.name==='role_id'?parseInt(e.target.value) :e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name.trim() || !formData.password.trim() || !formData.username.trim() || !formData.role_id)
            return notifyInfo('يرجى تعبئة البيانات')
        dispatch(addAdmin(formData));
    };

    return (
        <div className="add-admin-wrapper">
            <div className="add-admin-form-container">
                <h2 className="add-admin-header">إضافة مشرف جديد</h2>
                <form onSubmit={handleSubmit}>
                    <div className="add-admin-form-grid">
                        <div>
                            <label>الاسم الكامل</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="أدخل الاسم الكامل"
                                required
                            />
                        </div>

                        <div>
                            <label>اسم المستخدم</label>
                            <input
                                type="text"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="اسم المستخدم"
                                required
                            />
                        </div>

                        <div className="add-admin-password-wrapper">
                            <label>كلمة المرور</label>
                            <div className="add-admin-password-input-container">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="********"
                                    required
                                />
                                <button
                                    type="button"
                                    className="add-admin-toggle-password"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? 'إخفاء' : 'إظهار'}
                                </button>
                            </div>
                        </div>


                        <div>
                            <label>الدور</label>
                            <select
                                name="role_id"
                                value={formData.role_id}
                                onChange={handleChange}
                                required
                                disabled={rolesLoading}
                            >
                                <option value="">
                                    {rolesLoading ? 'جارٍ التحميل...' : 'اختر الدور'}
                                </option>
                                {roles && roles?.filter((role) => role.name.toLowerCase() !== 'super')
                                    .map((role) => (
                                        <option key={role.id} value={role.id}>
                                            {role.name}
                                        </option>
                                    ))}
                            </select>
                            {!rolesSuccess && rolesError && (
                                <small className="add-admin-error-text">فشل تحميل الأدوار: {rolesError}</small>
                            )}
                        </div>
                    </div>

                    <div className="add-admin-button-wrapper">
                        <button
                            type="submit"
                            disabled={loading || rolesLoading}
                            className="add-admin-add-button"
                            onClick={handleSubmit}
                        >
                            {loading ? 'جارٍ الإضافة...' : 'إضافة المشرف'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddAdmin;
