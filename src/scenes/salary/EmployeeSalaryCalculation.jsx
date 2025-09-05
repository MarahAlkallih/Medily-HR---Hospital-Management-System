import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {calculateSalariesByEmployees} from '../../features/salary/salarySlice.js';
import {fetchEmp, setItemsPerPage, setPage} from '../../features/employees/EmpSlice.js';
import useToast from '../../components/hooks/useToast.jsx';
import './EmployeeSalaryCalculation.css';

export default function EmployeeSalaryCalculation() {
    const dispatch = useDispatch();
    const {notifySuccess, notifyError, notifyInfo} = useToast();
    const [recalculate, setRecalculate] = useState(false);

    const {
        data: allEmployeesData,
        loading: employeesLoading,
        total: totalEmployees,
        pagination: {
            currentPage,
            totalPages,
            itemsPerPage
        }
    } = useSelector(state => state.employees);

    const {
        list = [],
        status,
        error,
        salaryCount,
        totalSalaries
    } = useSelector(state => state.salary);

    const [selectedEmployees, setSelectedEmployees] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [calculationError, setCalculationError] = useState(null);
    const [isCalculating, setIsCalculating] = useState(false);
    const [isFetchingAll, setIsFetchingAll] = useState(false);

    useEffect(() => {
        dispatch(fetchEmp({page: currentPage, limit: itemsPerPage}));
    }, [dispatch, currentPage, itemsPerPage]);

    const filteredEmployees = useMemo(() => {
        if (!allEmployeesData || allEmployeesData.length === 0) return [];

        const term = searchTerm.toLowerCase();
        return allEmployeesData.filter(emp =>
            (emp.first_name?.toLowerCase().includes(term) ||
                emp.last_name?.toLowerCase().includes(term) ||
                emp.employee_number?.toLowerCase().includes(term))
        );
    }, [allEmployeesData, searchTerm]);


    const handleEmployeeSelection = useCallback(( employeeId ) => {
        if (isCalculating) return;
        setSelectedEmployees(prev =>
            prev.includes(employeeId)
                ? prev.filter(id => id !== employeeId)
                : [...prev, employeeId]
        );
    }, [isCalculating]);

    const handleSelectAll = useCallback(() => {
        if (isCalculating) return;

        if (selectedEmployees.length === filteredEmployees.length) {
            setSelectedEmployees([]);
        } else {
            setSelectedEmployees(filteredEmployees.map(emp => emp.id));
        }
    }, [filteredEmployees, selectedEmployees.length, isCalculating]);

    const handleCalculate = async () => {
        if (selectedEmployees.length === 0) {
            notifyError('يرجى اختيار موظف واحد على الأقل');
            return;
        }


        const uniqueIds = [...new Set(selectedEmployees.map(id => Number(id)))].filter(Boolean);

        if (uniqueIds.length === 0) {
            notifyError('قائمة الموظفين المختارين غير صالحة');
            return;
        }

        setCalculationError(null);
        setIsCalculating(true);

        try {
            await dispatch(calculateSalariesByEmployees({
                ids: uniqueIds,
                recalculate
            })).unwrap();
            notifySuccess('تم احتساب الرواتب بنجاح!');
        } catch (err) {
            const errorMsg = err.message || 'يرجى المحاولة مرة أخرى';
            notifyError(`حدث خطأ أثناء الاحتساب: ${errorMsg}`);
            setCalculationError(errorMsg);
        } finally {
            setIsCalculating(false);
        }
    };


    const getSelectedEmployeeNames = useCallback(() => {
        if (!allEmployeesData || allEmployeesData.length === 0) return '';

        return allEmployeesData
            .filter(emp => selectedEmployees.includes(emp.id))
            .map(emp => `${emp.first_name} ${emp.last_name}`)
            .join(', ');
    }, [allEmployeesData, selectedEmployees]);

    // const totalSalaries = useMemo(() => {
    //     if (!Array.isArray(list)) return 0;
    //     return list.reduce((sum, item) => sum + (item.final_value || 0), 0);
    // }, [list]);

    const formatNumber = useCallback(( num ) => {
        if (typeof num !== 'number' || isNaN(num)) return '0';
        return num.toLocaleString('ar-SY');
    }, []);

    const renderPageNumbers = useMemo(() => {
        const pages = [];
        const maxPagesToShow = 5;
        let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
        let endPage = startPage + maxPagesToShow - 1;

        if (endPage > totalPages) {
            endPage = totalPages;
            startPage = Math.max(1, endPage - maxPagesToShow + 1);
        }

        for (let i = startPage; i <= endPage; i++) {
            pages.push(
                <button
                    key={i}
                    className={`page-number ${currentPage === i ? 'active' : ''}`}
                    onClick={() => dispatch(setPage(i))}
                    disabled={isCalculating}
                >
                    {i}
                </button>
            );
        }

        return pages;
    }, [currentPage, totalPages, isCalculating, dispatch]);

    const handlePageChange = ( newPage ) => {
        if (!isCalculating && !isFetchingAll) {
            dispatch(setPage(newPage));
        }
    };

    const handleItemsPerPageChange = ( e ) => {
        const newLimit = Number(e.target.value);
        dispatch(setItemsPerPage(newLimit));
        dispatch(setPage(1));
    };

    const isValidList = Array.isArray(list) && list.length > 0;

    return (
        <div className="employee-salary-calc-container">
            <div className="employee-salary-calc-header">
                <h2 className="employee-salary-calc-title">احتساب رواتب الموظفين</h2>
                <p className="employee-salary-calc-subtitle">اختر الموظفين المطلوب احتساب رواتبهم</p>
            </div>

            <div className="employee-salary-calc-content">
                <div className="employee-selection-section">
                    <div className="search-section">
                        <div className="search-input-container">
                            <input
                                type="text"
                                placeholder="البحث عن موظف بالاسم أو الرقم..."
                                value={searchTerm}
                                onChange={( e ) => setSearchTerm(e.target.value)}
                                className="employee-search-input"
                                disabled={isCalculating || isFetchingAll}
                            />
                            <i className="fas fa-search search-icon"></i>
                        </div>

                        <div className="selection-controls">
                            <button
                                className="select-all-btn"
                                onClick={handleSelectAll}
                                disabled={isCalculating || isFetchingAll || filteredEmployees.length === 0}
                            >
                                <i className="fas fa-check-circle"></i>
                                {selectedEmployees.length === filteredEmployees.length ? ' إلغاء الكل' : ' تحديد الكل'}
                            </button>

                            {selectedEmployees.length > 0 && (
                                <button
                                    className="clear-selection-btn"
                                    onClick={() => setSelectedEmployees([])}
                                    disabled={isCalculating}
                                >
                                    <i className="fas fa-times-circle"></i> مسح التحديد
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="employees-list-container">
                        {isFetchingAll || employeesLoading ? (
                            <div className="loading-container">
                                <div className="loading-spinner"></div>
                                <p>جاري تحميل قائمة الموظفين...</p>
                            </div>
                        ) : (
                            <>
                                <div className="employees-list">
                                    {filteredEmployees.length === 0 ? (
                                        <div className="no-employees">
                                            <i className="fas fa-user-slash"></i>
                                            <p>لا يوجد موظفين</p>
                                        </div>
                                    ) : (
                                        filteredEmployees.map(emp => (
                                            <div
                                                key={emp.id}
                                                className={`employee-item ${selectedEmployees.includes(emp.id) ? 'selected' : ''} ${isCalculating ? 'disabled' : ''}`}
                                                onClick={() => !isCalculating && handleEmployeeSelection(emp.id)}
                                            >
                                                <div className="employee-checkbox">
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedEmployees.includes(emp.id)}
                                                        onChange={() => !isCalculating && handleEmployeeSelection(emp.id)}
                                                        className="employee-checkbox-input"
                                                        disabled={isCalculating}
                                                    />
                                                </div>
                                                <div className="employee-info">
                                                    <div
                                                        className="employee-name">{emp.first_name} {emp.last_name}</div>
                                                    <div className="employee-details">
                                                        <span className="employee-number">
                                                            <i className="fas fa-id-card"></i> رقم الموظف: {emp.id || 'غير محدد'}
                                                        </span>
                                                        {emp.job_title && (
                                                            <span className="employee-job">
                                                                <i className="fas fa-briefcase"></i> الوظيفة: {emp.job_title}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>


                                <div className="pagination-controls">
                                    <button
                                        className="pagination-btn"
                                        onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                                        disabled={currentPage === 1 || isCalculating || isFetchingAll}
                                    >
                                        <i className="fas fa-chevron-right"></i> السابق
                                    </button>

                                    <div className="page-numbers">{renderPageNumbers}</div>

                                    <button
                                        className="pagination-btn"
                                        onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                                        disabled={currentPage === totalPages || isCalculating || isFetchingAll}
                                    >
                                        التالي <i className="fas fa-chevron-left"></i>
                                    </button>

                                    <div className="page-size-selector">
                                        <label>عدد العناصر:</label>
                                        <select
                                            value={itemsPerPage}
                                            onChange={handleItemsPerPageChange}
                                            disabled={isCalculating || isFetchingAll}
                                        >
                                            <option value={5}>5</option>
                                            <option value={10}>10</option>
                                            <option value={20}>20</option>
                                            <option value={50}>50</option>
                                        </select>
                                    </div>
                                </div>

                            </>
                        )}
                    </div>

                    <div className="selected-summary">
                        <div className="selected-count">
                            <i className="fas fa-users"></i>
                            <span> عدد الموظفين المحددين: {selectedEmployees.length}</span>
                        </div>
                        {selectedEmployees.length > 0 && (
                            <div className="selected-names">
                                <strong>الموظفون المحددون:</strong>
                                <div className="names-list">{getSelectedEmployeeNames()}</div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="calculation-section">
                    <div className="calculation-actions">
                        <div className={`recalculate-toggle ${isCalculating ? 'disabled' : ''}`}>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={recalculate}
                                    onChange={( e ) => setRecalculate(e.target.checked)}
                                    disabled={isCalculating}
                                />
                                <span>إعادة احتساب الرواتب</span>
                            </label>
                            <span
                                className="tooltip-icon"
                                title="عند التفعيل، سيتم إعادة احتساب الرواتب حتى لو كانت محسوبة مسبقاً"
                            >
        <i className="fas fa-info-circle"></i>
      </span>
                        </div>

                        <button
                            className="calculate-btn"
                            onClick={handleCalculate}
                            disabled={status === 'loading' || selectedEmployees.length === 0 || isCalculating}
                        >
                            {isCalculating ? (
                                <div className="loading-spinner-btn">
                                    <div className="spinner"></div>
                                    <span>جاري الاحتساب...</span>
                                </div>
                            ) : (
                                <>
                                    <i className="fas fa-calculator"></i> احتساب الرواتب
                                </>
                            )}
                        </button>
                    </div>

                    {salaryCount > 0 && (
                        <div className="results-summary">
                            <h3 className="results-title">
                                <i className="fas fa-chart-bar"></i> نتائج الاحتساب
                            </h3>
                            <div className="results-grid">
                                <div className="result-item">
                                    <div className="result-label">
                                        <i className="fas fa-users"></i> عدد الموظفين
                                    </div>
                                    <div className="result-value">{salaryCount}</div>
                                </div>
                                <div className="result-item">
                                    <div className="result-label">
                                        <i className="fas fa-money-bill-wave"></i> إجمالي الرواتب
                                    </div>
                                    <div className="result-value">{formatNumber(totalSalaries)} ل.س</div>
                                </div>
                            </div>
                        </div>
                    )}


                    {calculationError && (
                        <div className="error-message">
                            <i className="fas fa-exclamation-circle"></i>
                            <p>حدث خطأ: {calculationError}</p>
                            <button
                                className="dismiss-error-btn"
                                onClick={() => setCalculationError(null)}
                            >
                                <i className="fas fa-times"></i>
                            </button>
                        </div>
                    )}

                    {error && !calculationError && (
                        <div className="error-message">
                            <i className="fas fa-exclamation-circle"></i>
                            <p>حدث خطأ في الخادم: {error}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
