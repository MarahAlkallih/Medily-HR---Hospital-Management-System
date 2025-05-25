import axios from "axios";


const url = 'http://localhost:3001/';

const api = axios.create({
    baseURL: url,
});

export const setToken =(token) => {
    if (token) {
        api.defaults.headers.common['Authorization'] = 'Bearer ' + token;
    }
    else{
        delete api.defaults.headers.common['Authorization']
    }
};



export default api;