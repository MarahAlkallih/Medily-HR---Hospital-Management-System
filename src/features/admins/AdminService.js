import api from "../../app/Api.js";


export const createAdmin =async(data) =>{
    console.log(data);
    const response = await api.post('/admins/create', data);
    return response.data;
}
