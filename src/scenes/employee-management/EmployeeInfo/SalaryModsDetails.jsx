import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import {getAllMods} from "../../../features/employees/SalaryMods/SalaryModsSlice.js";
import DeleteIcon from "@mui/icons-material/Delete";
import "./SalaryModsDetails.css";
const SalaryModsDetails=()=>{
    const dispatch=useDispatch();
    const { allMods, loading, error, success } = useSelector((state) => state.empSalaryModsSlice);

    const { id } = useParams();
   useEffect(()=>{
    dispatch(getAllMods(id));
    
    

   },[dispatch,id]);
   const combienedMods=[
    ...(allMods?.employee_mods || []),
    ...(allMods?.class?.class_mods || []),
    ...(allMods?.jobTitle?.job_title_mods || []),
    ...(allMods?.Certificate?.salary_modifications || [])
   ];
   
    return(
        <div  className="salary-container">
           <h3>
            تفاصيل الراتب
           </h3>
           {loading && <p style={{alignItems:"center",fontFamily:"Cairo, sans-serif;"}}>جاري التحميل</p>}
           {error && <h2 style={{color:"red"}}>{error}</h2>}
          {success && (<div>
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
              {combienedMods.map((mod, index) => (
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
                      style={{
                        color:
                          mod.mod_type === "deduction" ? "red" : "green",
                        marginRight: "8px",
                      }}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
                </table>
            )
            
            }
          </div>)}
        </div>
    )

}
export default SalaryModsDetails;