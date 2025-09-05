import React, {useEffect, useState} from 'react';
import {
  FaFileInvoiceDollar, FaUserTie, FaCalendarAlt,
  FaMoneyBillWave, FaCoins, FaBalanceScale,
  FaCalendarCheck, FaIdCard, FaBuilding,
  FaListOl, FaPercent, FaSpinner,
  FaExclamationTriangle, FaFile, FaPlus,
  FaClock, FaDownload
} from 'react-icons/fa';
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchLoanById,
  resetCurrentLoan,
  getAllPayments,
  resetOperationStatus, addPayment
} from '../../../features/loan/crud/LoanSlice';
import './getLoan.css';
import { LoanInfoCard } from '../../../components/laon/oneLoan/LoanInfoCard';
import { EmployeeInfoCard } from '../../../components/laon/oneLoan/EmployeeInfoCard';
import { PaymentScheduleCard } from '../../../components/laon/oneLoan/PaymentScheduleCard';
import { PaymentHistoryCard } from '../../../components/laon/oneLoan/PaymentHistoryCard';
import useToast from "../../../components/hooks/useToast.jsx";
import {getErrorMessage} from "../../../components/utils/errorMessage.js";
import { downloadLoanReportPDF } from '../../../components/laon/report/LoanReport.jsx';
import { toArabicNumbers, formatDate } from '../../../components/utils/formatters.js';

const GetLoan = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const {
    currentLoan: loanData,
    status: loanStatus,
    payments,
    paymentsStatus,
  } = useSelector((state) => state.loan);

  const [paymentValue, setPaymentValue] = useState('');
  const [loadingPayment, setLoadingPayment] = useState(false);
  const [downloadingPDF, setDownloadingPDF] = useState(false);
  const {notifySuccess, notifyError} = useToast();

  const handleAddPayment = async () => {
    if (!paymentValue || isNaN(paymentValue)) {
      return notifyError("الرجاء إدخال مبلغ صالح");
    }

    setLoadingPayment(true);
    try {
      await dispatch(addPayment({
        loan_id: loanData.id,
        value: Number(paymentValue)
      })).unwrap();
      setPaymentValue('');
      dispatch(fetchLoanById(Number(id)));
      dispatch(getAllPayments(loanData.id));
      notifySuccess('تم اضافة دفعة للقرض بنجاح');
    } catch (error) {
      notifyError("فشل إضافة الدفعة: " + getErrorMessage(error));
    } finally {
      setLoadingPayment(false);
    }
  };

  const handleDownloadPDF = async () => {
    if (!loanData || !payments) {
      notifyError("لا توجد بيانات متاحة للتحميل");
      return;
    }

    setDownloadingPDF(true);
    try {
      const success = await downloadLoanReportPDF(loanData, payments);
      if (success) {
        notifySuccess('تم تحميل التقرير بنجاح');
      } else {
        notifyError('فشل في تحميل التقرير');
      }
    } catch (error) {
      notifyError('حدث خطأ أثناء تحميل التقرير: ' + getErrorMessage(error));
    } finally {
      setDownloadingPDF(false);
    }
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

  return (
      <div className="one-loan-container">
        <div className="loan-header">
          <div className="header-title">
            <div className="header-icon">
              <FaFileInvoiceDollar />
            </div>
            <h1>تفاصيل القرض {loanData.id ? `#${toArabicNumbers(loanData.id)}` : ''}</h1>
          </div>

          <div className="header-actions">

            <button
                className="btn btn-success"
                onClick={handleDownloadPDF}
                disabled={!loanData || !payments || downloadingPDF}
            >
              {downloadingPDF ? <FaSpinner className="spinner-icon" /> : <FaDownload />}
              {downloadingPDF ? 'جاري التحميل...' : 'تحميل PDF'}
            </button>
          </div>
        </div>

        <div className="loan-details-content">
          <div className="loan-main-section">
            <LoanInfoCard loanData={loanData} />
            <EmployeeInfoCard loanData={loanData} />
          </div>

          <div className="loan-payment-section">
            <div className="payment-action-card">
              <h3 className="payment-action-title">
                <FaMoneyBillWave /> إضافة دفعة جديدة
              </h3>
              <div className="payment-action-form">
                <input
                    type="number"
                    placeholder="أدخل مبلغ الدفعة"
                    value={paymentValue}
                    onChange={(e) => setPaymentValue(e.target.value)}
                    disabled={loadingPayment}
                    className="loan-payment-input"
                />
                <button
                    className="btn btn-primary"
                    onClick={handleAddPayment}
                    disabled={loadingPayment}
                >
                  {loadingPayment ? <FaSpinner className="spinner-icon" /> : <FaPlus />}
                  إضافة دفعة
                </button>
              </div>
            </div>

            <PaymentScheduleCard loanData={loanData} payments={payments} />
            <PaymentHistoryCard payments={payments} />
          </div>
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
