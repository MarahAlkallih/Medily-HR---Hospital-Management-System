import api from "../../app/Api.js";

export const fetchContracts = async () => {
    const response = await api.get('/contracts');
    return response.data;
}

export const createContract = async (data) => {
    const response = await api.post('/contracts', data);
    return response.data;
}

export const updateContract = async (id, data) => {
    const response = await api.patch(`/contracts/${id}`, data);
    return response.data;
}

export const removeContract = async (id) => {
    const response = await api.delete(`/contracts/${id}`);
    return response.data;
}