import { 
    FaChartLine, 
  FaHistory,  FaMoneyCheck, FaFlagCheckered, 
  FaCalendarAlt,  FaListOl, 
  FaFile
} from 'react-icons/fa';

export const PaymentScheduleCard = ({loanData,payments}) => {

      const formatDate = (dateString) => {
    if (!dateString) return '-';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ar-EG', options);
  };

  const calculateInstallments = () => {
    if (!loanData.value || !loanData.monthly_installment) return 'غير متاح';

    const installments = Math.ceil(loanData.value / loanData.monthly_installment);
    return `${toArabicNumbers(installments)} قسط`;
  };

  const toArabicNumbers = (num) => {
  const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return num.toString().replace(/\d/g, (digit) => arabicNumbers[digit]);
};


    return(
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
            <div className="step-label">بدء القرض</div>
            <div className="step-date">{formatDate(loanData.date)}</div>
          </div>
          <div className="timeline-step">
            <div className={`step-icon ${loanData.status === 'paid' || payments.length > 0 ? 'active' : ''}`}>
              <FaMoneyCheck />
            </div>
            <div className="step-label">بدء السداد</div>
            <div className="step-date">
              {payments.length > 0 ? 
                formatDate(payments[0].date) : 
                (loanData.status === 'pending' ? 'قريباً' : '-')}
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
                '-'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}