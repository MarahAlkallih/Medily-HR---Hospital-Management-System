import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getSalaryDetails } from '../../../features/salary/salarySlice';
import './SalaryDetails.css';
import { CircularProgress, LinearProgress } from '@mui/material';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export default function SalaryDetails() {
    const { id } = useParams();
    const numericId = Number(id);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const salary = useSelector(state => state.salary.details);
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');
    const [downloading, setDownloading] = useState(false);
    const [progress, setProgress] = useState(0);
    const reportRef = useRef();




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

    const handleDownloadPDF = () => {
        const input = reportRef.current;
        if (!input) return;

        setDownloading(true);
        setProgress(20);

        html2canvas(input, { scale: 2 })
            .then((canvas) => {
                setProgress(60);

                const imgData = canvas.toDataURL('image/png');
                const pdf = new jsPDF('p', 'mm', 'a4');
                const imgWidth = 210;
                const pageHeight = 297;
                const imgHeight = (canvas.height * imgWidth) / canvas.width;

                let heightLeft = imgHeight;
                let position = 0;

                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;

                while (heightLeft > 0) {
                    position = heightLeft - imgHeight;
                    pdf.addPage();
                    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                    heightLeft -= pageHeight;
                }

                setProgress(90);
                pdf.save(`salary-report-${id}.pdf`);
                setProgress(100);

                setTimeout(() => {
                    setDownloading(false);
                    setProgress(0);
                }, 1000);
            })
            .catch((err) => {
                console.error("PDF generation failed:", err);
                setDownloading(false);
            });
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


    const { employee_full_name, final_value, allowances, deductions, month, current_gross_salary, message } = salary;
    const parsedAllowances = typeof allowances === 'string' ? JSON.parse(allowances) : allowances || {};
    const parsedDeductions = typeof deductions === 'string' ? JSON.parse(deductions) : deductions || {};
    const formattedMonth = formatMonth(month);


    return (
        <div className="salary-details-page">
            <div className="salary-details-actions">
                <button onClick={() => navigate(-1)} className="back-button">
                    الرجوع
                </button>

                <button onClick={handleDownloadPDF} className="print-button">
                     تحميل PDF
                </button>
            </div>

            {downloading && (
                <div className="download-progress">
                    <LinearProgress variant="determinate" value={progress} />
                    <p>جاري إنشاء ملف PDF... {progress}%</p>
                </div>
            )}

            <div className="salary-details-container" ref={reportRef}>
                <h2 className="salary-details-title">بيان راتب الموظف</h2>

                <div className="salary-info">
                    {/*<p><strong>اسم الموظف:</strong> {employee_full_name}</p>*/}
                    <p><strong>الشهر:</strong> {formattedMonth}</p>
                    <p><strong>الراتب الأساسي:</strong> {current_gross_salary?.toLocaleString()} ل.س</p>
                    <p><strong>رقم البيان:</strong> SAL-{id.padStart(5, '0')}</p>
                    <p><strong>تاريخ الإصدار:</strong> {new Date().toLocaleDateString('ar-EG')}</p>
                    <p><strong>حالة الراتب:</strong> <span className="status-paid">مدفوع</span></p>
                </div>

                {message && (
                    <div className="salary-message">
                        <strong>ملاحظات:</strong>
                        <p>{message}</p>
                    </div>
                )}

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
                    <div className="signature-box">توقيع الموظف</div>
                    <div className="signature-box">توقيع المحاسب</div>
                    <div className="signature-box">توقيع المدير</div>
                </div>

                <div className="company-stamp">
                    <p>ختم وتوقيع الشركة</p>
                </div>
            </div>
        </div>
    );
}
