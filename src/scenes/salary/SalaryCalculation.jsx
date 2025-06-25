import React, {useEffect, useMemo, useState} from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    calculateSalariesByClass,
    calculateSalariesByJobTitle,
    calculateSalariesByEmployees
} from '../../features/salary/salarySlice';
import './SalaryCalculation.css';
import {getClasses} from "../../features/classes/ClassSlice.js";
import {getJobs} from "../../features/job title/jobTitlesSlice.js";
import {getAcademicModsByMod} from "../../features/salary-modifications/relation/SalaryModRelationSlice.js";
import {getAQ} from "../../features/academic qualifications/aqSlice.js";
import useToast from '../../components/hooks/useToast';

export default function SalaryCalculation() {
    const dispatch = useDispatch();
    const { notifySuccess, notifyError, notifyInfo } = useToast();

    const { classes } = useSelector(state => state.classes);
    const { jobTitles } = useSelector(state => state.jobTitles);
    const { aq: qualifications } = useSelector(state => state.qualifications);
    const { list = [], status, error } = useSelector(state => state.salary);

    const [selectedClasses, setSelectedClasses] = useState([]);
    const [selectedJobTitles, setSelectedJobTitles] = useState([]);
    const [selectedQualifications, setSelectedQualifications] = useState([]);
    const [calculationType, setCalculationType] = useState('classes');

    useEffect(() => {
        dispatch(getClasses());
        dispatch(getJobs());
        dispatch(getAQ());
    }, [dispatch]);

    const handleSelectionChange = (setter) => (e) => {
        const { options } = e.target;
        const values = Array.from(options)
            .filter(opt => opt.selected)
            .map(opt => opt.value);
        setter(values);
    };

    const validateSelection = () => {
        switch (calculationType) {
            case 'classes':
                if (selectedClasses.length === 0) {
                    notifyError('يرجى اختيار فئة واحدة على الأقل');
                    return false;
                }
                return true;

            case 'jobs':
                if (selectedJobTitles.length === 0) {
                    notifyError('يرجى اختيار وظيفة واحدة على الأقل');
                    return false;
                }
                return true;

            case 'employees':
                if (selectedQualifications.length === 0) {
                    notifyError('يرجى اختيار مؤهل واحد على الأقل');
                    return false;
                }
                return true;

            default:
                return false;
        }
    };

    const handleCalculate = async () => {
        if (!validateSelection()) return;

        notifyInfo('جاري احتساب الرواتب، الرجاء الانتظار...');

        try {
            switch (calculationType) {
                case 'classes':
                    await dispatch(calculateSalariesByClass(selectedClasses));
                    break;

                case 'jobs':
                    await dispatch(calculateSalariesByJobTitle(selectedJobTitles));
                    break;

                case 'employees':
                    await dispatch(calculateSalariesByEmployees(selectedQualifications));
                    break;

                default:
                    notifyError('نوع الاحتساب غير معروف');
                    return;
            }
            notifySuccess('تم احتساب الرواتب بنجاح!');
        } catch (err) {
            notifyError(`حدث خطأ أثناء الاحتساب: ${err.message || 'يرجى المحاولة مرة أخرى'}`);
        }
    };

    const totalSalaries = useMemo(() => {
        return Array.isArray(list) ? list.reduce((sum, i) => sum + (i.final_value || 0), 0) : 0;
    }, [list]);

    // تحسين دالة تنسيق الأرقام للتعامل مع القيم غير المعرّفة
    const formatNumber = (num) => {
        // إذا كانت القيمة غير رقمية، نعيد 0
        if (typeof num !== 'number' || isNaN(num)) {
            return '0';
        }
        return num.toLocaleString('ar-SY');
    };

    const employeeCount = list.length;

    return (
        <div className="salary-calc-container">
            <div className="salary-calc-header">
                <h2 className="salary-calc-title">احتساب الرواتب</h2>
                <p className="salary-calc-subtitle">اختر طريقة الاحتساب ثم حدد العناصر المطلوبة</p>
            </div>

            <div className="salary-calc-type-selector">
                <div className="type-selector-row">
                    <button
                        className={`type-btn ${calculationType === 'classes' ? 'active' : ''}`}
                        onClick={() => setCalculationType('classes')}
                    >
                        احتساب حسب الفئات
                    </button>
                    <button
                        className={`type-btn ${calculationType === 'jobs' ? 'active' : ''}`}
                        onClick={() => setCalculationType('jobs')}
                    >
                        احتساب حسب الوظائف
                    </button>
                    <button
                        className={`type-btn ${calculationType === 'employees' ? 'active' : ''}`}
                        onClick={() => setCalculationType('employees')}
                    >
                        احتساب حسب الموظفين
                    </button>
                </div>
            </div>

            <div className="salary-calc-selectors">
                {calculationType === 'classes' && (
                    <div className="salary-calc-selector">
                        <div className="selector-header">
                            <label className="salary-calc-label">الفئات:</label>
                            <span className="selection-hint">(اضغط Ctrl/Command لتحديد أكثر من فئة)</span>
                        </div>
                        <select
                            multiple
                            value={selectedClasses}
                            onChange={handleSelectionChange(setSelectedClasses)}
                            className="salary-calc-select"
                        >
                            {classes.map(cls => (
                                <option key={cls.id} value={cls.id}>الفئة {cls.name || cls.id}</option>
                            ))}
                        </select>
                        <div className="selected-count">
                            <span>المحدد: {selectedClasses.length}</span>
                            {selectedClasses.length > 0 && (
                                <button
                                    className="clear-selection-btn"
                                    onClick={() => setSelectedClasses([])}
                                >
                                    مسح التحديد
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {calculationType === 'jobs' && (
                    <div className="salary-calc-selector">
                        <div className="selector-header">
                            <label className="salary-calc-label">الوظائف:</label>
                            <span className="selection-hint">(اضغط Ctrl/Command لتحديد أكثر من وظيفة)</span>
                        </div>
                        <select
                            multiple
                            value={selectedJobTitles}
                            onChange={handleSelectionChange(setSelectedJobTitles)}
                            className="salary-calc-select"
                        >
                            {jobTitles.map(job => (
                                <option key={job.id} value={job.id}>{job.name || job.id}</option>
                            ))}
                        </select>
                        <div className="selected-count">
                            <span>المحدد: {selectedJobTitles.length}</span>
                            {selectedJobTitles.length > 0 && (
                                <button
                                    className="clear-selection-btn"
                                    onClick={() => setSelectedJobTitles([])}
                                >
                                    مسح التحديد
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {calculationType === 'employees' && (
                    <div className="salary-calc-selector">
                        <div className="selector-header">
                            <label className="salary-calc-label">المؤهلات:</label>
                            <span className="selection-hint">(اضغط Ctrl/Command لتحديد أكثر من مؤهل)</span>
                        </div>
                        <select
                            multiple
                            value={selectedQualifications}
                            onChange={handleSelectionChange(setSelectedQualifications)}
                            className="salary-calc-select"
                        >
                            {qualifications.map(q => (
                                <option key={q.id} value={q.id}>{q.name || q.id}</option>
                            ))}
                        </select>
                        <div className="selected-count">
                            <span>المحدد: {selectedQualifications.length}</span>
                            {selectedQualifications.length > 0 && (
                                <button
                                    className="clear-selection-btn"
                                    onClick={() => setSelectedQualifications([])}
                                >
                                    مسح التحديد
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>

            <div className="salary-calc-action-bar">
                <button
                    className="salary-calc-calculate-btn"
                    onClick={handleCalculate}
                    disabled={status === 'loading'}
                >
                    {status === 'loading' ? (
                        <div className="loading-spinner-btn">
                            <div className="spinner"></div>
                            <span>جاري الاحتساب...</span>
                        </div>
                    ) : (
                        'احتساب الرواتب'
                    )}
                </button>

                <button
                    className="salary-calc-reset-btn"
                    onClick={() => {
                        setSelectedClasses([]);
                        setSelectedJobTitles([]);
                        setSelectedQualifications([]);
                        notifyInfo('تم مسح جميع التحديدات');
                    }}
                >
                    مسح الكل
                </button>
            </div>

            <div className="salary-calc-results-summary">
                <div className="salary-calc-summary-item">
                    <span className="salary-calc-summary-label">عدد الموظفين المحتسبة رواتبهم:</span>
                    <span className="salary-calc-summary-value">
                        {formatNumber(employeeCount)}
                    </span>
                </div>
                <div className="salary-calc-summary-item">
                    <span className="salary-calc-summary-label">إجمالي الرواتب:</span>
                    <span className="salary-calc-summary-value">
                        {formatNumber(totalSalaries)} SYP
                    </span>
                </div>
            </div>

        </div>
    );
}
