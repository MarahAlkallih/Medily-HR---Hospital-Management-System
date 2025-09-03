import api from "../../app/Api.js";


export const createAdmin =async(data) =>{
    console.log(data);
    const response = await api.post('/admins/create', data);
    return response.data;
}

export const getAdmins = async () =>{
   const response = await api.get('/admins')
   return response.data;
}

export const getOneAdmin = async(id) =>{
    const response = await api.get(`/admins/${id}`);
    return response.data;
}

export const editAdminRole = async (id,data) =>{
    console.log(data)
    const response = await api.patch(`/admins/update_role/${id}`, data);
    return response.data;
}

export const deleteAdmin = async (id) =>{
    const response = await api.delete(`/admins/${id}`);
    return response.data;
}

