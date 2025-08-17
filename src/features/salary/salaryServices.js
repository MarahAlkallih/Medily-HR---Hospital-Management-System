import api from '../../app/Api.js';


export const fetchSalaries = async (filters) => {
    const params = new URLSearchParams();
    if (filters.month) params.append('month', filters.month);
    if (filters.classIds && filters.classIds.length > 0)
        params.append('classIds', filters.classIds.join(','));
    if (filters.jobTitleIds && filters.jobTitleIds.length > 0)
        params.append('jobTitleIds', filters.jobTitleIds.join(','));

   // use the query parameters in the request
    const response = await api.get(`/salaries?${params.toString()}`);

    console.log("API Request:", `/salaries?${params.toString()}`);
    console.log("API Response:", response.data);

    return response.data;
};

export const fetchSalaryDetails = async (id) => {
    const response = await api.get(`/salaries/${id}`);
    console.log(response.data);
    return response.data;
};

export const calculateByClasses = async (classIds,value) => {
    const response = await api.post(`/salaries/classes`, { ids: classIds , recalculate:value});
    return response.data;
};

export const calculateByJobTitles = async (jobTitleIds,value) => {
    const response = await api.post(`/salaries/job_titles`, { ids: jobTitleIds, recalculate:value });
    return response.data;
};

export const calculateByEmployees = async ({ids,recalculate}) => {
    try {
        const response = await api.post(`/salaries/employees`, { ids: ids , recalculate:recalculate });



        return response.data;
    } catch (error) {

        console.error('Error in calculateByEmployees:', error);
        if (error.response) {
            console.error('Response data:', error.response.data);
            console.error('Response status:', error.response.status);
            console.error('Response headers:', error.response.headers);
        }
        throw error;
    }
};

export const calculateByAcademicQualifications = async (aqIds) => {
    const response = await api.post('/salaries/academic_qualifications', { ids: aqIds });
    return response.data;
}
