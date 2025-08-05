export const handleApiError = (error) => {

    console.error('API Error:', error);


    if (error.response) {

        return error.response.data?.message ||
            error.response.data?.error ||
            `خطأ في الخادم: ${error.response.status}`;
    } else if (error.request) {

        return 'لا يوجد استجابة من الخادم';
    } else {

        return error.message || 'حدث خطأ غير متوقع';
    }
};
