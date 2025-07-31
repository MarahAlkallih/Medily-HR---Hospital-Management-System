import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
    FaSave, FaTimes, FaCheck, FaLayerGroup,
    FaBriefcase, FaGraduationCap, FaLink, FaEdit
} from 'react-icons/fa';
import './EditSalaryMod.css';
import {
    editSalaryMod,
    getOneSalaryMod,
    resetStatus
} from '../../../features/salary-modifications/CRUD/SalaryModSlice.js';
import { getClasses } from '../../../features/classes/ClassSlice.js';
import { getJobs } from '../../../features/job title/jobTitlesSlice.js';
import { getAQ } from '../../../features/academic qualifications/aqSlice.js';
import {
    getClassesByMod,
    getJobTitlesByMod,
    getAcademicModsByMod,
    resetSalaryModRelationStatus,
    saveClassesForMod,
    saveJobTitlesForMod,
    saveAcademicModsForMod
} from '../../../features/salary-modifications/relation/SalaryModRelationSlice.js';
import useToast from '../../../components/hooks/useToast.jsx';

export default function EditSalaryMod({ modType }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const numericId = Number(id);
    const { notifySuccess, notifyError } = useToast();

    const { oneSalaryMod, loading: infoLoading } = useSelector(state => state.salaryMod);
    const {
        RelationClasses,
        RelationJobTitles,
        RelationAcademicMods,
        savingClasses,
        savingJobs,
        savingAcademics,
        errors
    } = useSelector(state => state.salaryModRelations);

    const { classes = [] } = useSelector(state => state.classes);
    const { jobTitles = [] } = useSelector(state => state.jobTitles);
    const { aq = [] } = useSelector(state => state.qualifications);


    const [form, setForm] = useState({ name: '', cal_type: '', value: '' });
    const [selectedClasses, setSelectedClasses] = useState([]);
    const [selectedJobs, setSelectedJobs] = useState([]);
    const [selectedAcademics, setSelectedAcademics] = useState([]);
    const [formErrors, setFormErrors] = useState({
        name: false,
        cal_type: false,
        value: false
    });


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
                cal_type: oneSalaryMod.cal_type || '',
                value: oneSalaryMod.value ? oneSalaryMod.value.toString() : ''
            });
        }
    }, [oneSalaryMod]);


    useEffect(() => {
        if (RelationClasses.length > 0) setSelectedClasses(RelationClasses.map(c => c.id));
        if (RelationJobTitles.length > 0) setSelectedJobs(RelationJobTitles.map(j => j.id));
        if (RelationAcademicMods.length > 0) setSelectedAcademics(RelationAcademicMods.map(a => a.id));
    }, [RelationClasses, RelationJobTitles, RelationAcademicMods]);


    const getModTypeName = () => modType === 'allowance' ? 'مستحق' : 'خصم';
    const isSavingRelations = savingClasses || savingJobs || savingAcademics;
    const hasRelationErrors = errors.classes || errors.jobs || errors.academics;

    const validateForm = () => {
        const newErrors = {
            name: !form.name.trim(),
            cal_type: !form.cal_type,
            value: isNaN(form.value) || form.value === '' || Number(form.value) <= 0
        };
        setFormErrors(newErrors);
        return !Object.values(newErrors).some(Boolean);
    };

    const toggleSelect = (id, setter) => {
        setter(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const toggleSelectAll = (allItems, selectedItems, setSelected) => {
        setSelected(selectedItems.length === allItems.length ? [] : allItems.map(item => item.id));
    };


    const handleInfoSubmit = async () => {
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
        }
    };

    const handleRelationsSubmit = async () => {
        let hasError = false;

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


    const renderRelationSection = (title, icon, items, selectedItems, setSelected, saving) => (
        <div className="edit-salary-mod-card edit-salary-mod-relation-card">
            <div className="edit-salary-mod-card-header">
                <h5 className="edit-salary-mod-card-title">
                    <span className="edit-salary-mod-icon">{icon}</span> {title}
                </h5>
                <button
                    className="edit-salary-mod-select-all-btn"
                    onClick={() => toggleSelectAll(items, selectedItems, setSelected)}
                    disabled={isSavingRelations}
                >
                    {selectedItems.length === items.length ? "إلغاء التحديد" : "تحديد الكل"}
                </button>
            </div>
            <div className="edit-salary-mod-card-body">
                <div className="edit-salary-mod-relation-items">
                    {items.map(item => (
                        <div key={item.id} className="edit-salary-mod-relation-item">
                            <label className="edit-salary-mod-checkbox-label">
                                <input
                                    type="checkbox"
                                    checked={selectedItems.includes(item.id)}
                                    onChange={() => toggleSelect(item.id, setSelected)}
                                    disabled={isSavingRelations}
                                    className="edit-salary-mod-checkbox-input"
                                />
                                <span className="edit-salary-mod-checkbox-custom"></span>
                                <span className="edit-salary-mod-checkbox-text">
                                    {item.name}
                                    {saving && selectedItems.includes(item.id) && (
                                        <span className="edit-salary-mod-relation-spinner"></span>
                                    )}
                                </span>
                            </label>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    return (
        <div className="edit-salary-mod-container">
            {/* Header */}
            <div className="edit-salary-mod-header-card">
                <div className="edit-salary-mod-card-body">
                    <h2 className={`edit-salary-mod-title ${modType === 'allowance' ? 'edit-salary-mod-primary' : 'edit-salary-mod-danger'}`}>
                        <FaEdit className="edit-salary-mod-icon" />
                        تعديل {getModTypeName()}
                    </h2>
                </div>
            </div>


            <div className="edit-salary-mod-card">
                <div className="edit-salary-mod-card-header">
                    <FaLink className="edit-salary-mod-icon" />
                    <h5 className="edit-salary-mod-card-title">المعلومات الأساسية</h5>
                </div>
                <div className="edit-salary-mod-card-body">
                    <div className="edit-salary-mod-form-row">
                        <div className="edit-salary-mod-form-group">
                            <label className="edit-salary-mod-label">الاسم</label>
                            <input
                                type="text"
                                value={form.name}
                                disabled
                                className={`edit-salary-mod-input ${formErrors.name ? 'edit-salary-mod-input-error' : ''}`}
                            />
                            {formErrors.name && (
                                <div className="edit-salary-mod-error-message">هذا الحقل مطلوب</div>
                            )}
                        </div>

                        <div className="edit-salary-mod-form-group">
                            <label className="edit-salary-mod-label">نوع الحساب</label>
                            <select
                                value={form.cal_type}
                                onChange={e => setForm(f => ({ ...f, cal_type: e.target.value }))}
                                className={`edit-salary-mod-select ${formErrors.cal_type ? 'edit-salary-mod-input-error' : ''}`}
                            >
                                <option value="">اختر النوع</option>
                                <option value="fixed">قيمة ثابتة</option>
                                <option value="ratio">نسبة مئوية</option>
                            </select>
                            {formErrors.cal_type && (
                                <div className="edit-salary-mod-error-message">هذا الحقل مطلوب</div>
                            )}
                        </div>

                        <div className="edit-salary-mod-form-group">
                            <label className="edit-salary-mod-label">القيمة</label>
                            <input
                                type="number"
                                value={form.value}
                                onChange={e => setForm(f => ({ ...f, value: e.target.value }))}
                                className={`edit-salary-mod-input ${formErrors.value ? 'edit-salary-mod-input-error' : ''}`}
                            />
                            {formErrors.value && (
                                <div className="edit-salary-mod-error-message">القيمة يجب أن تكون أكبر من الصفر</div>
                            )}
                        </div>
                    </div>

                    <div className="edit-salary-mod-form-actions">
                        <button
                            className="edit-salary-mod-btn edit-salary-mod-btn-primary"
                            onClick={handleInfoSubmit}
                            disabled={infoLoading}
                        >
                            {infoLoading ? (
                                <>
                                    <span className="edit-salary-mod-btn-spinner"></span>
                                    جاري التحديث...
                                </>
                            ) : (
                                <>
                                    <FaSave className="edit-salary-mod-icon" />
                                    تحديث المعلومات
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Relation Errors */}
            {hasRelationErrors && (
                <div className="edit-salary-mod-alert-warning">
                    <div className="edit-salary-mod-alert-heading">خطأ في العلاقات</div>
                    {errors.classes && <div className="edit-salary-mod-alert-message">خطأ في الفئات: {errors.classes}</div>}
                    {errors.jobs && <div className="edit-salary-mod-alert-message">خطأ في المسميات: {errors.jobs}</div>}
                    {errors.academics && <div className="edit-salary-mod-alert-message">خطأ في المؤهلات: {errors.academics}</div>}
                </div>
            )}


            {renderRelationSection("الفئات", <FaLayerGroup />, classes, selectedClasses, setSelectedClasses, savingClasses)}
            {renderRelationSection("المسميات الوظيفية", <FaBriefcase />, jobTitles, selectedJobs, setSelectedJobs, savingJobs)}
            {renderRelationSection("المؤهلات الأكاديمية", <FaGraduationCap />, aq, selectedAcademics, setSelectedAcademics, savingAcademics)}


            <div className="edit-salary-mod-card">
                <div className="edit-salary-mod-card-body">
                    <div className="edit-salary-mod-actions">
                        <button
                            className="edit-salary-mod-btn edit-salary-mod-btn-outline-danger"
                            onClick={() => navigate(-1)}
                            disabled={isSavingRelations || infoLoading}
                        >
                            <FaTimes className="edit-salary-mod-icon" />
                            إلغاء
                        </button>

                        <button
                            className="edit-salary-mod-btn edit-salary-mod-btn-success"
                            onClick={handleRelationsSubmit}
                            disabled={isSavingRelations}
                        >
                            {isSavingRelations ? (
                                <>
                                    <span className="edit-salary-mod-btn-spinner"></span>
                                    جاري تحديث العلاقات...
                                </>
                            ) : (
                                <>
                                    <FaCheck className="edit-salary-mod-icon" />
                                    تحديث العلاقات
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
