import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    getOneSalaryMod,
    resetStatus
} from '../../features/salary-modifications/CRUD/SalaryModSlice';

import {
    getClassesByMod,
    getJobTitlesByMod,
    getAcademicModsByMod,
    resetSalaryModRelationStatus
} from '../../features/salary-modifications/relation/SalaryModRelationSlice';

import { useNavigate, useParams } from 'react-router-dom';
import './SalaryModForm.css';

export default function SalaryModView({ modType }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();

    const { oneSalaryMod, loading, error } = useSelector(state => state.salaryMod);
    const { RelationClasses, RelationJobTitles, RelationAcademicMods } = useSelector(state => state.salaryModRelations);
    const safeRelationClasses = Array.isArray(RelationClasses) ? RelationClasses : [];
    const safeRelationJobTitles = Array.isArray(RelationJobTitles) ? RelationJobTitles : [];
    const safeRelationAcademicMods = Array.isArray(RelationAcademicMods) ? RelationAcademicMods : [];

    useEffect(() => {
        const Id= Number.parseInt(id);
        dispatch(getOneSalaryMod(Id));
        dispatch(getClassesByMod(Id));
        dispatch(getJobTitlesByMod(Id));
        dispatch(getAcademicModsByMod(Id));

        return () => {
            dispatch(resetStatus());
            dispatch(resetSalaryModRelationStatus());
        };
    }, [dispatch, id]);

    const getCalType = (type) =>
        type === 'fixed' ? 'قيمة ثابتة' : type === 'ratio' ? 'نسبة مئوية' : 'غير معروف';

    const getModTypeName = () => modType === 'allowance' ? 'مستحق' : 'خصم';

    return (
        <div className="salary-mod-form-container">
            <h2 className={`salary-mod-form-header ${modType === 'allowance' ? 'allowance-title' : 'deduction-title'}`}>
                عرض {getModTypeName()}
            </h2>

            {loading ? <p>جاري التحميل...</p> : oneSalaryMod && (
                <>
                    <div className="form-container">
                        <h3 className="section-title-form">المعلومات الأساسية</h3>
                        <div className="form-grid">
                            <div className="form-field">
                                <label>الاسم</label>
                                <p className="readonly-field">{oneSalaryMod.name || '—'}</p>
                            </div>

                            <div className="form-field">
                                <label>نوع الحساب</label>
                                <p className="readonly-field">{getCalType(oneSalaryMod.cal_type)}</p>
                            </div>

                            <div className="form-field">
                                <label>القيمة</label>
                                <p className="readonly-field">
                                    {oneSalaryMod.cal_type === 'ratio' ? `${oneSalaryMod.value}%` : oneSalaryMod.value}
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="form-container">
                        <h3 className="section-title">الفئات</h3>
                        <div className="readonly-list">
                            {safeRelationClasses.map(c => <span key={c.id}>{c.name}</span>)}
                            {safeRelationClasses.length === 0 && <span>لا توجد فئات</span>}
                        </div>
                    </div>

                    <div className="form-container">
                        <h3 className="section-title">المسميات الوظيفية</h3>
                        <div className="readonly-list">
                            {safeRelationJobTitles.map(j => <span key={j.id}>{j.name}</span>)}
                            {safeRelationJobTitles.length === 0 && <span>لا توجد مسميات</span>}
                        </div>
                    </div>

                    <div className="form-container">
                        <h3 className="section-title">المؤهلات الأكاديمية</h3>
                        <div className="readonly-list">
                            {safeRelationAcademicMods.map(a => <span key={a.id}>{a.name}</span>)}
                            {safeRelationAcademicMods.length === 0 && <span>لا توجد مسميات</span>}

                        </div>
                    </div>

                    <div className="salary-form-actions">
                        <button className="cancel-form" onClick={() => navigate(`/${modType}s`)}>
                            عودة
                        </button>
                        <button className="submit-button" onClick={() => navigate(`/${modType}s/edit/${id}`)}>
                            تعديل
                        </button>
                    </div>

                    {error && <div className="error-alert">{error}</div>}
                </>
            )}
        </div>
    );
}
