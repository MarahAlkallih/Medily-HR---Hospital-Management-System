import { 
    FaUserTie,  FaTag,  
    FaIdCard, FaPhone, 
  FaMapMarkerAlt, FaBuilding, FaMoneyBill, 
  FaCalendarDay 
} from 'react-icons/fa';

export const EmployeeInfoCard = ({loanData}) => {

      const formatDate = (dateString) => {
    if (!dateString) return '-';
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('ar-EG', options);
  };

   const formatNumber = (num) => {
      
      const number = parseFloat(num);
      if (isNaN(number)) return '٠';
      
      const rounded = Math.round(number * 100) / 100;
      
    
      
      return rounded;
    };

    const toArabicNumbers = (num) => {
  const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return num.toString().replace(/\d/g, (digit) => arabicNumbers[digit]);
};
    
    return(
    <div className="detail-card">
      <div className="card-title">
        <FaUserTie />
        <h2>معلومات الموظف</h2>
      </div>
      <div className="info-grid">
        <div className="info-item">
          <span className="info-label"><FaTag /> رقم الموظف</span>
          <span className="info-value">#{loanData.employee?.id ? toArabicNumbers(loanData.employee.id) : 'غير متاح'}</span>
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
          <span className="info-label"><FaMoneyBill /> الراتب الحالي</span>
          <span className="info-value">{formatNumber(loanData.employee?.current_gross_salary)} ل.س</span>
        </div>
        <div className="info-item">
          <span className="info-label"><FaCalendarDay /> تاريخ التعيين</span>
          <span className="info-value">{formatDate(loanData.employee?.participation_date)}</span>
        </div>
      </div>
    </div>
  );
}