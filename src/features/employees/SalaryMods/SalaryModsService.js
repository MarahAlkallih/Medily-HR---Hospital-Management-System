import api from "../../../app/Api";
export const getAll= async(id)=> {
    const res=await api.get(`/employees/all_mods/${id}`) ;
    console.log(res.data);
    return res.data;
}