import api from "../../../app/Api";
export const getAll= async(id)=> {
    const res=await api.get(`/employees/all_mods/${id}`) ;
    console.log(res.data);
    return res.data;
}
export const addModsForEmp=async (empId,id)=>{
    try{
 const req=await api.post(`/employees/mods/add/${empId}`,id);
 console.log(req.data);
 return req.data;
    }
    catch(error){
        throw error?.response?.data || { message: "خطأ غير متوقع" }; // ✅ صح


    }
   
}
export const deleteMods = async (empId, id) => {
  try {
    const res = await api.delete(`/employees/mods/remove/${empId}`, {
      data: id, 
    });
    return res.data;
  } catch (error) {
    throw error?.response?.data || { message: "خطأ غير متوقع" };
  }
};
