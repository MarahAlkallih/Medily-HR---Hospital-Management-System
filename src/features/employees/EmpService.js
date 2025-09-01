import api from "../../app/Api";


export const FetchEmpService = async (page = 1, limit = 10, name = '') => {
    try {
        const params = {
            page,
            limit
        };

         if (name) {
            params.name = name;
        }

        const response = await api.get('/employees', { params });
        return response.data;
    } catch(error) {
        throw error.response?.data || {message: "خطأ غير متوقع أثناء جلب البيانات"}
    }
}

export const GetByIDSevice=async (id)=>{
  try{
    const response =await api.get(`/employees/${id}`);
    // console.log(response.data);
    return response.data;

  }
  catch(error){
  throw error?.response?.data || {message: "خطأ غير متوقع  "}
  }
}
export const AddEmpService=async (employee)=>{
    try{
        console.log(employee);
    const req= await api.post('/employees',employee);
    // console.log(req.data);
    return req.data;
  }catch (error){
    throw error?.response?.data || {message: "خطأ غير متوقع  "}

  }
}
export const EditEmpService=async (id,data)=>{
   try{
    const req= await api.patch(`/employees/${id}`,data);
    console.log(req.data);
    return req.data;
  }catch (error){
    throw error?.response?.data || {message: "خطأ غير متوقع  "}

  }
}

export const DeleteEmpService=async (id)=>{
  try{
    const req= await api.delete(`/employees/${id}`);
    return req.data;
  }catch (error){
    throw error.req?.data || {message: "خطأ غير متوقع"} 

  }
}
