import axios from "axios";


const url = 'https://6037-2a0d-3344-3107-5a08-00-586.ngrok-free.app';

const api = axios.create({
    baseURL: url,
    timeout: 5000,
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json", // أضف هذا السطر
        "ngrok-skip-browser-warning": "any-value" // حل لمشكلة ngrok
    }
});

export const setToken =(token) => {
    if (token) {
        api.defaults.headers.common['Authorization'] = 'Bearer ' + token;
        localStorage.setItem("token", token);
    }
    else{
        localStorage.removeItem("token");
        delete api.defaults.headers.common['Authorization']
    }
};

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {

            localStorage.removeItem("token");
            delete api.defaults.headers.common['Authorization'];


            window.location.replace("/login");

            return Promise.reject("انتهت صلاحية الجلسة، الرجاء تسجيل الدخول مجددًا");
        }
        return Promise.reject(error);
    }
);


export default api;
