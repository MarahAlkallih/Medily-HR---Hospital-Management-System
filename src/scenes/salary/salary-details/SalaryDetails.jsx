import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getSalaryDetails } from '../../../features/salary/salarySlice';
import './SalaryDetails.css';
import { CircularProgress } from '@mui/material';

export default function SalaryDetails() {
    const { id } = useParams();
    const numericId = Number(id);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const salary = useSelector(state => state.salary.details);
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');
    const printRef = useRef();

    useEffect(() => {
        if (isNaN(numericId)) {
            setError('رقم المعرف غير صالح');
            setStatus('failed');
            return;
        }

        setStatus('loading');
        dispatch(getSalaryDetails(numericId))
            .unwrap()
            .then(() => setStatus('succeeded'))
            .catch((err) => {
                console.error(err);
                setError('فشل في تحميل تفاصيل الراتب');
                setStatus('failed');
            });
    }, [dispatch, id]);

    const handlePrint = () => {
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
              <!DOCTYPE html>
            <html>
            <head>
                <title>بيان راتب الموظف</title>
                <style>
                    @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap');
                    
                    body {
                        font-family: 'Cairo', sans-serif;
                        direction: rtl;
                        margin: 0;
                        padding: 10px;
                        color: #333;
                        background-color: #fff;
                        font-size: 14px;
                    }
                    
                    .salary-details-container {
                        max-width: 800px;
                        margin: 0 auto;
                        padding: 15px;
                        border: 1px solid #ddd;
                        border-radius: 4px;
                    }
                    
                    .salary-details-title {
                        font-size: 20px;
                        margin-bottom: 15px;
                        text-align: center;
                        font-weight: bold;
                        color: #2c3e50;
                        border-bottom: 1px solid #eee;
                        padding-bottom: 8px;
                    }
                    
                    .salary-info {
                        background-color: #f8f9fa;
                        padding: 10px;
                        border-radius: 4px;
                        margin-bottom: 15px;
                        display: grid;
                        grid-template-columns: 1fr 1fr;
                        gap: 8px;
                        font-size: 13px;
                    }
                    
                    .salary-info p {
                        margin: 0;
                        padding: 4px 0;
                        border-bottom: 1px dashed #ddd;
                    }
                    
                    .salary-section {
                        margin-bottom: 15px;
                    }
                    
                    .salary-section h3 {
                        background-color: #5a4a9c;
                        color: white;
                        padding: 6px 10px;
                        border-radius: 4px;
                        margin: 0 0 8px 0;
                        font-size: 15px;
                    }
                    
                    .salary-row {
                        display: flex;
                        justify-content: space-between;
                        padding: 4px 0;
                        border-bottom: 1px solid #eee;
                        font-size: 13px;
                    }
                    
                    .salary-row:last-child {
                        border-bottom: none;
                    }
                    
                    .salary-total {
                        text-align: center;
                        margin-top: 15px;
                        padding: 12px;
                        background-color: #eaf3ff;
                        border: 1px solid #5a4a9c;
                        border-radius: 6px;
                        font-size: 16px;
                        font-weight: bold;
                        color: #2c3e50;
                    }
                    
                    .print-signature {
                        margin-top: 30px;
                        display: flex;
                        justify-content: space-between;
                        padding: 0 20px;
                        font-size: 12px;
                    }
                    
                    .signature-box {
                        border-top: 1px solid #333;
                        width: 150px;
                        text-align: center;
                        padding-top: 3px;
                    }
                    
                    .company-stamp {
                        text-align: center;
                        margin-top: 20px;
                        font-style: italic;
                        color: #777;
                        font-size: 12px;
                    }
                    
                    .header-section {
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        margin-bottom: 15px;
                        gap: 15px;
                        padding-bottom: 10px;
                        border-bottom: 1px solid #eee;
                    }
                    
                    .company-logo {
                        width: 60px;
                        height: 60px;
                        border: 1px dashed #5a4a9c;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        background: #f8f7ff;
                    }
                    
                    .logo-placeholder {
                        color: #5a4a9c;
                        font-weight: bold;
                        font-size: 12px;
                    }
                    
                    .header-text h1 {
                        margin: 0;
                        color: #2c3e50;
                        font-size: 18px;
                    }
                    
                    .header-text p {
                        margin: 3px 0 0;
                        color: #666;
                        font-size: 12px;
                    }
                    
                    .salary-sections {
                        display: block;
                    }
                </style>
            </head>
            <body>
                ${printRef.current.innerHTML}
            </body>
            </html>
       
        `);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
            printWindow.print();
            printWindow.close();
        }, 500);
    };

    const formatMonth = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        const monthNames = [
            'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
            'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'
        ];
        return `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
    };

    if (status === 'loading') {
        return (
            <div className="salary-details-loading">
                <CircularProgress size={60} thickness={5} color="primary" />
                <p>جاري تحميل تفاصيل الراتب...</p>
            </div>
        );
    }

    if (status === 'failed') {
        return (
            <div className="salary-error-container">
                <div className="error-icon">!</div>
                <h3>حدث خطأ في تحميل البيانات</h3>
                <p>{error || 'يرجى المحاولة مرة أخرى لاحقًا'}</p>
                <div className="error-actions">
                    <button
                        onClick={() => dispatch(getSalaryDetails(numericId))}
                        className="retry-button"
                    >
                        إعادة المحاولة
                    </button>
                    <button
                        onClick={() => navigate(-1)}
                        className="back-button"
                    >
                        الرجوع
                    </button>
                </div>
            </div>
        );
    }

    if (!salary) {
        return (
            <div className="salary-error-container">
                <div className="empty-icon">∅</div>
                <h3>لا توجد بيانات</h3>
                <p>لم يتم العثور على تفاصيل الراتب المطلوبة</p>
                <button
                    onClick={() => navigate(-1)}
                    className="back-button"
                >
                    الرجوع
                </button>
            </div>
        );
    }

    const { employee_full_name, final_value, allowances, deductions, month, current_gross_salary } = salary;
    const parsedAllowances = typeof allowances === 'string' ? JSON.parse(allowances) : allowances || {};
    const parsedDeductions = typeof deductions === 'string' ? JSON.parse(deductions) : deductions || {};
    const formattedMonth = formatMonth(month);

    return (
        <div className="salary-details-page">
            <div className="salary-details-actions">
                <button onClick={() => navigate(-1)} className="back-button">
                    &#8592; الرجوع
                </button>
                <button onClick={handlePrint} className="print-button">
                    🖨️ طباعة البيان
                </button>
            </div>

            <div className="salary-details-container" ref={printRef}>
                {/*<div className="salary-details-header-section">*/}
                {/*    <div className="company-logo">*/}
                {/*        <div className="logo-placeholder">الشعار</div>*/}
                {/*    </div>*/}
                {/*    <div className="header-text">*/}
                {/*        <h1>شركة التقنية الحديثة</h1>*/}
                {/*        <p>السجل التجاري: 123456789 - هاتف: 011-1234567</p>*/}
                {/*    </div>*/}
                {/*</div>*/}

                <h2 className="salary-details-title">بيان راتب الموظف</h2>

                <div className="salary-info">
                    <p><strong>اسم الموظف:</strong> {employee_full_name}</p>
                    <p><strong>الشهر:</strong> {formattedMonth}</p>
                    <p><strong>الراتب الأساسي:</strong> {current_gross_salary?.toLocaleString()} ل.س</p>
                    <p><strong>رقم البيان:</strong> SAL-{id.padStart(5, '0')}</p>
                    <p><strong>تاريخ الإصدار:</strong> {new Date().toLocaleDateString('ar-EG')}</p>
                    <p><strong>حالة الراتب:</strong> <span className="status-paid">مدفوع</span></p>
                </div>

                <div className="salary-sections">
                    <div className="salary-section">
                        <h3>الزيادات والبدلات</h3>
                        {Object.entries(parsedAllowances).map(([label, value]) => (
                            <div className="salary-row" key={label}>
                                <span>{label}</span>
                                <span className="positive-value">+{value.toLocaleString()} ل.س</span>
                            </div>
                        ))}
                    </div>

                    <div className="salary-section">
                        <h3>الخصومات والاستقطاعات</h3>
                        {Object.entries(parsedDeductions).map(([label, value]) => (
                            <div className="salary-row" key={label}>
                                <span>{label}</span>
                                <span className="negative-value">-{value.toLocaleString()} ل.س</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="salary-total">
                    <strong>صافي الراتب المستحق:</strong> {final_value.toLocaleString()} ليرة سورية
                </div>

                <div className="print-signature">
                    <div className="signature-box">
                        توقيع الموظف
                    </div>
                    <div className="signature-box">
                        توقيع المحاسب
                    </div>
                    <div className="signature-box">
                        توقيع المدير
                    </div>
                </div>

                <div className="company-stamp">
                    <p>ختم وتوقيع الشركة</p>
                </div>
            </div>
        </div>
    );
}
