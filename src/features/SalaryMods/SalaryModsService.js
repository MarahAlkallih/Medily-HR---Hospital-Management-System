import api from "../../app/Api.js";
export const getAll= async(id)=> {
    const res=await api.get(`/employees/all_mods/${id}`) ;
    console.log(res.data);
    return res.data;
}
