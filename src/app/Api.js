import axios from "axios";
import {useDispatch} from "react-redux";


const url = 'https://f00f-2a0d-3344-3107-5a10-00-586.ngrok-free.app/';

const api = axios.create({
    baseURL: url,
    timeout: 5000,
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
    (error)=>{
        if(error.response && error.response.status === 401){
            console.error(error);
        }
        return Promise.reject(error);
    }

)

export default api;
