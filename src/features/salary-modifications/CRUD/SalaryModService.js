import api from "../../../app/Api.js";

export const fetchSalaryMod = async (type) => {

    const response = await api.get('/salary-modifications'+`?mod_type=${type}`);
    return response.data;
}

export const fetchSalaryModById = async (id) => {
    const response = await api.get('/salary-modifications/' + id);
    return response.data;
}

export const createSalaryMod = async (salaryMod) => {
    const response = await api.post('/salary-modifications', salaryMod);
    return response.data;
}

export const updateSalaryMod = async (id,salaryMod) => {
    const response = await api.patch('/salary-modifications/' + id, salaryMod);
    return response.data;
}

export const removeSalaryMod = async (id) => {
    const response = await api.delete('/salary-modifications/' + id);
    return response.data;
}

