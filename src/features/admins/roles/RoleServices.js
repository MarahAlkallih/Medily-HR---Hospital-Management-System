// features/roles/roleService.js
import api from '../../../app/Api';

export const getAllRoles = async () => {
    const response = await api.get('/roles');
    console.log(response);
    return response.data;
};

export const createRole = async (data) => {
    const response = await api.post('/roles', data);
    return response.data;
};

export const updateRole = async (id, data) => {
    const response = await api.put(`/roles/${id}`, data);
    return response.data;
};

export const deleteRole = async (id) => {
    const response = await api.delete(`/roles/${id}`);
    return response.data;
};
