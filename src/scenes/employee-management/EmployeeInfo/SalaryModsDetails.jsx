import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { getAllMods, deleteModsForEmp,resetStatus } from "../../../features/employees/SalaryMods/SalaryModsSlice.js";
import { getAllSalaryMod } from "../../../features/salary-modifications/CRUD/SalaryModSlice.js";
import DeleteIcon from "@mui/icons-material/Delete";
import ConfirmModal from "../../../components/global/ConfirmModal.jsx";
import AddModModal from "./AddModModal";
import "./SalaryModsDetails.css";
import { toast } from "react-toastify";


const SalaryModsDetails = () => {
  const dispatch = useDispatch();
  const [addMod, setAddMod] = useState(null);
  const { allMods, loading, error, success,deleteSuccess } = useSelector((state) => state.empSalaryModsSlice);
  const { salaryMods } = useSelector((state) => state.salaryMod);
  const [modToDelete, setModToDelete] = useState(null);
  const { id } = useParams();
  useEffect(() => {
    dispatch(getAllMods(id));
    dispatch(getAllSalaryMod("deduction"));
    dispatch(getAllSalaryMod("allowance"));
    console.log(salaryMods)
  }, [dispatch, id]);
  const handleOpenAddForm = () => {
    console.log("clicked"); 
  setAddMod(true);
  console.log("addMod after set:", true);
  }
  const combienedMods = [
    ...(allMods?.employee_mods || []),
    ...(allMods?.class?.class_mods || []),
    ...(allMods?.jobTitle?.job_title_mods || []),
    ...(allMods?.Certificate?.salary_modifications || [])
  ];
  const empMods = [
    ...(allMods?.employee_mods || [])
  ];
  const classMods = [
    ...(allMods?.class?.class_mods || [])
  ];
  const jobMods = [
    ...(allMods?.jobTitle?.job_title_mods || []),
  ];
  const certificateMods = [
    ...(allMods?.Certificate?.salary_modifications || [])];
const handleDelet = ({ empId, modID }) => {

 dispatch(deleteModsForEmp({ empId, id: { id: modID } }));
  setModToDelete(null);
  dispatch(resetStatus());
};

useEffect(() => {
  if (deleteSuccess) {
    toast.success("تم الحذف");
    dispatch(getAllMods(id));
  } else if (deleteSuccess === false && modToDelete === null) {
   
  } else if (error) {
    toast.error("فشل الحذف");
  }
}, [deleteSuccess, error]);


  return (
    <div className="salary-container">
      <div className="header-container">
        <h3>تفاصيل الراتب</h3>
        <button className="btn" onClick={handleOpenAddForm}>إضافة محدد</button>
      </div>
      <h4>
        الحسميات الخاصة بالموظف
      </h4>
      {loading && <p style={{ alignItems: "center", fontFamily: "Cairo, sans-serif;" }}>جاري التحميل</p>}
      {error && <h2 style={{ color: "red" }}>{error}</h2>}
      {success && (
        <div>
          {combienedMods.length === 0 ? (<p>لا يوجد بينات لعرضها</p>) :
            (
              <table className="salary-table">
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
                  {empMods.map((mod, index) => (
                    <tr key={mod.id}>
                      <td>{index + 1}</td>
                      <td>{mod.name}</td>
                      <td>{mod.cal_type === "ratio" ? "نسبة" : "مبلغ ثابت"}</td>
                      <td>
                        {mod.cal_type === "ratio"
                          ? `${mod.value}%`
                          : `${mod.value} ل.س`}
                      </td>
                      <td>
                        {mod.mod_type === "deduction" ? "خصم" : "إضافة"}{" "}

                      </td>
                      <td>
                        <DeleteIcon
                          onClick={() => setModToDelete({ empId: id, modID: mod.id, name: mod.name })}
                          style={{
                            color: mod.mod_type === "deduction" ? "red" : "green",
                            marginRight: "8px",
                            cursor: "pointer"
                          }}
                        />

                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )

          }
          <h4>
            حسميات حسب الفئة
          </h4>
          <table className="salary-table">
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
                  <td>
                    {mod.cal_type === "ratio"
                      ? `${mod.value}%`
                      : `${mod.value} ل.س`}
                  </td>
                  <td>
                    {mod.mod_type === "deduction" ? "خصم" : "إضافة"}{" "}

                  </td>

                </tr>
              ))}
            </tbody>
          </table>
          {
            jobMods.length === 0 ? " " :
              <div>
                <h4>
                  حسميات حسب المسمى الوظيفي
                </h4>
                <table className="salary-table">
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
                        <td>
                          {mod.cal_type === "ratio"
                            ? `${mod.value}%`
                            : `${mod.value} ل.س`}
                        </td>
                        <td>
                          {mod.mod_type === "deduction" ? "خصم" : "إضافة"}{" "}

                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
          }
          {
            certificateMods.length === 0 ? "" : (
              <div>

                <h4>
                  حسميات حسب الشهادة
                </h4>
                <table className="salary-table">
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
                        <td>
                          {mod.cal_type === "ratio"
                            ? `${mod.value}%`
                            : `${mod.value} ل.س`}
                        </td>
                        <td>
                          {mod.mod_type === "deduction" ? "خصم" : "إضافة"}{" "}

                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          }





        </div>)
      }
        <ConfirmModal
      isOpen={!!modToDelete}
      title="تأكيد الحذف"
      message={`هل تريد حذف ${modToDelete?.name}؟`}
      onConfirm={() => handleDelet(modToDelete)}
      onCancel={() => setModToDelete(null)}
    />
      <AddModModal isOpen={addMod} empId={id} onClose={() => setAddMod(false)} />



    </div>
  )

}
export default SalaryModsDetails;
