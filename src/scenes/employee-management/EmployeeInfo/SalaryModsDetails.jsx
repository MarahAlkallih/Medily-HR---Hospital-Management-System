import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {
    getAllMods,
    getDirectMods,
    deleteModsForEmp,
    resetStatus,
    clearError,
} from "../../../features/employees/SalaryMods/EmpSalaryModsSlice.js";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import RefreshIcon from "@mui/icons-material/Refresh";
import ConfirmModal from "../../../components/global/ConfirmModal.jsx";
import AddModModal from "./AddModModal";
import LoadingSpinner from "../../../components/global/LoadingSpinner.jsx";
import "./SalaryModsDetails.css";
import { toast } from "react-toastify";
import { getErrorMessage } from "../../../components/utils/errorMessage.js";

const SalaryModsDetails = () => {
    const dispatch = useDispatch();
    const { id } = useParams();

    const [addMod, setAddMod] = useState(false);
    const [modToDelete, setModToDelete] = useState(null);
    const [isRefreshing, setIsRefreshing] = useState(false);


    const {
        generalAllowances,
        generalDeductions,
        directAllowances,
        directDeductions,
        employeeInfo,
        loading,
        error,
        addSuccess,
        deleteSuccess,
    } = useSelector((state) => state.empSalaryMods);

    useEffect(() => {
        loadMods();
        console.log(id);
    }, [dispatch, id]);

    const loadMods = async () => {
        try {
            setIsRefreshing(true);
            await Promise.all([
                dispatch(getAllMods(Number(id))),
                dispatch(getDirectMods(Number(id)))
            ]);
        } catch (err) {
            console.error("Failed to load mods:", err);
            toast.error("فشل في تحميل البيانات");
        } finally {
            setIsRefreshing(false);
        }
    };

    const handleRefresh = async () => {
        await loadMods();
    };

    const handleDelete = async ({ empId, id: modID, modType }) => {
        try {
            await dispatch(deleteModsForEmp({ empId, id: modID, modType })).unwrap();
            toast.success("تم الحذف بنجاح");
            setModToDelete(null);

            dispatch(getDirectMods(empId));
        } catch (err) {
            toast.error(getErrorMessage(err));
        }
    };

    const handleCloseError = () => {
        dispatch(clearError());
    };

    const renderTable = (mods, typeLabel, showActions = false) => {
        if (!mods || mods.length === 0) {
            return (
                <div className="no-data-message">
                    <p>لا يوجد {typeLabel}</p>
                </div>
            );
        }

        return (
            <div className="table-container">
                <table className="emp-salary-mod-salary-table">
                    <thead>
                    <tr>
                        <th>#</th>
                        <th>الاسم</th>
                        <th>طريقة الحساب</th>
                        <th>القيمة</th>
                        <th>نوع المحدد</th>
                        {showActions && <th>إجراءات</th>}
                    </tr>
                    </thead>
                    <tbody>
                    {mods.map((mod, index) => (
                        <tr key={`${mod.id}-${mod.mod_type}-${index}`}>
                            <td>{index + 1}</td>
                            <td>{mod.name}</td>
                            <td>{mod.cal_type === "ratio" ? "نسبة" : "مبلغ ثابت"}</td>
                            <td>
                                {mod.cal_type === "ratio"
                                    ? `${mod.value}%`
                                    : `${mod.value?.toLocaleString?.() || mod.value} ل.س`}
                            </td>
                            <td>
                                <span className={`mod-type-badge ${mod.mod_type}`}>
                                    {mod.mod_type === "deduction" ? "خصم" : "إضافة"}
                                </span>
                            </td>
                            {showActions && (
                                <td>
                                    <DeleteIcon
                                        className="delete-icon"
                                        onClick={() =>
                                            setModToDelete({
                                                empId: id,
                                                id: mod.id,
                                                modType: mod.mod_type,
                                                name: mod.name,
                                            })
                                        }
                                    />
                                </td>
                            )}
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        );
    };

    if (loading && !isRefreshing) {
        return <LoadingSpinner message="جاري تحميل محددات الراتب..." />;
    }

    return (
        <div className="emp-salary-mod-container">
            <div className="emp-salary-mod-header-container">
                <div className="emp-salary-header-info">
                    <h3>تفاصيل محددات الراتب</h3>
                    {employeeInfo && (
                        <p className="employee-name">الموظف: {employeeInfo.full_name}</p>
                    )}
                </div>

                <div className="header-actions">
                    <button
                        className="emp-salary-mod-btn refresh-btn"
                        onClick={handleRefresh}
                        disabled={isRefreshing}
                    >
                        <RefreshIcon className={isRefreshing ? "spinning" : ""} />
                        تحديث
                    </button>

                    <button
                        className="emp-salary-mod-btn add-btn"
                        onClick={() => setAddMod(true)}
                    >
                        <AddIcon />
                        إضافة محدد
                    </button>
                </div>
            </div>

            {error && (
                <div className="error-alert">
                    <span>{error}</span>
                    <button onClick={handleCloseError}>✕</button>
                </div>
            )}

            <div className="mods-sections-container">
                <section className="mods-section general-mods-section">
                    <h4>المحددات العامة</h4>
                    <p className="section-description">هذه المحددات عامة ولا يمكن حذفها</p>

                    <div className="general-mods-content">
                        <div className="mods-subsection">
                            <h5>الخصومات العامة</h5>

                            {renderTable(generalDeductions, "خصومات عامة", false)}
                        </div>

                        <div className="mods-subsection">
                            <h5>المستحقات العامة</h5>

                            {renderTable(generalAllowances, "مستحقات عامة", false)}
                        </div>
                    </div>
                </section>

                <section className="mods-section direct-mods-section">
                    <h4>المحددات المباشرة</h4>
                    <p className="section-description">
                        هذه المحددات مضافة مباشرة للموظف ويمكن حذفها
                    </p>

                    <div className="direct-mods-content">
                        <div className="mods-subsection">
                            <h5>الخصومات المباشرة</h5>

                            {renderTable(directDeductions, "خصومات مباشرة", true)}
                        </div>

                        <div className="mods-subsection">
                            <h5>المستحقات المباشرة</h5>

                            {renderTable(directAllowances, "مستحقات مباشرة", true)}
                        </div>
                    </div>
                </section>
            </div>

            <ConfirmModal
                isOpen={!!modToDelete}
                title="تأكيد الحذف"
                message={`هل أنت متأكد من أنك تريد حذف "${modToDelete?.name}"؟`}
                onConfirm={() => handleDelete(modToDelete)}
                onCancel={() => setModToDelete(null)}
                confirmText="حذف"
                cancelText="إلغاء"
                variant="danger"
            />

            <AddModModal
                isOpen={addMod}
                empId={id}
                onClose={() => setAddMod(false)}
                onSuccess={() => {
                    setAddMod(false);
                    dispatch(getDirectMods(id));
                }}
            />
        </div>
    );
};

export default SalaryModsDetails;
