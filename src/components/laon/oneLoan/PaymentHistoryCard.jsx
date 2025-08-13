import { 
  FaHistory, FaCheck, 
} from 'react-icons/fa';


export  const PaymentHistoryCard = ({payments}) => {
    

    const toArabicNumbers = (num) => {
    const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return num.toString().replace(/\d/g, (digit) => arabicNumbers[digit]);
    };


     const formatNumber = (num) => {
      
      const number = parseFloat(num);
      if (isNaN(number)) return '٠';
      
      const rounded = Math.round(number * 100) / 100;
      
    
      
      return rounded;
    };

      const formatDate = (dateString) => {
    if (!dateString) return '-';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ar-EG', options);
  };

    return(
    <div className="detail-card">
      <div className="card-title">
        <FaHistory />
        <h2>سجل المدفوعات</h2>
      </div>
      <div className="payments-table-container">
        <table className="payments-table">
          <thead>
            <tr>
              <th>#</th>
              <th>تاريخ الدفع</th>
              <th>المبلغ</th>
              <th>الحالة</th>
            </tr>
          </thead>
          <tbody>
            {payments.map((payment, index) => (
              <tr key={payment.id}>
                <td>{toArabicNumbers(index + 1)}</td>
                <td>{formatDate(payment.date)}</td>
                <td className="important">{formatNumber(payment.value)} ل.س</td>
                <td>
                  <span className="status status-paid">
                    <FaCheck /> مدفوعة
                  </span>
                </td>
              </tr>
            ))}
            {payments.length === 0 && (
              <tr>
                <td colSpan="4" className="no-payments">
                  لا توجد مدفوعات مسجلة بعد
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}