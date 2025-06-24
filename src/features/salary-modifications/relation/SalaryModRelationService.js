import api from "../../../app/Api.js";

const API_BASE = "/salary-modifications";

// Classes
export const fetchClassesBySalaryMod = async (classId) => {
    const response = await api.get(`${API_BASE}/classes/${classId}`);
    console.log(response.data);
    return response.data.classes;
};

export const updateClassesForSalaryMod = async ({ classId, ids }) => {
    const response = await api.post(`${API_BASE}/classes/${classId}`, { ids });
    return response.data;
};

// Job Titles
export const fetchJobTitlesBySalaryMod = async (jobTitleId) => {
    const response = await api.get(`${API_BASE}/jobTitles/${jobTitleId}`);
    console.log(response.data);
    return response.data.jobTitles;
};

export const updateJobTitlesForSalaryMod = async ({ jobTitleId, ids }) => {
    const response = await api.post(`${API_BASE}/jobTitles/${jobTitleId}`, { ids });
    return response.data;
};

// Academic Qualifications
export const fetchAcademicModsBySalaryMod = async (academicId) => {
    const response = await api.get(`${API_BASE}/academicQualifications/${academicId}`);
    console.log(response.data);
    return response.data;
};

export const updateAcademicModsForSalaryMod = async ({ academicId, ids }) => {
    const response = await api.post(`${API_BASE}/academicQualifications/${academicId}`, { ids });
    return response.data;
};

