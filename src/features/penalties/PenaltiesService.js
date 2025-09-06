import api from "../../app/Api.js";
export const CreatePenalty = async (data) => {
    const req = await api.post("/penalties",data);
    return req.data;
}

export const EmployeePenalties = async (empId , params)=>{
    const res=await api.get(`/penalties/employee/${empId}` , {params});
    return res.data;
}

export const GetAllPenalties = async (params = {}) => {
    const res = await api.get("/penalties", { params });
    return res.data;
};

export const GetById=async(id)=>{
    const res=await api.get(`/penalties/${id}`);
    return res.data;

}
export const PatchPenalties=async (id,data)=>{
    const res=await api.patch(`/penalties/updatePenalties/${id}`,data);
    return res.data;
}
export const PatchVerify=async (data)=>{
    const res=await api.patch("/penalties/verify",data);
    return res.data;
}
export const PatchPleat=async (data)=>{
    const res=await api.patch("/penalties/pleat",data);
    return res.data;
}

export const DeletePenalties=async (id)=>{
    const res=await api.delete(`/penalties/${id}`);
    return res.data;
}
