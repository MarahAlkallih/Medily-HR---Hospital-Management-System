import api from "../../app/Api.js";
export const CreatePenalty = async (data) => {
    const req = await api.post("/penalties",data);
    return req.data;
}
export const GetAllPenalties=async()=>{
    const res=await api.get("/penalties");
    return res.data;
}
export const GetById=async(id)=>{
    const res=await api.get(`/penalties/${id}`);
    return res.data;

}
export const PatchPenalties=async (id,data)=>{
    const res=await api.patch(`/penalties/${id}`,data);
    return res.data;
}
export const DeletePenalties=async (id)=>{
    const res=await api.delete(`/penalties/${id}`);
    return res.data;
}