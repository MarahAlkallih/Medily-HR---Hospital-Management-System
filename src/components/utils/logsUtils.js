
export const getStatusMessage = (statusCode) => {
    const statusMessages = {
        200: "نجاح",
        201: "تم الإنشاء",
        202: "مقبول",
        204: "لا محتوى",
        400: "طلب غير صالح",
        401: "غير مصرح",
        403: "ممنوع",
        404: "غير موجود",
        405: "طريقة غير مسموحة",
        409: "تعارض",
        500: "خطأ داخلي في الخادم",
        502: "بوابة خاطئة",
        503: "الخدمة غير متوفرة"
    };

    return statusMessages[statusCode] || `حالة غير معروفة (${statusCode})`;
};


export const getStatusIcon = (statusCode) => {
    if (statusCode >= 200 && statusCode < 300) {
        return "fas fa-check-circle";
    } else if (statusCode >= 400 && statusCode < 500) {
        return "fas fa-exclamation-triangle";
    } else if (statusCode >= 500) {
        return "fas fa-exclamation-circle";
    } else {
        return "fas fa-info-circle";
    }
};


export const formatDateTime = (dateString) => {
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('ar-EG', options);
};


export const getStatusColor = (statusCode) => {
    if (statusCode >= 200 && statusCode < 300) return '#4caf50';
    if (statusCode >= 400 && statusCode < 500) return '#f44336';
    if (statusCode >= 500) return '#ff9800';
    return '#2196f3';
};
