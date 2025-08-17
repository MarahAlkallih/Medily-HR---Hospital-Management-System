// src/components/laon/loan-table/LoansTable.jsx
import React from 'react';
import {FaExclamationCircle, FaEye, FaSpinner,FaArrowDown} from 'react-icons/fa';
import {formatCurrency, formatDate} from '../../utils/formatters.js';
import {getErrorMessage} from "../../utils/errorMessage.js";

const LoansTable = ( {
                         loans,
                         status,
                         error,
                         hasMore,
                         currentPage,
                         onViewLoan,
                         onRetry,
                         onLoadMore
                     } ) => {
    const displayedLoans = Array.isArray(loans) ? loans : [];




    const getStatusStyle = ( status ) => {
        switch (status) {
            case 'active':
                return {color: '#7f8c8d', text: 'نشط'};
            case 'pending':
                return {color: '#f39c12', text: 'قيد المعالجة'};
            case 'paid':
                return {color: '#2ecc71', text: 'مسدد'};
            default:
                return {color: '#7f8c8d', text: 'غير محدد'};
        }
    };


    const getEmployeeName = ( loan ) => {
        if (loan.employee && loan.employee.full_name) {
            return loan.employee.full_name;
        }
        return 'غير محدد';
    };


    if (status === 'loading' && displayedLoans.length===0) {
        return (
            <div className="loading-container">
                <FaSpinner className="spinner"/>
                <p>جاري تحميل القروض...</p>
            </div>
        );
    }

    if (status === 'failed' && currentPage === 1) {
        return (
            <div className="error-container">
                <FaExclamationCircle className="error-icon"/>
                <h3>حدث خطأ في تحميل البيانات</h3>
                <p>{getErrorMessage(error) || 'يرجى المحاولة مرة أخرى لاحقًا'}</p>
                <button onClick={onRetry} className="retry-button">
                    إعادة المحاولة
                </button>
            </div>
        );
    }

    if (displayedLoans.length === 0) {
        return (
            <div className="empty-state">
                <p>لا توجد قروض مسجلة حالياً.</p>
                <button onClick={onRetry} className="retry-button">
                    إعادة المحاولة
                </button>
            </div>
        );
    }

    return (
        <div className="loans-table-container">
            <div className="table-responsive">
                <table className="loans-table">
                    <thead>
                    <tr >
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
                    {displayedLoans.map(( loan ) => {
                        const statusStyle = getStatusStyle(loan.status);

                        return (
                            <tr key={loan.id}>
                                <td>#{loan.id}</td>
                                <td>{getEmployeeName(loan)}</td>
                                <td>
                                    <span className={`loan-type ${loan.type === 'personal' ? 'loan-personal' : 'loan-advanced'}`}>
                                      {loan.type === 'personal' ? 'قرض شخصي' : 'سلفة'}
                                    </span>
                                </td>
                                <td>{formatCurrency(loan.value)}</td>
                                <td>{formatDate(loan.date)}</td>
                                <td>
                                    <div className="loan-status" style={{color: statusStyle.color}}>
                                        <span className="status-indicator"></span> {statusStyle.text}
                                    </div>
                                </td>
                                <td>
                                    <div className="action-buttons">
                                        <button
                                            className="action-btn view-loan"
                                            onClick={() => {
                                                onViewLoan(loan.id);
                                                console.log("hiiiiiiiiiiiii")
                                            }}
                                            title="عرض التفاصيل"
                                        >
                                            <FaEye/>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                    </tbody>
                </table>
            </div>

            {status === 'loading' && displayedLoans.length!==0 && (
                <div className="loading-more">
                    <FaSpinner className="spinner"/>
                    جاري تحميل المزيد من القروض...
                </div>
            )}

            {hasMore && status !== 'loading' && currentPage >= 1 && (
                <div className="load-more-container">
                    <button
                        className="load-more-button"
                        onClick={onLoadMore}
                    >
                        <FaArrowDown /> تحميل المزيد من القروض
                    </button>
                </div>
            )}

            {!hasMore && displayedLoans.length > 0 && (
                <div className="no-more-data">
                    تم عرض جميع القروض المتاحة
                </div>
            )}

            {status === 'failed' && currentPage > 1 && (
                <div className="error-more">
                    <FaExclamationCircle className="error-icon"/>
                    <p>{getErrorMessage(error) || 'حدث خطأ أثناء جلب البيانات'}</p>
                    <button onClick={onRetry} className="retry-button">
                        إعادة المحاولة
                    </button>
                </div>
            )}


        </div>
    );
};

export default LoansTable;
