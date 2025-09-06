import api from "../../../app/Api";


export const getAll = async (id) => {
    try {
        const res = await api.get(`/employees/all_mods/${id}`);
        return res.data;
    } catch (error) {
        throw error?.response?.data || { message: "خطأ غير متوقع أثناء جلب المحددات العامة" };
    }
};


export const getDirect = async (id) => {
    try {
        const res = await api.get(`/employees/mods/${id}`);
        return res.data;

    } catch (error) {
        throw error?.response?.data || { message: "خطأ غير متوقع أثناء جلب المحددات المباشرة" };
    }
};


export const addModsForEmp = async (empId, id) => {
    try {
        const res = await api.post(`/employees/mods/add/${empId}`, { id: Number(id) });
        return res.data;
    } catch (error) {
        throw error?.response?.data || { message: "خطأ غير متوقع أثناء إضافة المحدد" };
    }
};


export const deleteMods = async (empId, id) => {
    try {
        const res = await api.delete(`/employees/mods/remove/${empId}`, {
            data: { id: Number(id) },
        });
        return res.data;
    } catch (error) {
        throw error?.response?.data || { message: "خطأ غير متوقع أثناء حذف المحدد" };
    }
};
