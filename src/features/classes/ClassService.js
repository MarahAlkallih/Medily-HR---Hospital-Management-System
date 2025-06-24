import api from "../../app/Api.js";

export const fetchClasses =async () =>{
    const response = await  api.get('/classes');
    console.log(response.data);
    return response.data;
}

export const createClass = async (data) => {
    const response = await api.post('/classes', data);
    return response.data;
}

export const updateClass = async (id,data) => {
    const response = await api.patch(`/classes/${id}`, data);
    return response.data;
}

export const removeClass = async (id) => {
    const response = await api.delete(`/classes/${id}`);
    return response.data;
}

