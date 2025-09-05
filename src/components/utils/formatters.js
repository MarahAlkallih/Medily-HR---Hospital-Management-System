
export const formatNumber = (num) => {
    return new Intl.NumberFormat('ar-SY', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(num || 0);
};

export const formatCurrency = (amount) => {
    return `${formatNumber(amount)} ل.س`;
};

export const formatDate = (dateString) => {
    if (!dateString) return '';

    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    return new Date(dateString).toLocaleDateString('ar-EG', options);
};


export const toArabicNumbers = (num) => {
    const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return num.toString().replace(/\d/g, (digit) => arabicNumbers[digit]);
};

