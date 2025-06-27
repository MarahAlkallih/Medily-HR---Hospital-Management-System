import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getSalaryDetails } from '../../features/salary/salarySlice';
import './SalaryDetails.css';

export default function SalaryDetails() {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const salary = useSelector(state => state.salary.details);
    const [status, setStatus] = useState('idle');
    const [error, setError] = useState('');
    const printRef = useRef();

    useEffect(() => {
        const numericId = Number(id);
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
        const printContents = printRef.current.innerHTML;
        const originalContents = document.body.innerHTML;
        document.body.innerHTML = printContents;
        window.print();
        document.body.innerHTML = originalContents;
        window.location.reload();
    };

    if (status === 'loading') return <div className="salary-details-loading">جاري التحميل...</div>;
    if (status === 'failed') {
        return (
            <div className="salary-details-error">
                <p>{error}</p>
                <button onClick={() => navigate(-1)}>الرجوع</button>
            </div>
        );
    }

    if (!salary) {
        return (
            <div className="salary-details-empty">
                <p>لا توجد بيانات.</p>
                <button onClick={() => navigate(-1)}>الرجوع</button>
            </div>
        );
    }

    const { employee_full_name, final_value, allowances, deductions, month, current_gross_salary } = salary;
    const parsedAllowances = typeof allowances === 'string' ? JSON.parse(allowances) : allowances;
    const parsedDeductions = typeof deductions === 'string' ? JSON.parse(deductions) : deductions;

    return (
        <div className="salary-details-page">
            <div className="salary-details-actions">
                <button onClick={() => navigate(-1)}>رجوع</button>
                <button onClick={handlePrint}>🖨️ طباعة البيان</button>
            </div>

            <div className="salary-details-container" ref={printRef}>
                <h2 className="salary-details-title">بيان راتب</h2>

                <div className="salary-info">
                    <p><strong>اسم الموظف:</strong> {employee_full_name}</p>
                    <p><strong>الشهر:</strong> {new Date(month).toLocaleDateString('ar-EG', { month: 'long', year: 'numeric' })}</p>
                    <p><strong>الراتب الأساسي:</strong> {current_gross_salary?.toLocaleString()} ل.س</p>
                </div>

                <div className="salary-section">
                    <h3>الزيادات</h3>
                    {Object.entries(parsedAllowances).map(([label, value]) => (
                        <div className="salary-row" key={label}>
                            <span>{label}</span>
                            <span>{value.toLocaleString()} ل.س</span>
                        </div>
                    ))}
                </div>

                <div className="salary-section">
                    <h3>الخصومات</h3>
                    {Object.entries(parsedDeductions).map(([label, value]) => (
                        <div className="salary-row" key={label}>
                            <span>{label}</span>
                            <span>-{value.toLocaleString()} ل.س</span>
                        </div>
                    ))}
                </div>

                <div className="salary-total">
                    <strong>الراتب النهائي:</strong> {final_value.toLocaleString()} ل.س
                </div>
                <div className="print-signature">
                    التوقيع: ..................................................
                </div>
            </div>
        </div>
    );
}
