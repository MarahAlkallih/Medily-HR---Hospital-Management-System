import api from "../../app/Api";
const FetchEmpService=async (token)=>{
    
    try{
        const response=await api.get("url");
        return response.data;

    }catch(error){
      throw error.response?.data|| {message: "خطأ غير متوقع أثناء جلب البيانات"}   

    }
}
export default FetchEmpService;