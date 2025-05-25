import axios from "axios";


const url = 'http://localhost:3001/';

const api = axios.create({
    baseURL: url,
    timeout: 5000,
});

export const setToken =(token) => {
    if (token) {
        api.defaults.headers.common['Authorization'] = 'Bearer ' + token;
    }
    else{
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