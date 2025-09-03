import axios from "axios";


const url =" https://mongrel-adapted-hopefully.ngrok-free.app/"
//import.meta.env.VITE_BASE_URL;

const api = axios.create({
    baseURL: url,
    timeout: 10000,
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "any-value"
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
