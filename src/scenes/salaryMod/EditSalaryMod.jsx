
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import './SalaryModForm.css';
import { editSalaryMod, getOneSalaryMod, resetStatus } from '../../features/salary-modifications/CRUD/SalaryModSlice';
import { getClasses } from '../../features/classes/ClassSlice';
import { getJobs } from '../../features/job title/jobTitlesSlice';
import { getAQ } from '../../features/academic qualifications/aqSlice';
import {
    getClassesByMod,
    getJobTitlesByMod,
    getAcademicModsByMod,
    resetSalaryModRelationStatus,
    saveClassesForMod,
    saveJobTitlesForMod,
    saveAcademicModsForMod
} from '../../features/salary-modifications/relation/SalaryModRelationSlice';
import useToast from '../../components/hooks/useToast';

export default function EditSalaryMod({ modType }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const numericId = Number(id);
    const { notifySuccess, notifyError } = useToast();

    const { oneSalaryMod, loading: infoLoading, error: infoError } = useSelector(state => state.salaryMod);
    const {
        RelationClasses,
        RelationJobTitles,
        RelationAcademicMods,
        savingClasses,
        savingJobs,
        savingAcademics,
        errors
    } = useSelector(state => state.salaryModRelations);

    const { classes } = useSelector(state => state.classes);
    const { jobTitles } = useSelector(state => state.jobTitles);
    const { aq } = useSelector(state => state.qualifications);


    const [form, setForm] = useState({
        name: '',
        description: '',
        cal_type: '',
        value: ''
    });

    const [selectedClasses, setSelectedClasses] = useState([]);
    const [selectedJobs, setSelectedJobs] = useState([]);
    const [selectedAcademics, setSelectedAcademics] = useState([]);
    const [errorsForm, setErrorsForm] = useState({
        name: false,
        cal_type: false,
        value: false
    });
    const [submitError, setSubmitError] = useState('');

    useEffect(() => {
        if (id) {
            dispatch(getOneSalaryMod(id));
            dispatch(getClassesByMod(id));
            dispatch(getJobTitlesByMod(id));
            dispatch(getAcademicModsByMod(id));
        }
        dispatch(getClasses());
        dispatch(getJobs());
        dispatch(getAQ());

        return () => {
            dispatch(resetStatus());
            dispatch(resetSalaryModRelationStatus());
        };
    }, [dispatch, id]);

    useEffect(() => {
        if (oneSalaryMod) {
            setForm({
                name: oneSalaryMod.name || '',
                description: oneSalaryMod.description || '',
                cal_type: oneSalaryMod.cal_type || '',
                value: oneSalaryMod.value ? oneSalaryMod.value.toString() : ''
            });
        }
    }, [oneSalaryMod]);

    useEffect(() => {
        if (RelationClasses.length > 0 && classes.length > 0) {
            setSelectedClasses(RelationClasses.map(c => c.id));
        }
        if (RelationJobTitles.length > 0 && jobTitles.length > 0) {
            setSelectedJobs(RelationJobTitles.map(j => j.id));
        }
        if (RelationAcademicMods.length > 0 && aq.length > 0) {
            setSelectedAcademics(RelationAcademicMods.map(a => a.id));
        }
    }, [RelationClasses, RelationJobTitles, RelationAcademicMods, classes, jobTitles, aq]);

    const validateForm = () => {
        const newErrors = {
            name: !form.name.trim(),
            cal_type: !form.cal_type,
            value: isNaN(form.value) || form.value === '' || Number(form.value) <= 0
        };
        setErrorsForm(newErrors);
        return !Object.values(newErrors).some(Boolean);
    };

    const handleInfoSubmit = async () => {
        setSubmitError('');
        if (!validateForm()) {
            notifyError('الرجاء تعبئة الحقول المطلوبة بشكل صحيح');
            return;
        }
        try {
            const data = {
                cal_type: form.cal_type,
                value: Number(form.value),
                mod_type: modType
            };
            await dispatch(editSalaryMod({ id: numericId, ...data })).unwrap();
            notifySuccess('تم تعديل المعلومات بنجاح');
        } catch (err) {
            notifyError('فشل تعديل المعلومات');
            setSubmitError('فشل تعديل المعلومات');
        }
    };

    const handleRelationsSubmit = async () => {
        setSubmitError('');
        let hasError = false;
        console.log(numericId);

        try {
            if (selectedClasses.length > 0) {
                await dispatch(saveClassesForMod({
                    salaryModId: numericId,
                    ids: selectedClasses
                })).unwrap();
            }
        } catch (err) {
            hasError = true;
        }

        try {
            if (selectedJobs.length > 0) {
                await dispatch(saveJobTitlesForMod({
                    salaryModId: numericId,
                    ids: selectedJobs
                })).unwrap();
            }
        } catch (err) {
            hasError = true;
        }

        try {
            if (selectedAcademics.length > 0) {
                await dispatch(saveAcademicModsForMod({
                    salaryModId: numericId,
                    ids: selectedAcademics
                })).unwrap();
            }
        } catch (err) {
            hasError = true;
        }

        if (!hasError) {
            notifySuccess('تم تعديل العلاقات بنجاح');
            navigate(`/${modType}s`);
        } else {
            notifyError('حدث خطأ أثناء تعديل بعض العلاقات');
        }
    };

    const toggleSelect = (id, setter) => {
        setter(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const toggleSelectAll = (allItems, selectedItems, setSelected) => {
        if (selectedItems.length === allItems.length) {
            setSelected([]);
        } else {
            setSelected(allItems.map(item => item.id));
        }
    };

    const getModTypeName = () => modType === 'allowance' ? 'مستحق' : 'خصم';

    const isSavingRelations = savingClasses || savingJobs || savingAcademics;

    const hasRelationErrors = errors.classes || errors.jobs || errors.academics;

    return (
        <div className="salary-mod-form-container">
            <h2 className={`salary-mod-form-header ${modType === 'allowance' ? 'allowance-title' : 'deduction-title'}`}>
                تعديل {getModTypeName()}
            </h2>

            <div className="form-container">
                <h3 className="section-title-form">المعلومات الأساسية</h3>
                <div className="form-grid">
                    <div className="form-field">
                        <label>الاسم</label>
                        <input
                            disabled={true}
                            type="text"
                            value={form.name}
                            className={errorsForm.name ? 'input-error' : ''}
                        />
                    </div>

                    <div className="form-select-field">
                        <label>نوع الحساب</label>
                        <div className={`select-wrapper ${errorsForm.cal_type ? 'error' : ''}`}>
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
                            className={errorsForm.value ? 'input-error' : ''}
                        />
                    </div>

                </div>

                <div className="info-update-button">
                    <button
                        className="submit-button"
                        onClick={handleInfoSubmit}
                        disabled={infoLoading}
                    >
                        {infoLoading ? 'جاري التحديث...' : 'تحديث المعلومات'}
                    </button>
                </div>
            </div>

            {hasRelationErrors && (
                <div className="relation-errors">
                    {errors.classes && <div className="error-message">خطأ في الفئات: {errors.classes}</div>}
                    {errors.jobs && <div className="error-message">خطأ في المسميات: {errors.jobs}</div>}
                    {errors.academics && <div className="error-message">خطأ في المؤهلات: {errors.academics}</div>}
                </div>
            )}

            <div className="form-container">
                <h3 className="section-title">
                    الفئات
                    <button
                        type="button"
                        className="select-all-button"
                        onClick={() => toggleSelectAll(classes, selectedClasses, setSelectedClasses)}
                        disabled={isSavingRelations}
                    >
                        { Array.isArray(selectedClasses) && selectedClasses.length === classes.length ? "إلغاء التحديد" : "تحديد الكل"}
                    </button>
                </h3>
                <div className="checkbox-section">
                    {classes.map(c => (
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
                <h3 className="section-title">
                    المسميات الوظيفية
                    <button
                        type="button"
                        className="select-all-button"
                        onClick={() => toggleSelectAll(jobTitles, selectedJobs, setSelectedJobs)}
                        disabled={isSavingRelations}
                    >
                        {Array.isArray(selectedJobs) && selectedJobs.length === jobTitles.length ? "إلغاء التحديد" : "تحديد الكل"}
                    </button>
                </h3>
                <div className="checkbox-section">
                    {jobTitles.map(j => (
                        <label key={j.id} className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={selectedJobs.includes(j.id)}
                                onChange={() => toggleSelect(j.id, setSelectedJobs)}
                                disabled={isSavingRelations}
                            />
                            {j.name}
                            {savingJobs && selectedJobs.includes(j.id) && (
                                <span className="saving-indicator"></span>
                            )}
                        </label>
                    ))}
                </div>
            </div>

            <div className="form-container">
                <h3 className="section-title">
                    المؤهلات الأكاديمية
                    <button
                        type="button"
                        className="select-all-button"
                        onClick={() => toggleSelectAll(aq, selectedAcademics, setSelectedAcademics)}
                        disabled={isSavingRelations}
                    >
                        {Array.isArray(selectedAcademics) && selectedAcademics.length === aq.length ? "إلغاء التحديد" : "تحديد الكل"}
                    </button>
                </h3>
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

                <div className="relations-update-button">
                    <button
                        className="submit-button"
                        onClick={handleRelationsSubmit}
                        disabled={isSavingRelations}
                    >
                        {isSavingRelations ? (
                            <span className="saving-text">جاري تحديث العلاقات...</span>
                        ) : (
                            'تحديث العلاقات'
                        )}
                    </button>
                    <button
                        className="cancel-form"
                        onClick={() => window.history.back()}
                        disabled={isSavingRelations || infoLoading}
                    >
                        إلغاء
                    </button>
                </div>
            </div>

            {submitError && <div className="error-alert">{submitError}</div>}
        </div>
    );
}
