import React, { useEffect, useState } from 'react';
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

    useEffect(() => {
        const numericId = Number(id);
        if (isNaN(numericId)) {
            setError('رقم المعرف غير صالح');
            setStatus('failed');
            return;
        }

        setStatus('loading');
        console.log(salary)
        dispatch(getSalaryDetails(numericId))
            .unwrap()
            .then(() => setStatus('succeeded'))
            .catch((err) => {
                console.error(err);
                setError('فشل في تحميل تفاصيل الراتب');
                setStatus('failed');
            });
    }, [dispatch, id]);

    if (status === 'loading') {
        return <div className="salary-details-loading">جاري التحميل...</div>;
    }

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

    const { employee, final_value, allowances, deductions, month } = salary;

    return (
        <div className="salary-details-container">
            <h2 className="salary-details-title">تفاصيل راتب الموظف</h2>

            <div className="salary-info-card">
                <div><strong>الاسم:</strong> {employee?.full_name || 'غير معروف'}</div>
                <div><strong>الفئة:</strong> {employee?.class_id}</div>
                <div><strong>المسمى الوظيفي:</strong> {employee?.job_title_id}</div>
                <div><strong>الشهر:</strong> {new Date(month).toLocaleDateString('ar-EG', { month: 'long', year: 'numeric' })}</div>
                <div><strong>الراتب النهائي:</strong> {final_value.toLocaleString()} SYP</div>
            </div>

            <div className="salary-breakdown">
                <h3>الزيادات (العلاوات)</h3>
                {(() => {
                    console.log(allowances)
                    const parsed = typeof allowances === 'string' ? JSON.parse(allowances) : allowances;
                    return parsed && Object.entries(parsed).map(([label, value]) => (
                        <div key={label} className="breakdown-item">
                            <span>{label}</span>
                            <span>{value.toLocaleString()} SYP</span>
                        </div>
                    ));
                })()}

                <h3>الخصومات</h3>
                {(() => {
                    const parsed = typeof deductions === 'string' ? JSON.parse(deductions) : deductions;
                    return parsed && Object.entries(parsed).map(([label, value]) => (
                        <div key={label} className="breakdown-item deduction">
                            <span>{label}</span>
                            <span>-{value.toLocaleString()} SYP</span>
                        </div>
                    ));
                })()}
            </div>

            <button className="back-button" onClick={() => navigate(-1)}>رجوع</button>
        </div>
    );
}
