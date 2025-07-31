import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    FaFileInvoiceDollar,
    FaLayerGroup,
    FaBriefcase,
    FaGraduationCap,
    FaArrowLeft,
    FaEdit
} from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import {
    getOneSalaryMod,
    resetStatus
} from '../../../features/salary-modifications/CRUD/SalaryModSlice.js';
import {
    getClassesByMod,
    getJobTitlesByMod,
    getAcademicModsByMod,
    resetSalaryModRelationStatus
} from '../../../features/salary-modifications/relation/SalaryModRelationSlice.js';

import './SalaryModView.css';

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
        const Id = Number.parseInt(id);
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

    const getModTypeBadge = () => modType === 'allowance' ?
        <span className="view-salaty-mod-badge view-salaty-mod-badge-success">مستحق</span> :
        <span className="view-salaty-mod-badge view-salaty-mod-badge-danger">خصم</span>;

    return (
        <div className="view-salaty-mod-container">
            {loading ? (
                <div className="view-salaty-mod-spinner-container">
                    <div className="view-salaty-mod-spinner"></div>
                </div>
            ) : oneSalaryMod && (
                <>
                    {/* Header Card */}
                    <div className="view-salaty-mod-header-card">
                        <div className="view-salaty-mod-card-body">
                            <h2 className="view-salaty-mod-header-title">
                                <FaFileInvoiceDollar className="view-salaty-mod-icon me-2" />
                                عرض {getModTypeName()}

                            </h2>
                        </div>
                    </div>

                    {/* Basic Information Card */}
                    <div className="view-salaty-mod-info-card">
                        <div className="view-salaty-mod-card-header">
                            <h5 className="view-salaty-mod-card-title">المعلومات الأساسية</h5>
                        </div>
                        <div className="view-salaty-mod-card-body">
                            <div className="view-salaty-mod-row">
                                <div className="view-salaty-mod-col">
                                    <div className="view-salaty-mod-info-item">
                                        <h6 className="view-salaty-mod-info-label">الاسم</h6>
                                        <p className="view-salaty-mod-info-value">{oneSalaryMod.name || '—'}</p>
                                    </div>
                                </div>
                                <div className="view-salaty-mod-col">
                                    <div className="view-salaty-mod-info-item">
                                        <h6 className="view-salaty-mod-info-label">نوع الحساب</h6>
                                        <p className="view-salaty-mod-info-value">{getCalType(oneSalaryMod.cal_type)}</p>
                                    </div>
                                </div>
                                <div className="view-salaty-mod-col">
                                    <div className="view-salaty-mod-info-item">
                                        <h6 className="view-salaty-mod-info-label">القيمة</h6>
                                        <p className="view-salaty-mod-info-value">
                                            {oneSalaryMod.cal_type === 'ratio' ?
                                                `${oneSalaryMod.value}%` :
                                                oneSalaryMod.value}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Classes Card */}
                    <div className="view-salaty-mod-info-card">
                        <div className="view-salaty-mod-card-header">
                            <FaLayerGroup className="view-salaty-mod-icon me-2" />
                            <h5 className="view-salaty-mod-card-title">الفئات</h5>
                        </div>
                        <div className="view-salaty-mod-card-body">
                            {safeRelationClasses.length > 0 ? (
                                <div className="view-salaty-mod-badge-container">
                                    {safeRelationClasses.map(c => (
                                        <span key={c.id} className="view-salaty-mod-badge view-salaty-mod-badge-info">
                                            {c.name}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="view-salaty-mod-no-data">لا توجد فئات مرتبطة</p>
                            )}
                        </div>
                    </div>

                    {/* Job Titles Card */}
                    <div className="view-salaty-mod-info-card">
                        <div className="view-salaty-mod-card-header">
                            <FaBriefcase className="view-salaty-mod-icon me-2" />
                            <h5 className="view-salaty-mod-card-title">المسميات الوظيفية</h5>
                        </div>
                        <div className="view-salaty-mod-card-body">
                            {safeRelationJobTitles.length > 0 ? (
                                <div className="view-salaty-mod-badge-container">
                                    {safeRelationJobTitles.map(j => (
                                        <span key={j.id} className="view-salaty-mod-badge view-salaty-mod-badge-warning">
                                            {j.name}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="view-salaty-mod-no-data">لا توجد مسميات وظيفية مرتبطة</p>
                            )}
                        </div>
                    </div>

                    {/* Academic Qualifications Card */}
                    <div className="view-salaty-mod-info-card">
                        <div className="view-salaty-mod-card-header">
                            <FaGraduationCap className="view-salaty-mod-icon me-2" />
                            <h5 className="view-salaty-mod-card-title">المؤهلات الأكاديمية</h5>
                        </div>
                        <div className="view-salaty-mod-card-body">
                            {safeRelationAcademicMods.length > 0 ? (
                                <div className="view-salaty-mod-badge-container">
                                    {safeRelationAcademicMods.map(a => (
                                        <span key={a.id} className="view-salaty-mod-badge view-salaty-mod-badge-primary">
                                            {a.name}
                                        </span>
                                    ))}
                                </div>
                            ) : (
                                <p className="view-salaty-mod-no-data">لا توجد مؤهلات أكاديمية مرتبطة</p>
                            )}
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="view-salaty-mod-action-buttons">
                        <button
                            className="view-salaty-mod-btn view-salaty-mod-btn-outline-secondary"
                            onClick={() => navigate(`/${modType}s`)}
                        >
                            <FaArrowLeft className="view-salaty-mod-icon me-2" />
                            عودة
                        </button>
                        <button
                            className="view-salaty-mod-btn view-salaty-mod-btn-primary"
                            onClick={() => navigate(`/${modType}s/edit/${id}`)}
                        >
                            <FaEdit className="view-salaty-mod-icon me-2" />
                            تعديل
                        </button>
                    </div>
                </>
            )}

            {error && (
                <div className="view-salaty-mod-alert">
                    {error}
                </div>
            )}
        </div>
    );
}
