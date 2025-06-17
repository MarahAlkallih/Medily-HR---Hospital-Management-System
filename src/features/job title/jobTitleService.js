import api from "../../app/Api.js";

export const fetchJobTitles =async () =>{
    const response = await  api.get('/job-titles');
    console.log(response);
    return response.data;
}

export const createJobTitle = async (data) => {
    const response = await api.post('/job-titles', data);
    return response.data;
}

export const updateJobTitle = async (id,data) => {
    const response = await api.patch(`/job-titles/${id}`, data);
    return response.data;
}

export const deleteJobTitle = async (id) => {
    const response = await api.delete(`/job-titles/${id}`);
    return response.data;
}

