import { toArabicNumbers, formatDate } from '../../utils/formatters.js';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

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


const generateLoanReportHTML = (loanData, payments) => {
    const loanType = getLoanType(loanData.type);
    const statusInfo = getLoanStatus(loanData.status);

    return `
        <div id="loan-report-content" style="font-family: 'Cairo', Tahoma, Geneva, Verdana, sans-serif; direction: rtl; padding: 15px; max-width: 900px; margin: 0 auto; font-size: 12px;">
            <header style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #eee;">
                <div style="display: flex; align-items: center; gap: 5px;">
                    <h1 style="font-size: 16px; color: #050505; margin: 0;">تقرير القرض</h1>
                </div>
                <div style="text-align: left; color: #000000; font-size: 11px;">
                    <div>تاريخ الطباعة: ${formatDate(new Date().toISOString())}</div>
                    <div>المرجع: #${loanData.id ? toArabicNumbers(loanData.id) : ''}</div>
                </div>
            </header>

            <section style="margin-bottom: 15px;">
                <h2 style="color: #111111; border-bottom: 1px solid #eee; padding-bottom: 8px; margin-bottom: 12px; font-size: 14px;">
                    معلومات القرض
                </h2>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 5px; margin-bottom: 12px;">
                    <div style="display: flex; justify-content: space-between; padding: 8px 10px; background-color: #f8f9ff; border-radius: 6px; font-size: 11px;">
                        <span style="color: #0a0a0a;">رقم القرض:</span>
                        <strong>#${loanData.id ? toArabicNumbers(loanData.id) : ''}</strong>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; padding: 8px 10px; background-color: #f8f9ff; border-radius: 6px; font-size: 11px;">
                        <span style="color: #0a0a0a;">نوع القرض:</span>
                        <strong>${loanType}</strong>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; padding: 8px 10px; background-color: #f8f9ff; border-radius: 6px; font-size: 11px;">
                        <span style="color: #0a0a0a;">قيمة القرض:</span>
                        <strong>${formatNumber(loanData.value)} ل.س</strong>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; padding: 8px 10px; background-color: #f8f9ff; border-radius: 6px; font-size: 11px;">
                        <span style="color: #0a0a0a;">القسط الشهري:</span>
                        <strong>${formatNumber(loanData.monthly_installment)} ل.س</strong>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; padding: 8px 10px; background-color: #f8f9ff; border-radius: 6px; font-size: 11px;">
                        <span style="color: #0a0a0a;">تاريخ البداية:</span>
                        <strong>${formatDate(loanData.date)}</strong>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; padding: 8px 10px; background-color: #f8f9ff; border-radius: 6px; font-size: 11px;">
                        <span style="color: #0a0a0a;">تاريخ السداد الأخير:</span>
                        <strong>${formatDate(loanData.last_payment_date)}</strong>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; padding: 8px 10px; background-color: #f8f9ff; border-radius: 6px; font-size: 11px;">
                        <span style="color: #0a0a0a;">الرصيد المتبقي:</span>
                        <strong>${formatNumber(loanData.remaining_balance)} ل.س</strong>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; padding: 8px 10px; background-color: #f8f9ff; border-radius: 6px; font-size: 11px;">
                        <span style="color: #0a0a0a;">حالة القرض:</span>
                        <strong style="display: inline-block; padding: 3px 8px; border-radius: 15px; font-size: 10px; background-color: ${statusInfo.class === 'status-pending' ? 'rgba(52, 152, 219, 0.15)' : 'rgba(46, 204, 113, 0.15)'}; color: ${statusInfo.class === 'status-pending' ? '#2980b9' : '#27ae60'};">
                            ${statusInfo.text}
                        </strong>
                    </div>
                </div>
            </section>

            <section style="margin-bottom: 15px;">
                <h2 style="color: #111111; border-bottom: 1px solid #eee; padding-bottom: 8px; margin-bottom: 12px; font-size: 14px;">
                    معلومات الموظف
                </h2>
                
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 5px; margin-bottom: 12px;">
                    <div style="display: flex; justify-content: space-between; padding: 8px 10px; background-color: #f8f9ff; border-radius: 6px; font-size: 11px;">
                        <span style="color: #0a0a0a;">رقم الموظف:</span>
                        <strong>${loanData.employee?.id ? '#' + toArabicNumbers(loanData.employee.id) : '-'}</strong>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; padding: 8px 10px; background-color: #f8f9ff; border-radius: 6px; font-size: 11px;">
                        <span style="color: #0a0a0a;">الاسم الكامل:</span>
                        <strong>${loanData.employee?.full_name || '-'}</strong>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; padding: 8px 10px; background-color: #f8f9ff; border-radius: 6px; font-size: 11px;">
                        <span style="color: #0a0a0a;">رقم الهاتف:</span>
                        <strong>${loanData.employee?.phone_number || '-'}</strong>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; padding: 8px 10px; background-color: #f8f9ff; border-radius: 6px; font-size: 11px;">
                        <span style="color: #0a0a0a;">العنوان:</span>
                        <strong>${loanData.employee?.address || '-'}</strong>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; padding: 8px 10px; background-color: #f8f9ff; border-radius: 6px; font-size: 11px;">
                        <span style="color: #0a0a0a;">الفرع:</span>
                        <strong>${loanData.employee?.branch || '-'}</strong>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; padding: 8px 10px; background-color: #f8f9ff; border-radius: 6px; font-size: 11px;">
                        <span style="color: #0a0a0a;">الراتب الحالي:</span>
                        <strong>${formatNumber(loanData.employee?.current_gross_salary)} ل.س</strong>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; padding: 8px 10px; background-color: #f8f9ff; border-radius: 6px; font-size: 11px;">
                        <span style="color: #0a0a0a;">تاريخ التعيين:</span>
                        <strong>${formatDate(loanData.employee?.participation_date)}</strong>
                    </div>
                </div>
            </section>

            <section style="margin-bottom: 15px;">
                <h2 style="color: #111111; border-bottom: 1px solid #eee; padding-bottom: 8px; margin-bottom: 12px; font-size: 14px;">
                    سجل الدفعات
                </h2>
                
                <table style="width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11px;">
                    <thead>
                        <tr>
                            <th style="background-color: #f0f0ff; padding: 8px 10px; text-align: right; color: #6c5ce7; border: 1px solid #ddd;">#</th>
                            <th style="background-color: #f0f0ff; padding: 8px 10px; text-align: right; color: #6c5ce7; border: 1px solid #ddd;">تاريخ الدفع</th>
                            <th style="background-color: #f0f0ff; padding: 8px 10px; text-align: right; color: #6c5ce7; border: 1px solid #ddd;">المبلغ</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${payments?.map(( payment, index ) => `
                            <tr style="${index % 2 === 0 ? 'background-color: #f9f9ff;' : ''}">
                                <td style="padding: 6px 8px; text-align: right; border: 1px solid #eee;">${toArabicNumbers(index + 1)}</td>
                                <td style="padding: 6px 8px; text-align: right; border: 1px solid #eee;">${formatDate(payment.date)}</td>
                                <td style="padding: 6px 8px; text-align: right; border: 1px solid #eee;">${formatNumber(payment.value)} ل.س</td>
                            </tr>
                        `).join('')}
                        ${!payments || payments.length === 0 ? `
                            <tr>
                                <td colspan="3" style="text-align: center; padding: 10px; border: 1px solid #eee;">لا توجد مدفوعات مسجلة بعد</td>
                            </tr>
                        ` : ''}
                    </tbody>
                </table>
            </section>

            <footer style="margin-top: 20px; padding-top: 10px; border-top: 1px solid #eee; text-align: center; color: #777; font-size: 10px;">
                <div>تم إنشاء هذا التقرير تلقائياً بتاريخ ${formatDate(new Date().toISOString())}</div>
                <div>جميع الحقوق محفوظة © ${new Date().getFullYear()}</div>
            </footer>
        </div>
    `;
};


export const downloadLoanReportPDF = async (loanData, payments) => {
    try {

        const tempDiv = document.createElement('div');
        tempDiv.style.position = 'absolute';
        tempDiv.style.left = '-9999px';
        tempDiv.style.width = '900px';
        tempDiv.innerHTML = generateLoanReportHTML(loanData, payments);

        document.body.appendChild(tempDiv);


        const canvas = await html2canvas(tempDiv, {
            scale: 2,
            useCORS: true,
            logging: false,
            width: 900,
            windowWidth: 900
        });


        document.body.removeChild(tempDiv);


        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgWidth = 210;
        const imgHeight = canvas.height * imgWidth / canvas.width;


        pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);


        const fileName = `تقرير_القرض_${loanData.id}_${new Date().toISOString().slice(0, 10)}.pdf`;
        pdf.save(fileName);

        return true;
    } catch (error) {
        console.error('خطأ في إنشاء PDF:', error);
        return false;
    }
};
