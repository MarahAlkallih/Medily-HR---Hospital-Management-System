import api from "../../app/Api.js";

export const fetchAQ =async () =>{
    const response = await  api.get('/academicQualifications');
    console.log(response.data);
    return response.data;
}

export const createAQ = async (data) => {
    const response = await api.post('/academicQualifications', data);
    return response.data;
}

export const updateAQ = async (id,data) => {
    const response = await api.patch(`/academicQualifications/${id}`, data);
    return response.data;
}

export const removeAQ = async (id) => {
    const response = await api.delete(`/academicQualifications/${id}`);
    return response.data;
}

