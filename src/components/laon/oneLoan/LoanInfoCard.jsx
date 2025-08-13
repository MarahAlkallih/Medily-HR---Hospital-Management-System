import { 
  FaInfoCircle, 
  FaCalendarAlt, FaTag, FaTasks, FaMoneyBillWave, FaCoins, 
  FaBalanceScale, FaCalendarCheck 
  
} from 'react-icons/fa';

export const LoanInfoCard = ({loanData}) => {
    
     const formatDate = (dateString) => {
    if (!dateString) return '-';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ar-EG', options);
  };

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


   const formatNumber = (num) => {
      
      const number = parseFloat(num);
      if (isNaN(number)) return '٠';
      
      const rounded = Math.round(number * 100) / 100;
      
    
      
      return rounded;
    };

    return(
    <div className="detail-card">
      <div className="card-title">
        <FaInfoCircle />
        <h2>معلومات القرض</h2>
      </div>
      <div className="info-grid">
        <div className="info-item">
          <span className="info-label"><FaTag /> رقم القرض</span>
          <span className="info-value">#{loanData.id}</span>
        </div>
        <div className="info-item">
          <span className="info-label"><FaCalendarAlt /> تاريخ البدء</span>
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
          <span className="info-label"><FaBalanceScale /> الرصيد المتبقي</span>
          <span className="info-value important">{formatNumber(loanData.remaining_balance)} ل.س</span>
        </div>
        <div className="info-item">
          <span className="info-label"><FaCalendarCheck /> تاريخ السداد الأخير</span>
          <span className="info-value">{formatDate(loanData.last_payment_date)}</span>
        </div>
      </div>
    </div>
  );
}