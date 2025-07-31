
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import './SalaryModForm.css';
import { addSalaryMod, resetStatus } from '../../../features/salary-modifications/CRUD/SalaryModSlice';
import {
    resetSalaryModRelationStatus,
    saveClassesForMod,
    saveJobTitlesForMod,
    saveAcademicModsForMod
} from '../../../features/salary-modifications/relation/SalaryModRelationSlice';

import { getClasses } from '../../../features/classes/ClassSlice';
import { getJobs } from '../../../features/job title/jobTitlesSlice';
import { getAQ} from '../../../features/academic qualifications/aqSlice';

import useToast from '../../../components/hooks/useToast';

export default function AddSalaryMod({ modType }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { notifySuccess, notifyError } = useToast();


    const { loading } = useSelector(state => state.salaryMod);


    const {
        savingClasses,
        savingJobs,
        savingAcademics,
        errors = {}
    } = useSelector(state => state.salaryModRelations);


    const { classes = [] } = useSelector(state => state.classes);
    const { jobTitles = [] } = useSelector(state => state.jobTitles);
    const { aq = [] } = useSelector(state => state.qualifications);

    const [form, setForm] = useState({ name: '', cal_type: '', value: '' });
    const [submitError, setSubmitError] = useState('');
    const [createdId, setCreatedId] = useState(null);
    const [formErrors, setFormErrors] = useState({});
    const [selectedClasses, setSelectedClasses] = useState([]);
    const [selectedJobs, setSelectedJobs] = useState([]);
    const [selectedAcademics, setSelectedAcademics] = useState([]);

    useEffect(() => {
        dispatch(resetStatus());
        dispatch(resetSalaryModRelationStatus());

        dispatch(getClasses());
        dispatch(getJobs());
        dispatch(getAQ());
    }, [dispatch]);

    const validateForm = () => {
        const newErrors = {
            name: !form.name.trim(),
            cal_type: !form.cal_type,
            value: isNaN(form.value) || form.value === '' || Number(form.value) <= 0
        };
        setFormErrors(newErrors);
        return !Object.values(newErrors).some(Boolean);
    };

    const handleCreate = async () => {
        setSubmitError('');
        if (!validateForm()) {
            notifyError('الرجاء تعبئة الحقول المطلوبة بشكل صحيح');
            return;
        }

        try {
            const data = { ...form, value: Number(form.value), mod_type: modType };
            const payload = await dispatch(addSalaryMod(data)).unwrap();
            setCreatedId(payload.id);
            notifySuccess('تم الإنشاء بنجاح');
        } catch (err) {
            notifyError('حدث خطأ أثناء الإنشاء. الرجاء المحاولة مرة أخرى');
        }
    };

    const handleSaveRelations = async () => {
        setSubmitError('');
        let hasError = false;

        try {
            if (selectedClasses.length > 0) {
                await dispatch(saveClassesForMod({ salaryModId: createdId, ids: selectedClasses })).unwrap();
            }
        } catch {
            hasError = true;
        }

        try {
            if (selectedJobs.length > 0) {
                await dispatch(saveJobTitlesForMod({ salaryModId: createdId, ids: selectedJobs })).unwrap();
            }
        } catch {
            hasError = true;
        }

        try {
            if (selectedAcademics.length > 0) {
                await dispatch(saveAcademicModsForMod({ salaryModId: createdId, ids: selectedAcademics })).unwrap();
            }
        } catch {
            hasError = true;
        }

        if (!hasError) {
            notifySuccess('تم حفظ العلاقات بنجاح');
            navigate(`/${modType}s`);
        } else {
            notifyError('حدث خطأ أثناء حفظ بعض العلاقات');
        }
    };

    const skipRelations = () => navigate(`/${modType}s`);
    const getModTypeName = () => modType === 'allowance' ? 'مستحق' : 'خصم';

    const toggleSelect = (id, setter) => {
        setter(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const toggleSelectAll = (allItems = [], selectedItems = [], setSelected) => {
        if (selectedItems.length === allItems.length) {
            setSelected([]);
        } else {
            const allIds = allItems.map(item => item.id);
            setSelected(allIds);
        }
    };

    const isSavingRelations = savingClasses || savingJobs || savingAcademics;
    const hasRelationErrors = errors.classes || errors.jobs || errors.academics;

    return (
        <div className="add-salary-mod-container">
            <h2 className={`add-salary-mod-header ${modType === 'allowance' ? 'add-salary-mod-allowance-title' : 'add-salary-mod-deduction-title'}`}>
                إضافة {getModTypeName()}
            </h2>

            {!createdId && (
                <div className="add-salary-mod-form-container">
                    <h3 className="add-salary-mod-section-title">المعلومات الأساسية</h3>
                    <div className="add-salary-mod-form-grid">
                        <div className="add-salary-mod-form-group">
                            <label className="add-salary-mod-label">الاسم</label>
                            <input
                                type="text"
                                className={`add-salary-mod-input ${formErrors.name ? 'add-salary-mod-input-error' : ''}`}
                                value={form.name}
                                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                            />
                            {formErrors.name && (
                                <div className="add-salary-mod-error-text">هذا الحقل مطلوب</div>
                            )}
                        </div>

                        <div className="add-salary-mod-form-group">
                            <label className="add-salary-mod-label">نوع الحساب</label>
                            <select
                                className={`add-salary-mod-select ${formErrors.cal_type ? 'add-salary-mod-input-error' : ''}`}
                                value={form.cal_type}
                                onChange={e => setForm(f => ({ ...f, cal_type: e.target.value }))}
                            >
                                <option value="">_ اختر _</option>
                                <option value="fixed">قيمة ثابتة</option>
                                <option value="ratio">نسبة مئوية</option>
                            </select>
                            {formErrors.cal_type && (
                                <div className="add-salary-mod-error-text">هذا الحقل مطلوب</div>
                            )}
                        </div>

                        <div className="add-salary-mod-form-group">
                            <label className="add-salary-mod-label">القيمة</label>
                            <input
                                type="number"
                                className={`add-salary-mod-input ${formErrors.value ? 'add-salary-mod-input-error' : ''}`}
                                value={form.value}
                                onChange={e => setForm(f => ({ ...f, value: e.target.value }))}
                            />
                            {formErrors.value && (
                                <div className="add-salary-mod-error-text">القيمة يجب أن تكون أكبر من الصفر</div>
                            )}
                        </div>
                    </div>

                    <div className="add-salary-mod-form-actions">
                        <button className="add-salary-mod-cancel-btn" onClick={() => window.history.back()}>إلغاء</button>
                        <button
                            className="add-salary-mod-submit-btn"
                            onClick={handleCreate}
                            disabled={loading}
                        >
                            {loading ? 'جاري الإنشاء...' : 'إنشاء'}
                        </button>
                    </div>
                </div>
            )}

            {createdId && (
                <div className="add-salary-mod-relations-container">
                    <h3 className="add-salary-mod-section-title">تحديد العلاقات (اختياري)</h3>

                    {hasRelationErrors && (
                        <div className="add-salary-mod-relation-errors">
                            {errors.classes && <div className="add-salary-mod-error-message">خطأ في الفئات: {errors.classes}</div>}
                            {errors.jobs && <div className="add-salary-mod-error-message">خطأ في المسميات: {errors.jobs}</div>}
                            {errors.academics && <div className="add-salary-mod-error-message">خطأ في المؤهلات: {errors.academics}</div>}
                        </div>
                    )}


                    <div className="add-salary-mod-relation-section">
                        <div className="add-salary-mod-relation-header">
                            <h4 className="add-salary-mod-relation-title">الفئات</h4>
                            <button
                                type="button"
                                className="add-salary-mod-select-all-btn"
                                onClick={() => toggleSelectAll(classes, selectedClasses, setSelectedClasses)}
                                disabled={isSavingRelations}
                            >
                                {selectedClasses.length === classes.length ? "إلغاء التحديد" : "تحديد الكل"}
                            </button>
                        </div>
                        <div className="add-salary-mod-checkbox-grid">
                            {classes.map(c => (
                                <label key={c.id} className="add-salary-mod-checkbox-item">
                                    <input
                                        type="checkbox"
                                        checked={selectedClasses.includes(c.id)}
                                        onChange={() => toggleSelect(c.id, setSelectedClasses)}
                                        disabled={isSavingRelations}
                                    />
                                    <span className="add-salary-mod-checkbox-text">{c.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>


                    <div className="add-salary-mod-relation-section">
                        <div className="add-salary-mod-relation-header">
                            <h4 className="add-salary-mod-relation-title">المسميات الوظيفية</h4>
                            <button
                                type="button"
                                className="add-salary-mod-select-all-btn"
                                onClick={() => toggleSelectAll(jobTitles, selectedJobs, setSelectedJobs)}
                                disabled={isSavingRelations}
                            >
                                {selectedJobs.length === jobTitles.length ? "إلغاء التحديد" : "تحديد الكل"}
                            </button>
                        </div>
                        <div className="add-salary-mod-checkbox-grid">
                            {jobTitles.map(j => (
                                <label key={j.id} className="add-salary-mod-checkbox-item">
                                    <input
                                        type="checkbox"
                                        checked={selectedJobs.includes(j.id)}
                                        onChange={() => toggleSelect(j.id, setSelectedJobs)}
                                        disabled={isSavingRelations}
                                    />
                                    <span className="add-salary-mod-checkbox-text">{j.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>


                    <div className="add-salary-mod-relation-section">
                        <div className="add-salary-mod-relation-header">
                            <h4 className="add-salary-mod-relation-title">المؤهلات الأكاديمية</h4>
                            <button
                                type="button"
                                className="add-salary-mod-select-all-btn"
                                onClick={() => toggleSelectAll(aq, selectedAcademics, setSelectedAcademics)}
                                disabled={isSavingRelations}
                            >
                                {selectedAcademics.length === aq.length ? "إلغاء التحديد" : "تحديد الكل"}
                            </button>
                        </div>
                        <div className="add-salary-mod-checkbox-grid">
                            {aq.map(a => (
                                <label key={a.id} className="add-salary-mod-checkbox-item">
                                    <input
                                        type="checkbox"
                                        checked={selectedAcademics.includes(a.id)}
                                        onChange={() => toggleSelect(a.id, setSelectedAcademics)}
                                        disabled={isSavingRelations}
                                    />
                                    <span className="add-salary-mod-checkbox-text">{a.name}</span>
                                </label>
                            ))}
                        </div>
                    </div>


                    <div className="add-salary-mod-actions">
                        <button
                            className="add-salary-mod-cancel-btn"
                            onClick={skipRelations}
                            disabled={isSavingRelations}
                        >
                            تخطي
                        </button>
                        <button
                            className="add-salary-mod-submit-btn"
                            onClick={handleSaveRelations}
                            disabled={isSavingRelations}
                        >
                            {isSavingRelations ? 'جاري الحفظ...' : 'حفظ العلاقات'}
                        </button>
                    </div>
                </div>
            )}

            {submitError && <div className="add-salary-mod-error-alert">{submitError}</div>}
        </div>
    );
}
