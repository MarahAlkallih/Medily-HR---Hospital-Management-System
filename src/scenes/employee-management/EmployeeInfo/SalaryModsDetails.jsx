import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getAllMods, deleteModsForEmp, resetStatus } from "../../../features/employees/SalaryMods/SalaryModsSlice.js";
import { getAllSalaryMod } from "../../../features/salary-modifications/CRUD/SalaryModSlice.js";
import DeleteIcon from "@mui/icons-material/Delete";
import ConfirmModal from "../../../components/global/ConfirmModal.jsx";
import AddModModal from "./AddModModal";
import "./SalaryModsDetails.css";
import { toast } from "react-toastify";
import { getErrorMessage } from "../../../components/utils/errorMessage.js";

const SalaryModsDetails = () => {
  const dispatch = useDispatch();
  const [addMod, setAddMod] = useState(null);
  const [modType, setModType] = useState("deduction");
  const { allMods, loading, error, success, deleteSuccess } = useSelector(
    (state) => state.empSalaryModsSlice
  );
  const { salaryMods } = useSelector((state) => state.salaryMod);
  const [modToDelete, setModToDelete] = useState(null);
  const { id } = useParams();

useEffect(() => {
  dispatch(getAllMods(id));
  dispatch(getAllSalaryMod(modType));
}, [dispatch, id, modType]);

  const empMods = [...(allMods?.employee_mods || [])];
  const classMods = [...(allMods?.class?.class_mods || [])];
  const jobMods = [...(allMods?.jobTitle?.job_title_mods || [])];
  const certificateMods = [...(allMods?.Certificate?.salary_modifications || [])];


  const empDeductions = empMods.filter((mod) => mod.mod_type === "deduction");
  const empAllowances = empMods.filter((mod) => mod.mod_type === "allowance");

const handleDelet = async ({ empId, modID }) => {
  try {
   
    await dispatch(deleteModsForEmp({ empId, id: { id: modID } })).unwrap();


    toast.success("تم الحذف بنجاح");
    setModToDelete(null);


    dispatch(getAllMods(empId));
  } catch (err) {
 
    toast.error(getErrorMessage(err));
    setModToDelete(null);
  } finally {
  
    dispatch(resetStatus());
  }
};



  const handleOpenAddForm = () => {
    setAddMod(true);
  };

  return (
    <div className="emp-salary-mod-container">
      <div className="emp-salary-mod-header-container">
        <h3>تفاصيل الراتب</h3>
        <button className="emp-salary-mod-btn" onClick={handleOpenAddForm}>
          إضافة محدد
        </button>
      </div>

      {loading && <p style={{ alignItems: "center", fontFamily: "Cairo, sans-serif" }}>جاري التحميل...</p>}
      {error && <h2 style={{ color: "red" }}>{error}</h2>}

      {success && (
        <div>
       
          <h4>الحسميات الخاصة بالموظف</h4>
          {empDeductions.length === 0 ? (
            <p>لا يوجد حسميات خاصة</p>
          ) : (
            <table className="emp-salary-mod-salary-table">
              <thead>
                <tr>
                  <th>الرقم</th>
                  <th>الاسم</th>
                  <th>النوع</th>
                  <th>القيمة</th>
                  <th>العملية</th>
                  <th>اجراءات</th>
                </tr>
              </thead>
              <tbody>
                {empDeductions.map((mod, index) => (
                  <tr key={mod.id}>
                    <td>{index + 1}</td>
                    <td>{mod.name}</td>
                    <td>{mod.cal_type === "ratio" ? "نسبة" : "مبلغ ثابت"}</td>
                    <td>{mod.cal_type === "ratio" ? `${mod.value}%` : `${mod.value} ل.س`}</td>
                    <td>خصم</td>
                    <td>
                      <DeleteIcon
                        onClick={() =>
                          setModToDelete({ empId: id, modID: mod.id, name: mod.name })
                        }
                        style={{ color: "red", marginRight: "8px", cursor: "pointer" }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

    
          <h4>المستحقات الخاصة بالموظف</h4>
          {empAllowances.length === 0 ? (
            <p>لا يوجد مستحقات خاصة</p>
          ) : (
            <table className="emp-salary-mod-salary-table">
              <thead>
                <tr>
                  <th>الرقم</th>
                  <th>الاسم</th>
                  <th>النوع</th>
                  <th>القيمة</th>
                  <th>العملية</th>
                  <th>اجراءات</th>
                </tr>
              </thead>
              <tbody>
                {empAllowances.map((mod, index) => (
                  <tr key={mod.id}>
                    <td>{index + 1}</td>
                    <td>{mod.name}</td>
                    <td>{mod.cal_type === "ratio" ? "نسبة" : "مبلغ ثابت"}</td>
                    <td>{mod.cal_type === "ratio" ? `${mod.value}%` : `${mod.value} ل.س`}</td>
                    <td>إضافة</td>
                    <td>
                      <DeleteIcon
                        onClick={() =>
                          setModToDelete({ empId: id, modID: mod.id, name: mod.name })
                        }
                        style={{ color: "green", marginRight: "8px", cursor: "pointer" }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

      
          <h4>حسميات حسب الفئة</h4>
          {classMods.length === 0 ? (
            <p>لا يوجد بيانات</p>
          ) : (
            <table className="emp-salary-mod-salary-table">
              <thead>
                <tr>
                  <th>الرقم</th>
                  <th>الاسم</th>
                  <th>النوع</th>
                  <th>القيمة</th>
                  <th>العملية</th>
                </tr>
              </thead>
              <tbody>
                {classMods.map((mod, index) => (
                  <tr key={mod.id}>
                    <td>{index + 1}</td>
                    <td>{mod.name}</td>
                    <td>{mod.cal_type === "ratio" ? "نسبة" : "مبلغ ثابت"}</td>
                    <td>{mod.cal_type === "ratio" ? `${mod.value}%` : `${mod.value} ل.س`}</td>
                    <td>{mod.mod_type === "deduction" ? "خصم" : "إضافة"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* حسميات حسب المسمى */}
          {jobMods.length > 0 && (
            <div>
              <h4>حسميات حسب المسمى الوظيفي</h4>
              <table className="emp-salary-mod-salary-table">
                <thead>
                  <tr>
                    <th>الرقم</th>
                    <th>الاسم</th>
                    <th>النوع</th>
                    <th>القيمة</th>
                    <th>العملية</th>
                  </tr>
                </thead>
                <tbody>
                  {jobMods.map((mod, index) => (
                    <tr key={mod.id}>
                      <td>{index + 1}</td>
                      <td>{mod.name}</td>
                      <td>{mod.cal_type === "ratio" ? "نسبة" : "مبلغ ثابت"}</td>
                      <td>{mod.cal_type === "ratio" ? `${mod.value}%` : `${mod.value} ل.س`}</td>
                      <td>{mod.mod_type === "deduction" ? "خصم" : "إضافة"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {certificateMods.length > 0 && (
            <div>
              <h4>حسميات حسب الشهادة</h4>
              <table className="emp-salary-mod-salary-table">
                <thead>
                  <tr>
                    <th>الرقم</th>
                    <th>الاسم</th>
                    <th>النوع</th>
                    <th>القيمة</th>
                    <th>العملية</th>
                  </tr>
                </thead>
                <tbody>
                  {certificateMods.map((mod, index) => (
                    <tr key={mod.id}>
                      <td>{index + 1}</td>
                      <td>{mod.name}</td>
                      <td>{mod.cal_type === "ratio" ? "نسبة" : "مبلغ ثابت"}</td>
                      <td>{mod.cal_type === "ratio" ? `${mod.value}%` : `${mod.value} ل.س`}</td>
                      <td>{mod.mod_type === "deduction" ? "خصم" : "إضافة"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      <ConfirmModal
        isOpen={!!modToDelete}
        title="تأكيد الحذف"
        message={`هل تريد حذف ${modToDelete?.name}؟`}
        onConfirm={() => handleDelet(modToDelete)}
        onCancel={() => setModToDelete(null)}
      />

      <AddModModal isOpen={addMod} empId={id} onClose={() => setAddMod(false)} />
    </div>
  );
};

export default SalaryModsDetails;
