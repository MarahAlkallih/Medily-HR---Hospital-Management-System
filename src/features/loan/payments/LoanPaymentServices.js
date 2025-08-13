import api from "../../../app/Api.js";

export const fetchAllPayments = async (id) => {
    
}

export const fetchPaymentById = async (id) => {
    const response = await api.post(`/loans/payments/${id}`);
    return response.data;
}

