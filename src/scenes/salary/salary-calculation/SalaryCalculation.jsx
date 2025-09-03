import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    calculateSalariesByClass,
    calculateSalariesByJobTitle,
    calculateSalariesByEmployees,
    calculateSalariesByAcademicQualifications
} from '../../../features/salary/salarySlice.js';
import './SalaryCalculation.css';
import { getClasses } from "../../../features/classes/ClassSlice.js";
import { getJobs } from "../../../features/job title/jobTitlesSlice.js";
import { getAcademicModsByMod } from "../../../features/salary-modifications/relation/SalaryModRelationSlice.js";
import { getAQ } from "../../../features/academic qualifications/aqSlice.js";
import { fetchEmp } from "../../../features/employees/EmpSlice.js";
import useToast from '../../../components/hooks/useToast.jsx';

export default function SalaryCalculation() {
    const dispatch = useDispatch();
    const { notifySuccess, notifyError, notifyInfo } = useToast();

    const { classes } = useSelector(state => state.classes);
    const { jobTitles } = useSelector(state => state.jobTitles);
    const { aq: qualifications } = useSelector(state => state.qualifications);
    const { data: employees } = useSelector(state => state.employees);
    const {
        list = [],
        status,
        error,
        salaryCount,
        totalSalaries
    } = useSelector(state => state.salary);

    const [selectedClasses, setSelectedClasses] = useState([]);
    const [selectedJobTitles, setSelectedJobTitles] = useState([]);
    const [selectedQualifications, setSelectedQualifications] = useState([]);
    const [selectedEmployees, setSelectedEmployees] = useState([]);
    const [calculationType, setCalculationType] = useState('classes');
    const [recalculate, setRecalculate] = useState(false); // حالة إعادة الاحتساب

    useEffect(() => {
        dispatch(getClasses());
        dispatch(getJobs());
        dispatch(getAQ());
        dispatch(fetchEmp({ page: 1, limit: 1000 }));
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

            case 'aqs':
                if (selectedQualifications.length === 0) {
                    notifyError('يرجى اختيار مؤهل واحد على الأقل');
                    return false;
                }
                return true;

            case 'employees':
                if (selectedEmployees.length === 0) {
                    notifyError('يرجى اختيار موظف واحد على الأقل');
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
                    await dispatch(calculateSalariesByClass({
                        classIds: selectedClasses,
                        recalculate
                    }));
                    break;

                case 'jobs':
                    await dispatch(calculateSalariesByJobTitle({
                        jobTitleIds: selectedJobTitles,
                        recalculate
                    }));
                    break;

                case 'aqs':
                    await dispatch(calculateSalariesByAcademicQualifications({
                        aqIds: selectedQualifications,
                        recalculate
                    }));
                    break;

                case 'employees':
                    await dispatch(calculateSalariesByEmployees({
                        ids: selectedEmployees,
                        recalculate
                    }));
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

    const formatNumber = (num) => {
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
                <div className="salary-calc-type-selector-row">
                    <button
                        className={`salary-calc-type-btn ${calculationType === 'classes' ? 'active' : ''}`}
                        onClick={() => setCalculationType('classes')}
                    >
                        احتساب حسب الفئات
                    </button>
                    <button
                        className={`salary-calc-type-btn ${calculationType === 'jobs' ? 'active' : ''}`}
                        onClick={() => setCalculationType('jobs')}
                    >
                        احتساب حسب الوظائف
                    </button>
                    <button
                        className={`salary-calc-type-btn ${calculationType === 'aqs' ? 'active' : ''}`}
                        onClick={() => setCalculationType('aqs')}
                    >
                        احتساب حسب المؤهلات
                    </button>
                    <button
                        className={`salary-calc-type-btn ${calculationType === 'employees' ? 'active' : ''}`}
                        onClick={() => setCalculationType('employees')}
                    >
                        احتساب حسب الموظفين
                    </button>
                </div>
            </div>

            <div className="salary-calc-selectors">
                {calculationType === 'classes' && (
                    <div className="salary-calc-selector">
                        <div className="salary-calc-selector-header">
                            <label className="salary-calc-label">الفئات:</label>
                            <span className="salary-calc-selection-hint">(اضغط Ctrl/Command لتحديد أكثر من فئة)</span>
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
                        <div className="salary-calc-selected-count">
                            <span>المحدد: {selectedClasses.length}</span>
                            {selectedClasses.length > 0 && (
                                <button
                                    className="salary-calc-clear-selection-btn"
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
                        <div className="salary-calc-selector-header">
                            <label className="salary-calc-label">الوظائف:</label>
                            <span className="salary-calc-selection-hint">(اضغط Ctrl/Command لتحديد أكثر من وظيفة)</span>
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
                                    className="salary-calc-clear-selection-btn"
                                    onClick={() => setSelectedJobTitles([])}
                                >
                                    مسح التحديد
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {calculationType === 'aqs' && (
                    <div className="salary-calc-selector">
                        <div className="salary-calc-selector-header">
                            <label className="salary-calc-label">المؤهلات:</label>
                            <span className="salary-calc-selection-hint">(اضغط Ctrl/Command لتحديد أكثر من مؤهل)</span>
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
                        <div className="salary-calc-selected-count">
                            <span>المحدد: {selectedQualifications.length}</span>
                            {selectedQualifications.length > 0 && (
                                <button
                                    className="salary-calc-clear-selection-btn"
                                    onClick={() => setSelectedQualifications([])}
                                >
                                    مسح التحديد
                                </button>
                            )}
                        </div>
                    </div>
                )}

                {calculationType === 'employees' && (
                    <div className="salary-calc-selector">
                        <div className="salary-calc-selector-header">
                            <label className="salary-calc-label">الموظفون:</label>
                            <span className="salary-calc-selection-hint">(اضغط Ctrl/Command لتحديد أكثر من موظف)</span>
                        </div>
                        <select
                            multiple
                            value={selectedEmployees}
                            onChange={handleSelectionChange(setSelectedEmployees)}
                            className="salary-calc-select"
                        >
                            {employees.map(emp => (
                                <option key={emp.id} value={emp.id}>
                                    {emp.first_name} {emp.last_name} - {emp.employee_number || emp.id}
                                </option>
                            ))}
                        </select>
                        <div className="salary-calc-selected-count">
                            <span>المحدد: {selectedEmployees.length}</span>
                            {selectedEmployees.length > 0 && (
                                <button
                                    className="salary-calc-clear-selection-btn"
                                    onClick={() => setSelectedEmployees([])}
                                >
                                    مسح التحديد
                                </button>
                            )}
                        </div>
                    </div>
                )}
            </div>


            <div className="salary-calc-recalculate-option">
                <label className="salary-calc-recalculate-label">
                    <input
                        type="checkbox"
                        checked={recalculate}
                        onChange={(e) => setRecalculate(e.target.checked)}
                        className="salary-calc-recalculate-checkbox"
                    />
                    <span>إعادة احتساب الرواتب المحتسبة مسبقاً</span>
                </label>
                <p className="salary-calc-recalculate-hint">
                    عند تفعيل هذا الخيار، سيتم إعادة احتساب جميع الرواتب حتى لو كانت محتسبة مسبقاً
                </p>
            </div>

            <div className="salary-calc-action-bar">
                <button
                    className="salary-calc-calculate-btn"
                    onClick={handleCalculate}
                    disabled={status === 'loading'}
                >
                    {status === 'loading' ? (
                        <div className="salary-calc-loading-spinner-btn">
                            <div className="salary-calc-spinner"></div>
                            <span>جاري الاحتساب...</span>
                        </div>
                    ) : (
                        'احتساب الرواتب'
                    )}
                </button>
            </div>

            <div className="salary-calc-results-summary">
                <div className="salary-calc-summary-item">
                    <span className="salary-calc-summary-label">عدد الموظفين المحتسبة رواتبهم:</span>
                    <span className="salary-calc-summary-value">
                        {formatNumber(salaryCount)}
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
