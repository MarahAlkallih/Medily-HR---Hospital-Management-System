// src/components/LoansTable.jsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    fetchAllLoans,
    selectAllLoans,
    selectLoansStatus,
    selectLoansError
} from '../../../features/loan/crud/LoanSlice';
import { useNavigate } from "react-router-dom";
import {getErrorMessage} from "../../utils/errorMessage.js";

const LoansTable = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const loans = useSelector(selectAllLoans);
    const status = useSelector(selectLoansStatus);
    const error = useSelector(selectLoansError);


    const displayedLoans = Array.isArray(loans) ? loans : [];

    useEffect(() => {
        if (status === 'idle') {
            dispatch(fetchAllLoans());
        }
    }, [dispatch, status]);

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

    if (status === 'loading') {
        return (
            <div className="loading-container">
                <p>جاري تحميل القروض...</p>
            </div>
        );
    }

    if (status === 'failed') {
        return (
            <div className="error-container">
                <h3>حدث خطأ في تحميل البيانات</h3>
                <p>{getErrorMessage(error)  || 'يرجى المحاولة مرة أخرى لاحقًا'}</p>
                <button
                    onClick={() => dispatch(fetchAllLoans())}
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
                            <td>{loan.employee_id}</td>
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
        </div>
    );
};

export default LoansTable;
