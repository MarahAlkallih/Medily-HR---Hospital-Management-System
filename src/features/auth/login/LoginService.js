import api from "../../../app/Api.js"

const LoginService = async ( form ) => {
    try{
        const response = await api.post("auth/login", form);
        return response.data;
    }
    catch (error) {
        throw error.response?.data|| {message: "خطأ غير متوقع أثناء تسجيل الدخول"};
    }
}

export default LoginService;
