// src/components/GetLoan.jsx
import React, { useEffect } from 'react';
import { 
  FaFileInvoiceDollar, FaInfoCircle, FaUserTie, FaChartLine, 
  FaHistory, FaClock, FaMoneyCheck, FaFlagCheckered, 
  FaCalendarAlt, FaTag, FaTasks, FaMoneyBillWave, FaCoins, 
  FaBalanceScale, FaCalendarCheck, FaIdCard, FaPhone, 
  FaMapMarkerAlt, FaBuilding, FaMoneyBill, 
  FaCalendarDay, FaPercent, FaListOl, FaSpinner, 
  FaExclamationTriangle, FaCheck, 
  FaFile
} from 'react-icons/fa';
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchLoanById, 
  resetCurrentLoan, 
  getAllPayments,
  resetOperationStatus
} from '../../../features/loan/crud/LoanSlice';
import './getLoan.css';
import { LoanInfoCard } from '../../../components/laon/oneLoan/LoanInfoCard';
import { EmployeeInfoCard } from '../../../components/laon/oneLoan/EmployeeInfoCard';
import { PaymentScheduleCard } from '../../../components/laon/oneLoan/PaymentScheduleCard';
import { PaymentHistoryCard } from '../../../components/laon/oneLoan/PaymentHistoryCard';


const toArabicNumbers = (num) => {
  const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return num.toString().replace(/\d/g, (digit) => arabicNumbers[digit]);
};

const GetLoan = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const {
    currentLoan: loanData,
    status: loanStatus,
    error: loanError,
    payments,
    paymentsStatus,
    paymentsError
  } = useSelector((state) => state.loan);

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ar-EG', options);
  };

 

  useEffect(() => {
    if (id) {
      dispatch(fetchLoanById(Number(id)));
      dispatch(getAllPayments(Number(id)));
    }

    return () => {
      dispatch(resetCurrentLoan());
      dispatch(resetOperationStatus());
    };
  }, [id, dispatch]);

  const isLoading = loanStatus === 'loading' || paymentsStatus === 'loading';
  const errorMessage = loanError || paymentsError || 'حدث خطأ غير معروف';

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <FaSpinner className="spinner-icon" />
          <h2>جاري تحميل بيانات القرض...</h2>
        </div>
      </div>
    );
  }


  if (!loanData) {
    return (
      <div className="no-data-container">
        <div className="no-data-content">
          <FaExclamationTriangle className="no-data-icon" />
          <h2>لم يتم العثور على بيانات القرض</h2>
          <p>الرجاء التحقق من رقم القرض والمحاولة مرة أخرى</p>
        </div>
      </div>
    );
  }

  
  const getLoanStatus = () => {
    switch (loanData.status) {
      case 'pending':
        return { text: 'قيد الدفع', class: 'status-pending' };
      case 'paid':
        return { text: 'مسدد بالكامل', class: 'status-paid' };
      default:
        return { text: loanData.status, class: 'status-pending' };
    }
  };

  const statusInfo = getLoanStatus();


  return (
    <div className="one-loan-container">
      <div className="loan-header">
        <div className="header-title">
          <div className="header-icon">
            <FaFileInvoiceDollar />
          </div>
          <h1>تفاصيل القرض {loanData.id ? `#${toArabicNumbers(loanData.id)}` : ''}</h1>
        </div>
      </div>

      <div className="loan-details-content">
        <LoanInfoCard loanData={loanData} />
        <EmployeeInfoCard loanData={loanData} />
        <PaymentScheduleCard loanData={loanData} payments={payments} />
        <PaymentHistoryCard payments={payments} />
      </div>

      <div className="loan-footer">
        <div className="timestamp">
          <FaClock /> تم التحديث: {formatDate(new Date().toISOString())} الساعة {new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
};

export default GetLoan;