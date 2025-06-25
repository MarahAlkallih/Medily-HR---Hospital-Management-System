import api from "../../../app/Api.js";

const API_BASE = "/salary-modifications";

// Classes
export const fetchClassesBySalaryMod = async (classId) => {
    const response = await api.get(`${API_BASE}/classes/${classId}`);
    console.log(response.data);
    return response.data.classes;
};

export const updateClassesForSalaryMod = async ({ salaryModId, ids }) => {
    console.log(salaryModId,ids);
    const response = await api.post(`${API_BASE}/classes/${salaryModId}`, { ids });
    return response.data;
};

// Job Titles
export const fetchJobTitlesBySalaryMod = async (salaryModId) => {

    const response = await api.get(`${API_BASE}/jobTitles/${salaryModId}`);
    console.log(response.data);
    return response.data.jobTitles;
};

export const updateJobTitlesForSalaryMod = async ({ salaryModId, ids }) => {
    console.log(salaryModId,ids);
    const response = await api.post(`${API_BASE}/jobTitles/${salaryModId}`, { ids });
    return response.data;
};

// Academic Qualifications
export const fetchAcademicModsBySalaryMod = async (academicId) => {
    const response = await api.get(`${API_BASE}/academicQualifications/${academicId}`);
    console.log(response.data);
    return response.data;
};

export const updateAcademicModsForSalaryMod = async ({ salaryModId, ids }) => {
    console.log(salaryModId,ids);
    const response = await api.post(`${API_BASE}/academicQualifications/${salaryModId}`, { ids });
    return response.data;
};

