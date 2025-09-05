import api from '../../app/Api.js';


export const fetchSalaries = async (filters) => {
    const params = new URLSearchParams();


    if (filters.month) params.append('month', filters.month);

    if (filters.classIds) params.append('classIds', filters.classIds);

    if (filters.jobTitleIds) params.append('jobTitleIds', filters.jobTitleIds);

    if (filters.employee_id) params.append('employee_id', filters.employee_id);



    if (filters.limit) params.append('limit', filters.limit);
    if (filters.page) params.append('page', filters.page);

    const response = await api.get(`/salaries?${params.toString()}`);
    return response.data;
};

export const fetchSalaryDetails = async (id) => {
    const response = await api.get(`/salaries/${id}`);
    console.log(response.data);
    return response.data;
};

export const calculateByClasses = async (classIds,recalculate) => {
    const response = await api.post(`/salaries/classes`, { ids: classIds , recalculate:recalculate});
    return response.data;
};

export const calculateByJobTitles = async ( {jobTitleIds, recalculate}) => {
    const response = await api.post(`/salaries/job_titles`, { ids: jobTitleIds, recalculate:recalculate });
    return response.data;
};

export const calculateByEmployees = async ( ids, recalculate ) => {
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
