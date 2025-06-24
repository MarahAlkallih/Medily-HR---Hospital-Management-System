// SalaryModForm.jsx - نسخة بدون MUI بالكامل
import React, {useEffect, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {
    addSalaryMod,
    editSalaryMod,
    getOneSalaryMod,
    resetStatus
} from '../../features/salary-modifications/CRUD/SalaryModSlice';
import {
    getAcademicModsByMod,
    getClassesByMod,
    getJobTitlesByMod,
    resetSalaryModRelationStatus,
    saveAcademicModsForMod,
    saveClassesForMod,
    saveJobTitlesForMod
} from '../../features/salary-modifications/relation/SalaryModRelationSlice';
import {useNavigate, useParams} from 'react-router-dom';
import './SalaryModForm.css';
import {getClasses} from "../../features/classes/ClassSlice.js";
import {getJobs} from "../../features/job title/jobTitlesSlice.js";
import {getAQ} from "../../features/academic qualifications/aqSlice.js";

export default function SalaryModForm({ modType }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);

    const { oneSalaryMod, loading, error } = useSelector(state => state.salaryMod);
    const { RelationClasses, RelationJobTitles, RelationAcademicMods } = useSelector(state => state.salaryModRelations);
    const {classes} = useSelector(state => state.classes);
    const {jobTitles} = useSelector(state => state.jobTitles);
    const {aq} = useSelector(state => state.qualifications);
    const [errors, setErrors] = useState({ name: false, cal_type: false, value: false });
    const [form, setForm] = useState({ name: '', description: '', cal_type: '', value: '' });
    const [submitError, setSubmitError] = useState('');
    const [selectedClasses, setSelectedClasses] = useState([]);
    const [selectedJobs, setSelectedJobs] = useState([]);
    const [selectedAcademics, setSelectedAcademics] = useState([]);

    useEffect(() => {
        if (isEdit) {
            dispatch(getOneSalaryMod(id));
            dispatch(getClassesByMod(id));
            dispatch(getJobTitlesByMod(id));
            dispatch(getAcademicModsByMod(id));
        }
        dispatch(getClasses())
        dispatch(getJobs())
        dispatch(getAQ())
        console.log(classes,aq,jobTitles)
        return () => {
            dispatch(resetStatus());
            dispatch(resetSalaryModRelationStatus());
            setSelectedJobs([]);
            setSelectedAcademics([]);
            setSelectedClasses([]);
        };
    }, [dispatch, id]);

    useEffect(() => {
        if (isEdit && oneSalaryMod) {
            setForm({
                name: oneSalaryMod.name || '',
                description: oneSalaryMod.description || '',
                cal_type: oneSalaryMod.cal_type || '',
                value: oneSalaryMod.value || ''
            });
        }
    }, [oneSalaryMod, isEdit]);

    useEffect(() => {
        if (!isEdit) {
            setForm({ name: '', description: '', cal_type: '', value: '' });
            setSelectedJobs([]);
            setSelectedClasses([]);
            setSelectedAcademics([]);
            dispatch(resetSalaryModRelationStatus());
        }
    }, [id, isEdit]);

    useEffect(() => {
        if (RelationClasses.length > 0 && classes.length > 0) {
            const classIds = RelationClasses.map(c => c.id);
            setSelectedClasses(classIds);
        }

        if (RelationJobTitles.length > 0 && jobTitles.length > 0) {
            const jobIds = RelationJobTitles.map(j => j.id);
            setSelectedJobs(jobIds);
        }

        if (RelationAcademicMods.length > 0 && aq.length > 0) {
            const academicIds = RelationAcademicMods.map(a => a.id);
            setSelectedAcademics(academicIds);
        }
    }, [RelationClasses, RelationJobTitles, RelationAcademicMods, classes, jobTitles, aq]);

    const validateForm = () => {
        const newErrors = {
            name: !form.name.trim(),
            cal_type: !form.cal_type,
            value: isNaN(form.value) || form.value === '' || Number(form.value) <= 0
        };
        setErrors(newErrors);
        return !Object.values(newErrors).some(Boolean);
    };

    const handleSubmit = async () => {
        setSubmitError('');
        if (!validateForm()) {
            setSubmitError('الرجاء تعبئة الحقول المطلوبة بشكل صحيح');
            return;
        }

        try {
            let payload;
            const data = { ...form, value: Number(form.value), mod_type: modType };

            if (isEdit) {
                payload = { id, ...data };
                await dispatch(editSalaryMod(payload)).unwrap();
            } else {
                payload = await dispatch(addSalaryMod(data)).unwrap();
            }

            await dispatch(saveClassesForMod({ salaryModId: payload.id, ids: selectedClasses }));
            await dispatch(saveJobTitlesForMod({ salaryModId: payload.id, ids: selectedJobs }));
            await dispatch(saveAcademicModsForMod({ salaryModId: payload.id, ids: selectedAcademics }));

            navigate(`/${modType}s`);
        } catch (error) {
            setSubmitError('حدث خطأ أثناء الحفظ. الرجاء المحاولة مرة أخرى');
        }
    };

    const toggleSelect = (id, setter) => {
        setter(prev => prev.includes(id)
            ? prev.filter(x => x !== id)
            : [...prev, id]
        );
    };

    const toggleSelectAll = (allItems, selectedItems, setSelected) => {
        if (selectedItems.length === allItems.length) {
            setSelected([]);
        } else {
            const allIds = allItems.map(item => item.id);
            setSelected(allIds);
        }
    };



    const getModTypeName = () => modType === 'allowance' ? 'مستحق' : 'خصم';

    return (
        <div className="salary-mod-form-container">
            <h2 className={`salary-mod-form-header ${modType === 'allowance' ? 'allowance-title' : 'deduction-title'}`}>
                {isEdit ? 'تعديل' : 'إضافة'} {getModTypeName()}
            </h2>


            <div className="form-container">
                <h3 className="section-title-form">المعلومات الأساسية</h3>
                <div className="form-grid">
                    <div className="form-field">
                        <label>الاسم</label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                            required
                            className={errors.name ? 'input-error' : ''}
                        />
                        {errors.name && <p className="form-error">هذا الحقل مطلوب</p>}
                    </div>

                    <div className="form-select-field">
                        <label>نوع الحساب</label>
                        <div className={`select-wrapper ${errors.cal_type ? 'error' : ''}`}>
                            <select
                                value={form.cal_type}
                                onChange={e => setForm(f => ({ ...f, cal_type: e.target.value }))}
                            >
                                <option value="">_ اختر _</option>
                                <option value="fixed">قيمة ثابتة</option>
                                <option value="ratio">نسبة مئوية</option>
                            </select>
                        </div>
                        {errors.cal_type && <p className="form-error">الرجاء اختيار نوع الحساب</p>}
                    </div>

                    <div className="form-field">
                        <label>القيمة</label>
                        <input
                            type="number"
                            value={form.value}
                            onChange={e => setForm(f => ({ ...f, value: e.target.value }))}
                            required
                            className={errors.value ? 'input-error' : ''}
                        />
                        {errors.value && <p className="form-error">القيمة يجب أن تكون رقماً أكبر من الصفر</p>}
                    </div>
                </div>
            </div>

            <div className="form-container">
                <h3 className="section-title">
                    الفئات
                    <button
                        type="button"
                        className="select-all-button"
                        onClick={() => toggleSelectAll(classes, selectedClasses, setSelectedClasses)}
                    >
                        {selectedClasses.length === classes.length ? "إلغاء التحديد" : "تحديد الكل"}
                    </button>
                </h3>
                <div className="checkbox-section">
                    {classes.map(c => (
                        <label key={c.id} className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={selectedClasses.includes(c.id)}
                                onChange={() => toggleSelect(c.id, setSelectedClasses)}
                            />
                            {c.name}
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
                    >
                        {selectedJobs.length === jobTitles.length ? "إلغاء التحديد" : "تحديد الكل"}
                    </button>
                </h3>
                <div className="checkbox-section">
                    {jobTitles.map(j => (
                        <label key={j.id} className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={selectedJobs.includes(j.id)}
                                onChange={() => toggleSelect(j.id, setSelectedJobs)}
                            />
                            {j.name}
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
                    >
                        {selectedAcademics.length === aq.length ? "إلغاء التحديد" : "تحديد الكل"}
                    </button>
                </h3>
                <div className="checkbox-section">
                    {aq?.map(a => (
                        <label key={a.id} className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={selectedAcademics.includes(a.id)}
                                onChange={() => toggleSelect(a.id, setSelectedAcademics)}
                            />
                            {a.name}
                        </label>
                    ))}
                </div>
            </div>


            <div className="salary-form-actions">
                <button className="cancel-form" onClick={() => navigate(`/${modType}s`)}>إلغاء</button>
                <button className="submit-button" onClick={handleSubmit} disabled={loading}>
                    {isEdit ? 'حفظ التعديلات' : 'إنشاء'}
                </button>
            </div>
            {submitError && <div className="error-alert">{submitError}</div>}
            {error && <div className="error-alert">{error}</div>}
        </div>
    );
}
