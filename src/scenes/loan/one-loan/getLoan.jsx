// src/components/GetLoan.jsx
import React, { useEffect } from 'react';
import { FaFileInvoiceDollar, FaEdit, FaPrint, FaInfoCircle, FaUserTie,
    FaChartLine, FaPaperclip, FaFilePdf, FaFileWord, FaDownload,
    FaFileContract, FaHistory, FaClock, FaCheckCircle, FaMoneyCheck,
    FaFlagCheckered, FaCalendarAlt, FaTag, FaTasks, FaMoneyBillWave,
    FaCoins, FaBalanceScale , FaCalendarCheck, FaIdCard, FaPhone,
    FaMapMarkerAlt, FaBuilding, FaBriefcase, FaMoneyBill, FaCalendarDay,
    FaPercent, FaListOl, FaStickyNote, FaFile, FaSpinner, FaExclamationTriangle } from 'react-icons/fa';
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { fetchLoanById, resetCurrentLoan, resetOperationStatus } from '../../../features/loan/crud/LoanSlice';
import './getLoan.css'

const GetLoan = () => {
    const { id } = useParams();
    const dispatch = useDispatch();


    const {
        currentLoan: loanData,
        status,
        error
    } = useSelector((state) => state.loan);

    const formatDate = (dateString) => {
        if (!dateString) return '-';
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('ar-EG', options);
    };

    const formatNumber = (num) => {
        if (!num) return '0';
        return new Intl.NumberFormat('ar-SY').format(num);
    };


    useEffect(() => {
        if (id) {
            dispatch(fetchLoanById(Number(id)));
        }


        return () => {
            dispatch(resetCurrentLoan());
            dispatch(resetOperationStatus());
        };
    }, [id, dispatch]);


    if (status === 'loading') {
        return (
            <div className="loading-container">
                <div className="loading-content">
                    <FaSpinner className="spinner-icon" />
                    <h2>جاري تحميل بيانات القرض...</h2>
                </div>
            </div>
        );
    }


    if (status === 'failed') {
        return (
            <div className="error-container">
                <div className="error-content">
                    <FaExclamationTriangle className="error-icon" />
                    <h2>حدث خطأ أثناء جلب بيانات القرض</h2>
                    <p>{error || 'الرجاء المحاولة مرة أخرى لاحقاً'}</p>
                    <button
                        className="btn btn-primary"
                        onClick={() => dispatch(fetchLoanById(Number(id)))}
                    >
                        <FaSpinner /> إعادة المحاولة
                    </button>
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


    const calculateInstallments = () => {
        if (!loanData.value || !loanData.monthly_installment) return 'غير متاح';

        const installments = Math.ceil(loanData.value / loanData.monthly_installment);
        return `${installments} قسط`;
    };


    const getLoanStatus = () => {
        switch (loanData.status) {
            case 'pending':
                return { text: 'قيد المراجعة', class: 'status-pending' };
            case 'approved':
                return { text: 'تمت الموافقة', class: 'status-approved' };
            case 'rejected':
                return { text: 'مرفوض', class: 'status-rejected' };
            case 'paid':
                return { text: 'مسدد بالكامل', class: 'status-paid' };
            case 'active':
                return { text: 'نشط', class: 'status-active' };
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
                    <h1>تفاصيل القرض {loanData.id ? `#${loanData.id}` : ''}</h1>
                </div>
                <div className="action-buttons">
                    <button className="btn btn-outline">
                        <FaEdit /> تعديل القرض
                    </button>
                    <button className="btn btn-primary">
                        <FaPrint /> طباعة التفاصيل
                    </button>
                </div>
            </div>


            <div className="loan-details-content">

                <div className="detail-card">
                    <div className="card-title">
                        <FaInfoCircle />
                        <h2>معلومات القرض</h2>
                    </div>
                    <div className="info-grid">
                        <div className="    info-item">
                            <span className="info-label"><FaTag /> رقم القرض</span>
                            <span className="info-value">#{loanData.id}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaCalendarAlt /> تاريخ الطلب</span>
                            <span className="info-value">{formatDate(loanData.date)}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaTag /> نوع القرض</span>
                            <span className={`info-value loan-type ${loanData.type === 'advanced' ? 'loan-advanced' : 'loan-personal'}`}>
                                {loanData.type === 'advanced' ? 'سلفة' : 'شخصي'}
                            </span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaTasks /> حالة القرض</span>
                            <span className={`info-value status ${statusInfo.class}`}>
                                {statusInfo.text}
                            </span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaMoneyBillWave /> قيمة القرض</span>
                            <span className="info-value important">{formatNumber(loanData.value)} ل.س</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaCoins /> القسط الشهري</span>
                            <span className="info-value important">{formatNumber(loanData.monthly_installment)} ل.س</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaBalanceScale  /> الرصيد المتبقي</span>
                            <span className="info-value important">{formatNumber(loanData.remaining_balance)} ل.س</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaCalendarCheck /> تاريخ السداد الأخير</span>
                            <span className="info-value">{formatDate(loanData.last_payment_date)}</span>
                        </div>
                    </div>
                </div>


                <div className="detail-card">
                    <div className="card-title">
                        <FaUserTie />
                        <h2>معلومات الموظف</h2>
                    </div>
                    <div className="info-grid">
                        <div className="info-item">
                            <span className="info-label"><FaTag /> رقم الموظف</span>
                            <span className="info-value">#{loanData.employee?.id || 'غير متاح'}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaIdCard /> الاسم الكامل</span>
                            <span className="info-value important">{loanData.employee?.full_name || 'غير متاح'}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaPhone /> رقم الهاتف</span>
                            <span className="info-value">{loanData.employee?.phone_number || 'غير متاح'}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaMapMarkerAlt /> العنوان</span>
                            <span className="info-value">{loanData.employee?.address || 'غير متاح'}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaBuilding /> الفرع</span>
                            <span className="info-value">{loanData.employee?.branch || 'غير متاح'}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaBriefcase /> المسمى الوظيفي</span>
                            <span className="info-value">موظف إداري</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaMoneyBill /> الراتب الحالي</span>
                            <span className="info-value">{formatNumber(loanData.employee?.current_gross_salary)} ل.س</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaCalendarDay /> تاريخ التعيين</span>
                            <span className="info-value">{formatDate(loanData.employee?.participation_date)}</span>
                        </div>
                    </div>
                </div>


                <div className="detail-card">
                    <div className="card-title">
                        <FaChartLine />
                        <h2>مخطط السداد</h2>
                    </div>
                    <div className="info-grid">
                        <div className="info-item">
                            <span className="info-label"><FaCalendarAlt /> تاريخ البدء</span>
                            <span className="info-value">{formatDate(loanData.date)}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaCalendarAlt /> تاريخ الانتهاء</span>
                            <span className="info-value">{formatDate(loanData.last_payment_date)}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaListOl /> عدد الأقساط</span>
                            <span className="info-value">{calculateInstallments()}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label"><FaPercent /> نسبة الفائدة</span>
                            <span className="info-value">0% (بدون فوائد)</span>
                        </div>
                    </div>

                    <div className="payment-timeline">
                        <div className="timeline-title">
                            <FaHistory />
                            <h3>مراحل سداد القرض</h3>
                        </div>
                        <div className="timeline-steps">
                            <div className="timeline-step">
                                <div className="step-icon active">
                                    <FaFile />
                                </div>
                                <div className="step-label">طلب القرض</div>
                                <div className="step-date">{formatDate(loanData.date)}</div>
                            </div>
                            <div className="timeline-step">
                                <div className={`step-icon ${loanData.status !== 'pending' ? 'active' : ''}`}>
                                    <FaCheckCircle />
                                </div>
                                <div className="step-label">الموافقة</div>
                                <div className="step-date">
                                    {loanData.status !== 'pending' ?
                                        formatDate(loanData.updated_at || loanData.date) :
                                        'قريباً'}
                                </div>
                            </div>
                            <div className="timeline-step">
                                <div className={`step-icon ${loanData.status === 'active' || loanData.status === 'paid' ? 'active' : ''}`}>
                                    <FaMoneyCheck />
                                </div>
                                <div className="step-label">الصرف</div>
                                <div className="step-date">
                                    {loanData.status === 'active' || loanData.status === 'paid' ?
                                        formatDate(loanData.disbursement_date || loanData.updated_at) :
                                        '-'}
                                </div>
                            </div>
                            <div className="timeline-step">
                                <div className={`step-icon ${loanData.status === 'paid' ? 'active' : ''}`}>
                                    <FaFlagCheckered />
                                </div>
                                <div className="step-label">إكمال السداد</div>
                                <div className="step-date">
                                    {loanData.status === 'paid' ?
                                        formatDate(loanData.last_payment_date) :
                                        formatDate(loanData.last_payment_date) || '-'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                <div className="detail-card">
                    <div className="card-title">
                        <FaPaperclip />
                        <h2>الملاحظات والمرفقات</h2>
                    </div>
                    <div className=" ">
                        <span className="info-label"><FaStickyNote /> ملاحظات</span>
                        <p className="notes-text">
                            {loanData.notes || `هذا القرض مخصص لمساعدة الموظف في ظروفه الطارئة. تم تقديم الطلب بتاريخ ${formatDate(loanData.date)} وهو ${statusInfo.text.toLowerCase()} من قبل إدارة الموارد البشرية والمالية.`}
                        </p>
                    </div>

                </div>
            </div>


            <div className="loan-footer">
                <div className="document-actions">
                    <button className="doc-btn">
                        <FaFileContract /> عقد القرض
                    </button>
                    <button className="doc-btn">
                        <FaBalanceScale  /> جدول الأقساط
                    </button>
                    <button className="doc-btn">
                        <FaHistory /> سجل السداد
                    </button>
                </div>
                <div className="timestamp">
                    <FaClock /> تم التحديث: {formatDate(new Date().toISOString())} الساعة {new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
                </div>
            </div>
        </div>
    );
};

export default GetLoan;
