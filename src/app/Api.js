import axios from "axios";
import Cookies from "js-cookie";

const url = import.meta.env.VITE_BASE_URL;

const api = axios.create({
    baseURL: url,
    timeout: 10000,
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "any-value"
    },
    withCredentials: true
});


export const setToken = (token) => {
    if (token) {
        Cookies.set("token", token, {
            secure: window.location.protocol === "https:",
            sameSite: "Strict"
        });
        api.defaults.headers.common["Authorization"] = "Bearer " + token;
    } else {
        Cookies.remove("token");
        delete api.defaults.headers.common["Authorization"];
    }
};


api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            Cookies.remove("token");
            delete api.defaults.headers.common["Authorization"];
            window.location.replace("/login");
            return Promise.reject(
                "انتهت صلاحية الجلسة، الرجاء تسجيل الدخول مجددًا"
            );
        }
        return Promise.reject(error);
    }
);

export default api;
