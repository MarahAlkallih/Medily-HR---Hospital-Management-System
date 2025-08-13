// src/components/LoansTable.jsx
import React, { useEffect, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    fetchAllLoans,
    selectAllLoans,
    selectLoansStatus,
    selectLoansError,
    selectHasMore,
    selectCurrentPage,
    resetLoans
} from '../../../features/loan/crud/LoanSlice';
import { useNavigate } from "react-router-dom";
import { getErrorMessage } from "../../utils/errorMessage.js";
import { FaSpinner, FaExclamationCircle } from 'react-icons/fa';

const LoansTable = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const isFetching = useRef(false);

    const loans = useSelector(selectAllLoans);
    const status = useSelector(selectLoansStatus);
    const error = useSelector(selectLoansError);
    const hasMore = useSelector(selectHasMore);
    const currentPage = useSelector(selectCurrentPage);

    const displayedLoans = Array.isArray(loans) ? loans : [];

    // دالة جلب البيانات
    const fetchData = useCallback((page = 1) => {
        if (isFetching.current) return;
        isFetching.current = true;
        dispatch(fetchAllLoans(page))
            .finally(() => {
                isFetching.current = false;
            });
    }, [dispatch]);

    // معالج التمرير
    const handleScroll = useCallback(() => {
        if (isFetching.current || !hasMore || status === 'loading') return;

        const scrollPosition = window.innerHeight + window.scrollY;
        const documentHeight = document.documentElement.offsetHeight;
        const threshold = 500;

        if (scrollPosition >= documentHeight - threshold) {
            fetchData(currentPage + 1);
        }
    }, [hasMore, currentPage, status, fetchData]);

    // تحميل البيانات الأولية
    useEffect(() => {
        dispatch(resetLoans());
        fetchData(1);
    }, [dispatch, fetchData]);

    // إضافة مستمع التمرير
    useEffect(() => {
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [handleScroll]);

    const getStatusStyle = (status) => {
        switch (status) {
            case 'active':
                return { color: '#2ecc71', text: 'نشط' };
            case 'pending':
                return { color: '#f39c12', text: 'قيد المعالجة' };
            case 'completed':
                return { color: '#7f8c8d', text: 'مسدد' };
            default:
                return { color: '#7f8c8d', text: 'غير محدد' };
        }
    };

    const onViewLoan = (id) => {
        navigate(`/loans/view/${id}`);
    };

    // عرض حالة التحميل الأولي
    if (status === 'loading' && currentPage === 1) {
        return (
            <div className="loading-container">
                <p>جاري تحميل القروض...</p>
            </div>
        );
    }

    if (status === 'failed' && currentPage === 1) {
        return (
            <div className="error-container">
                <h3>حدث خطأ في تحميل البيانات</h3>
                <p>{getErrorMessage(error)  || 'يرجى المحاولة مرة أخرى لاحقًا'}</p>
                <button
                    onClick={() => fetchData(1)}
                    className="retry-button"
                >
                    إعادة المحاولة
                </button>
            </div>
        );
    }

    if (displayedLoans.length === 0) {
        return (
            <div className="empty-state">
                <p>لا توجد قروض مسجلة حالياً.</p>
                 <button
                    onClick={() => fetchData(1)}
                    className="retry-button"
                >
                    إعادة المحاولة
                </button>
            </div>
        );
    }

    return (
        <div className="loans-table-container">
            <table className="loans-table">
                <thead>
                <tr>
                    <th>رقم القرض</th>
                    <th>الموظف</th>
                    <th>النوع</th>
                    <th>المبلغ</th>
                    <th>تاريخ الإصدار</th>
                    <th>الحالة</th>
                    <th>الإجراءات</th>
                </tr>
                </thead>
                <tbody>
                {displayedLoans.map((loan) => {
                    const statusStyle = getStatusStyle(loan.status);

                    return (
                        <tr key={loan.id}>
                            <td>{loan.id}</td>
                            <td>{loan.employee.full_name}</td>
                            <td>
                                    <span className={`loan-type ${loan.type === 'personal' ? 'loan-personal' : 'loan-advanced'}`}>
                                        {loan.type === 'personal' ? 'قرض شخصي' : 'سلفة'}
                                    </span>
                            </td>
                            <td>{loan.value.toLocaleString()} ل.س</td>
                            <td>{new Date(loan.date).toLocaleDateString('ar-EG')}</td>
                            <td>
                                <div className="loan-status" style={{ color: statusStyle.color }}>
                                    <i className="fas fa-circle"></i> {statusStyle.text}
                                </div>
                            </td>
                            <td>
                                <div className="action-buttons">
                                    <button className="action-btn view-loan" onClick={() => onViewLoan(loan.id)}>
                                        <i className="fas fa-eye"></i>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    );
                })}
                </tbody>
            </table>

            {/* عناصر التحميل والرسائل */}
            {status === 'loading' && currentPage > 1 && (
                <div className="loading-more">
                    <FaSpinner className="spinner" />
                    جاري تحميل المزيد من القروض...
                </div>
            )}

            {!hasMore && displayedLoans.length > 0 && (
                <div className="no-more-data">
                    تم عرض جميع القروض المتاحة
                </div>
            )}

            {status === 'failed' && currentPage > 1 && (
                <div className="error-more">
                    <FaExclamationCircle />
                    <p>{getErrorMessage(error) || 'حدث خطأ أثناء جلب البيانات'}</p>
                    <button
                        onClick={() => fetchData(currentPage)}
                        className="retry-button"
                    >
                        إعادة المحاولة
                    </button>
                </div>
            )}
        </div>
    );
};

export default LoansTable;