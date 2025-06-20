import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { IconButton } from "@mui/material";
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import { fetchEmp } from "../../features/employees/EmpSlice";

import './Employee.css';


const fakeEmployees = [
  {
    id: 1,
    firstname:"منى",
    lastname: " دخيل",
    department: "مهندس برمجيات",
    type:"فئة أولى",
    date:"1/1/2020",
    phone: "09123tt45678",
    mainsalary:"30000"
  },
   {
    id: 2,
    firstname:"مرح",
    lastname: " القليح",
    department: "مهندس برمجيات",
    type:"فئة أولى",
    date:"1/1/2020",
    phone: "09123tt45678",
    mainsalary:"30000"
  },
 
];

const DisplayEmployees=()=>{
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { data: employees, loading, error } = useSelector((state) => state.employees);
   useEffect(() => {
    dispatch(fetchEmp());
    console.log(employees);
  }, [dispatch]);

  const columns = [
  { field: `${employees.firstname}`, headerName: "الاسم الأول ", flex: 1, align: "center", headerAlign: "center" },
  { field: "lastname", headerName: "الاسم الأخير ", flex: 1, align: "center", headerAlign: "center" },
  { field: "department", headerName: "الوظيفة", flex: 1, align: "center", headerAlign: "center" },
  { field: "type", headerName: "الفئة", flex: 1, align: "center", headerAlign: "center" },
  { field: "date", headerName: "تاريخ التعيين", flex: 1, align: "center", headerAlign: "center" },
  { field: "phone", headerName: "رقم الهاتف", flex: 1, align: "center", headerAlign: "center" },
  { field: "mainsalary", headerName: "الراتب الأساسي", flex: 1, align: "center", headerAlign: "center" },
  {
    field: "actions",
    headerName: "إجراءات",
    flex: 1,
    align: "center",
    headerAlign: "center",
    renderCell: (params) => (
      <>
        <IconButton onClick={() => alert("تعديل الموظف")} color="grey">
          <EditIcon />
        </IconButton>
        <IconButton onClick={() => alert("حذف الموظف")} color="grey">
          <DeleteIcon />
        </IconButton>
        <IconButton onClick={()=>navigate(`/employees/${params.row.id}`)  } color="#8C80BF">
          <ArrowCircleLeftIcon/>
        </IconButton>
      </>
    ),
  },
];
 
    return <div>
        <DataGrid
         className="grid"
         rows={employees}
         columns={columns}
         pageSize={5}
         localeText={{
           noRowsLabel: 'لا يوجد موظفين لعرضهم',
           footerRowSelected: count => `${count.toLocaleString()} صف مختار`,
           columnMenuLabel: 'القائمة',
           columnMenuShowColumns: 'إظهار الأعمدة',
           columnMenuFilter: 'فلترة',
           columnMenuHideColumn: 'إخفاء',
           columnMenuUnsort: 'إلغاء الفرز',
           columnMenuSortAsc: 'فرز تصاعدي',
           columnMenuSortDesc: 'فرز تنازلي',
         }}
       />
    </div>

}
export default DisplayEmployees;
