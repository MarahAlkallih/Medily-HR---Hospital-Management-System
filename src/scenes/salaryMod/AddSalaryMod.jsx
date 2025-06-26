// AddSalaryMod.jsx
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import './SalaryModForm.css';
import { addSalaryMod, resetStatus } from '../../features/salary-modifications/CRUD/SalaryModSlice';
import { getClasses } from '../../features/classes/ClassSlice';
import { getJobs } from '../../features/job title/jobTitlesSlice';
import { getAQ } from '../../features/academic qualifications/aqSlice';
import {
    resetSalaryModRelationStatus,
    saveClassesForMod,
    saveJobTitlesForMod,
    saveAcademicModsForMod
} from '../../features/salary-modifications/relation/SalaryModRelationSlice';
import useToast from '../../components/hooks/useToast';

export default function AddSalaryMod({ modType }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { notifySuccess, notifyError } = useToast();

    const { loading, error } = useSelector(state => state.salaryMod);
    const {
        classes,
        jobTitles,
        aq,
        savingClasses,
        savingJobs,
        savingAcademics,
        errors
    } = useSelector(state => state.salaryModRelations);

    const [form, setForm] = useState({ name: '', cal_type: '', value: '' });
    const [submitError, setSubmitError] = useState('');
    const [createdId, setCreatedId] = useState(null);
    const [formErrors,setFormErrors] = useState({});
    const [selectedClasses, setSelectedClasses] = useState([]);
    const [selectedJobs, setSelectedJobs] = useState([]);
    const [selectedAcademics, setSelectedAcademics] = useState([]);

    useEffect(() => {
        dispatch(getClasses());
        dispatch(getJobs());
        dispatch(getAQ());

        return () => {
            dispatch(resetStatus());
            dispatch(resetSalaryModRelationStatus());
        };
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
                await dispatch(saveClassesForMod({
                    salaryModId: createdId,
                    ids: selectedClasses
                })).unwrap();
            }
        } catch (err) {
            hasError = true;
        }

        try {

            if (selectedJobs.length > 0) {
                await dispatch(saveJobTitlesForMod({
                    salaryModId: createdId,
                    ids: selectedJobs
                })).unwrap();
            }
        } catch (err) {
            hasError = true;
        }

        try {

            if (selectedAcademics.length > 0) {
                await dispatch(saveAcademicModsForMod({
                    salaryModId: createdId,
                    ids: selectedAcademics
                })).unwrap();
            }
        } catch (err) {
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
        setter(prev => prev.includes(id)
            ? prev.filter(x => x !== id)
            : [...prev, id]);
    };

    const toggleSelectAll = (allItems, selectedItems, setSelected) => {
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
        <div className="salary-mod-form-container">
            <h2 className={`salary-mod-form-header ${modType === 'allowance' ? 'allowance-title' : 'deduction-title'}`}>
                إضافة {getModTypeName()}
            </h2>

            {!createdId && (
                <div className="form-container">
                    <h3 className="section-title-form">المعلومات الأساسية</h3>
                    <div className="form-grid">
                        <div className="form-field">
                            <label>الاسم</label>
                            <input
                                type="text"
                                value={form.name}
                                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                className={formErrors.name ? 'input-error' : ''}
                            />
                        </div>

                        <div className="form-select-field">
                            <label>نوع الحساب</label>
                            <div className={`select-wrapper ${formErrors.cal_type ? 'error' : ''}`}>
                                <select
                                    value={form.cal_type}
                                    onChange={e => setForm(f => ({ ...f, cal_type: e.target.value }))}
                                >
                                    <option value="">_ اختر _</option>
                                    <option value="fixed">قيمة ثابتة</option>
                                    <option value="ratio">نسبة مئوية</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-field">
                            <label>القيمة</label>
                            <input
                                type="number"
                                value={form.value}
                                onChange={e => setForm(f => ({ ...f, value: e.target.value }))}
                                className={errors.value ? 'input-error' : ''}
                            />
                        </div>
                    </div>

                    <div className="salary-form-actions">
                        <button className="cancel-form" onClick={() => window.history.back()}>إلغاء</button>
                        <button
                            className="submit-button"
                            onClick={handleCreate}
                            disabled={loading}
                        >
                            {loading ? 'جاري الإنشاء...' : 'إنشاء'}
                        </button>
                    </div>
                </div>
            )}

            {createdId && (
                <div className="form-container">
                    <h3 className="section-title-form">تحديد العلاقات (اختياري)</h3>


                    {hasRelationErrors && (
                        <div className="relation-errors">
                            {errors.classes && <div className="error-message">خطأ في الفئات: {errors.classes}</div>}
                            {errors.jobs && <div className="error-message">خطأ في المسميات: {errors.jobs}</div>}
                            {errors.academics && <div className="error-message">خطأ في المؤهلات: {errors.academics}</div>}
                        </div>
                    )}

                    <div className="form-container-classes">
                        <h4 className="section-title">
                            الفئات
                            <button
                                type="button"
                                className="select-all-button"
                                onClick={() => toggleSelectAll(classes, selectedClasses, setSelectedClasses)}
                                disabled={isSavingRelations}
                            >
                                {Array.isArray(selectedClasses) && selectedClasses?.length === classes?.length ? "إلغاء التحديد" : "تحديد الكل"}
                            </button>
                        </h4>
                        <div className="checkbox-section">
                            {classes?.map(c => (
                                <label key={c.id} className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={selectedClasses.includes(c.id)}
                                        onChange={() => toggleSelect(c.id, setSelectedClasses)}
                                        disabled={isSavingRelations}
                                    />
                                    {c.name}
                                    {savingClasses && selectedClasses.includes(c.id) && (
                                        <span className="saving-indicator"></span>
                                    )}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="form-container">
                        <h4 className="section-title">
                            المسميات الوظيفية
                            <button
                                type="button"
                                className="select-all-button"
                                onClick={() => toggleSelectAll(jobTitles, selectedJobs, setSelectedJobs)}
                                disabled={isSavingRelations}
                            >
                                {Array.isArray(selectedJobs) &&( selectedJobs?.length === jobTitles.length ? "إلغاء التحديد" : "تحديد الكل")}
                            </button>
                        </h4>
                        <div className="checkbox-section">
                            {jobTitles?.map(j => (
                                <label key={j.id} className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={selectedJobs?.includes(j.id)}
                                        onChange={() => toggleSelect(j.id, setSelectedJobs)}
                                        disabled={isSavingRelations}
                                    />
                                    {j.name}
                                    {savingJobs && selectedJobs?.includes(j.id) && (
                                        <span className="saving-indicator"></span>
                                    )}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="form-container">
                        <h4 className="section-title">
                            المؤهلات الأكاديمية
                            <button
                                type="button"
                                className="select-all-button"
                                onClick={() => toggleSelectAll(aq, selectedAcademics, setSelectedAcademics)}
                                disabled={isSavingRelations}
                            >
                                {Array.isArray(selectedAcademics) && selectedAcademics?.length === aq.length ? "إلغاء التحديد" : "تحديد الكل"}
                            </button>
                        </h4>
                        <div className="checkbox-section">
                            {aq.map(a => (
                                <label key={a.id} className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={selectedAcademics.includes(a.id)}
                                        onChange={() => toggleSelect(a.id, setSelectedAcademics)}
                                        disabled={isSavingRelations}
                                    />
                                    {a.name}
                                    {savingAcademics && selectedAcademics.includes(a.id) && (
                                        <span className="saving-indicator"></span>
                                    )}
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="salary-form-actions">
                        <button
                            className="cancel-form"
                            onClick={skipRelations}
                            disabled={isSavingRelations}
                        >
                            تخطي
                        </button>
                        <button
                            className="submit-button"
                            onClick={handleSaveRelations}
                            disabled={isSavingRelations}
                        >
                            {isSavingRelations ? (
                                <span className="saving-text">جاري الحفظ...</span>
                            ) : (
                                'حفظ العلاقات'
                            )}
                        </button>
                    </div>
                </div>
            )}

            {submitError && <div className="error-alert">{submitError}</div>}
        </div>
    );
}
