// src/utils/loanReportPrinter.js
import { toArabicNumbers, formatDate } from '../../utils/formatters.js';


const formatNumber = (num) => {
    if (num === undefined || num === null) return '٠';
    const number = parseFloat(num);
    if (isNaN(number)) return '٠';
    return Math.round(number * 100) / 100;
};


const getLoanType = (type) => {
    return type === 'advanced' ? 'سلفة' : 'شخصي';
};


const getLoanStatus = (status) => {
    switch (status) {
        case 'pending': return { text: 'قيد الدفع', class: 'status-pending' };
        case 'paid': return { text: 'مسدد بالكامل', class: 'status-paid' };
        default: return { text: status, class: 'status-pending' };
    }
};

export const printLoanReport = (loanData, payments) => {
    const printWindow = window.open('', '_blank', 'width=1000,height=600');

    const loanType = getLoanType(loanData.type);
    const statusInfo = getLoanStatus(loanData.status);

    printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>تقرير القرض #${loanData.id}</title>
        <style>
         
          body { 
            font-family: 'Cairo', Tahoma, Geneva, Verdana, sans-serif; 
            margin: 0; 
            padding: 20px;
            direction: rtl;
            font-size: .5rem;
          }
          
          .loan-report-container {
            max-width: 1000px;
            margin: 0 auto;
            padding: 20px;
            color: #333;
            background-color: white;
          }
          
          .loan-report-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
          
          }
          
          .loan-report-logo {
            display: flex;
            align-items: center;
            gap: 7px;
          }
          
          .loan-report-logo h1 {

            color: #050505;
            margin: 0;
          }
          
          .loan-report-meta {
            text-align: left;

            color: #000000;
          }
          
          .loan-report-section {
            margin-bottom: 30px;
            page-break-inside: avoid;
          }
          
          .loan-report-section-title {
            display: flex;
            align-items: center;
            gap: 5px;

            color: #111111;
            border-bottom: 1px solid #eee;
            padding-bottom: 10px;
            margin-bottom: 20px;
          }
          
          .loan-report-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 7px;
            margin-bottom: 20px;
          }
          
          .loan-report-info-item {
            display: flex;
            justify-content: space-between;
            padding: 10px 15px;
            background-color: #f8f9ff;
            border-radius: 8px;
          }
          
          .loan-report-info-item span {
            color: #0a0a0a;
          }
          
          .loan-report-info-item strong {
            color: #1c1a1a;
          }
          
          .loan-report-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;

          }
          
          .loan-report-table th {
            background-color: #f0f0ff;
            padding: 12px 15px;
            text-align: right;
            color: #6c5ce7;
            border: 1px solid #ddd;
          }
          
          .loan-report-table td {
            padding: 10px 15px;
            text-align: right;
            border: 1px solid #eee;
          }
          
          .loan-report-table tr:nth-child(even) {
            background-color: #f9f9ff;
          }
          
          .loan-report-footer {
            margin-top: 50px;
            padding-top: 20px;
            border-top: 1px solid #eee;
            text-align: center;
            color: #777;

          }
          
          .status {
            display: inline-block;
            padding: 5px 12px;
            border-radius: 20px;

          }
          
          .status-pending {
            background-color: rgba(52, 152, 219, 0.15);
            color: #2980b9;
          }
          
          .status-paid {
            background-color: rgba(46, 204, 113, 0.15);
            color: #27ae60;
          }
          
          .print-btn {
            position: fixed;
            top: 10px;
            left: 10px;
            padding: 10px;
            background: #6c5ce7;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
          }
          
          @media print {
            body {
              padding: 0;
              margin: 0;
            }
            
            .print-btn {
              display: none;
            }
          }
        </style>
      </head>
      <body>
        <div class="loan-report-container">
          <header class="loan-report-header">
            <div class="loan-report-logo">
<!--              <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24">-->
<!--                <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/>-->
<!--              </svg>-->
              <h1>تقرير القرض</h1>
            </div>
            <div class="loan-report-meta">
              <div>تاريخ الطباعة: ${formatDate(new Date().toISOString())}</div>
              <div>المرجع: #${loanData.id ? toArabicNumbers(loanData.id) : ''}</div>
            </div>
          </header>

          <section class="loan-report-section">
            <h2 class="loan-report-section-title">
            
            معلومات القرض
            </h2>
            
            <div class="loan-report-grid">
              <div class="loan-report-info-item">
                <span>رقم القرض:</span>
                <strong>#${loanData.id ? toArabicNumbers(loanData.id) : ''}</strong>
              </div>
              
              <div class="loan-report-info-item">
                <span>نوع القرض:</span>
                <strong>${loanType}</strong>
              </div>
              
              <div class="loan-report-info-item">
                <span>قيمة القرض:</span>
                <strong>${formatNumber(loanData.value)} ل.س</strong>
              </div>
              
              <div class="loan-report-info-item">
                <span>القسط الشهري:</span>
                <strong>${formatNumber(loanData.monthly_installment)} ل.س</strong>
              </div>
              
              
              
              <div class="loan-report-info-item">
                <span>تاريخ البداية:</span>
                <strong>${formatDate(loanData.date)}</strong>
              </div>
              
              <div class="loan-report-info-item">
                <span>تاريخ السداد الأخير:</span>
                <strong>${formatDate(loanData.last_payment_date)}</strong>
              </div>
              
              <div class="loan-report-info-item">
                <span>الرصيد المتبقي:</span>
                <strong>${formatNumber(loanData.remaining_balance)} ل.س</strong>
              </div>
              
              <div class="loan-report-info-item">
                <span>حالة القرض:</span>
                <strong class="status ${statusInfo.class}">
                  ${statusInfo.text}
                </strong>
              </div>
            </div>
          </section>

          <section class="loan-report-section">
            <h2 class="loan-report-section-title">
             
             
              معلومات الموظف
            </h2>
            
            <div class="loan-report-grid">
              <div class="loan-report-info-item">
                <span>رقم الموظف:</span>
                <strong>${loanData.employee?.id ? '#' + toArabicNumbers(loanData.employee.id) : '-'}</strong>
              </div>
              
              <div class="loan-report-info-item">
                <span>الاسم الكامل:</span>
                <strong>${loanData.employee?.full_name || '-'}</strong>
              </div>
              
              <div class="loan-report-info-item">
                <span>رقم الهاتف:</span>
                <strong>${loanData.employee?.phone_number || '-'}</strong>
              </div>
              
              <div class="loan-report-info-item">
                <span>العنوان:</span>
                <strong>${loanData.employee?.address || '-'}</strong>
              </div>
              
              <div class="loan-report-info-item">
                <span>الفرع:</span>
                <strong>${loanData.employee?.branch || '-'}</strong>
              </div>
              
              <div class="loan-report-info-item">
                <span>الراتب الحالي:</span>
                <strong>${formatNumber(loanData.employee?.current_gross_salary)} ل.س</strong>
              </div>
              
              <div class="loan-report-info-item">
                <span>تاريخ التعيين:</span>
                <strong>${formatDate(loanData.employee?.participation_date)}</strong>
              </div>
            </div>
          </section>

   

          <section class="loan-report-section">
            <h2 class="loan-report-section-title">
              
              
              سجل الدفعات
            </h2>
            
            <table class="loan-report-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>تاريخ الدفع</th>
                  <th>المبلغ</th>
                
                </tr>
              </thead>
              <tbody>
                ${payments?.map(( payment, index ) => `
                  <tr>
                    <td>${toArabicNumbers(index + 1)}</td>
                    <td>${formatDate(payment.date)}</td>
                    <td>${formatNumber(payment.value)} ل.س</td>
                    
                  </tr>
                `).join('')}
                ${!payments || payments.length === 0 ? `
                  <tr>
                    <td colspan="5" style="text-align: center;">لا توجد مدفوعات مسجلة بعد</td>
                  </tr>
                ` : ''}
              </tbody>
            </table>
          </section>

          <footer class="loan-report-footer">
            <div>تم إنشاء هذا التقرير تلقائياً بتاريخ ${formatDate(new Date().toISOString())}</div>
            <div>جميع الحقوق محفوظة © ${new Date().getFullYear()}</div>
          </footer>
        </div>
        
        <button class="print-btn" onclick="window.print()">
          طباعة التقرير
        </button>
      </body>
    </html>
  `);

    printWindow.document.close();
};
