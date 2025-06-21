import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import {addAdmin, resetStatus} from '../../features/admins/AdminSlice';
import { getRoles } from '../../features/admins/roles/RoleSlice';
import './AddAdmin.css';

const AddAdmin = () => {
    const dispatch = useDispatch();
    const { loading, success, error } = useSelector((state) => state.admins);
    const {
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
            toast.success(
                <span><FaCheckCircle className="mr-2" /> تمت إضافة المشرف بنجاح</span>,
                { position: 'top-center', autoClose: 3000 }
            );
            setFormData({ name: '', username: '', password: '', role_id: '' });
        } else if(error){
            toast.error(
                <span><FaExclamationTriangle className="mr-2" /> {error || 'حدث خطأ أثناء الإضافة'}</span>,
                { position: 'top-center', autoClose: 5000 }
            );
        }
        dispatch(resetStatus());
    }, [success, error,dispatch]);

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.name==='role_id'?parseInt(e.target.value) :e.target.value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(addAdmin(formData));
    };

    return (
        <div className="add-admin-wrapper">
            <div className="add-admin-form-container">
                <h2 className="add-admin-header">إضافة مشرف جديد</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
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

                        <div className="password-wrapper">
                            <label>كلمة المرور</label>
                            <div className="password-input-container">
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
                                    className="toggle-password"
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
                                {roles && roles?.map((role) => (
                                    <option key={role.id} value={role.id}>
                                        {role.name}
                                    </option>
                                ))}
                            </select>
                            {rolesError && (
                                <small className="error-text">فشل تحميل الأدوار: {rolesError}</small>
                            )}
                        </div>
                    </div>

                    <div className="button-wrapper">
                        <button
                            type="submit"
                            disabled={loading || rolesLoading}
                            className="add-button"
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
