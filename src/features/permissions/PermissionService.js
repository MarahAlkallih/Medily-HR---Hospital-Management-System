import api from "../../app/Api.js";

export const fetchPermissions = async () => {
    const response = await api.get(`/permissions`);
    console.log(response.data);
    return response.data;
}

export const fetchRolePermissions = async (id) => {
    const response = await api.get(`/permissions/role/${id}`);
    console.log(response.data)
    return response.data;
}

export const selectRolesPermissions = async (id,data) => {
    const response = await api.post(`/roles/permissions_to_role/${id}`,data);
    return response.data;
}

