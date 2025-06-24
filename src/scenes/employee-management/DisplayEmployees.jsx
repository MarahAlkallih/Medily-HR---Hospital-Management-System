import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { IconButton } from "@mui/material";
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft';
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import { fetchEmp, deleteEmp } from "../../features/employees/EmpSlice";
import ConfirmModal from "../../components/global/ConfirmModal";
import './Employee.css';
import { toast } from "react-toastify";

const DisplayEmployees = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { data, loading, error,success } = useSelector((state) => state.employees);
    const [showConfirm, setShowConfirm] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const handleDeleteClick = (id) => {
  setSelectedId(id);
  setShowConfirm(true);
};
const handleConfirmDelete = () => {
  console.log(selectedId); 
  dispatch(deleteEmp(selectedId));
};
useEffect(() => {
  dispatch(fetchEmp());
  

}, [dispatch]);

useEffect(() => {
  if(success){
    toast.success("تم حذف الموظف");
  }
}, [success]);

    const formatDate = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        return date.toLocaleDateString('ar-EG');
    };

    // دالة لتنسيق الراتب
    const formatSalary = (salary) => {
        if (!salary) return "0";
        return salary.toLocaleString('ar-EG');
    };

    // إنشاء مصفوفة الصفوف من البيانات
    const rows = data?.data?.map(employee => ({
        id: employee.id,
        firstname: employee.first_name,
        lastname: employee.last_name,
        fullname: employee.full_name,
        birthdate: formatDate(employee.birth_date),
        participationdate: formatDate(employee.participation_date),
        phone: employee.phone_number,
        address: employee.address,
        initialsalary: formatSalary(employee.initial_gross_salary),
        currentsalary: formatSalary(employee.current_gross_salary),
        class_id: employee.class_id,
        job_title_id: employee.job_title_id,
        ce_id: employee.ce_id,
        sp_id: employee.sp_id,
        subs_id: employee.subs_id
    })) || [];
   

    const columns = [
        {
            field: "fullname",
            headerName: "الاسم الكامل",
            flex: 1,
            align: "center",
            headerAlign: "center"
        },
        {
            field: "birthdate",
            headerName: "تاريخ الميلاد",
            flex: 1,
            align: "center",
            headerAlign: "center"
        },
        {
            field: "phone",
            headerName: "رقم الهاتف",
            flex: 1,
            align: "center",
            headerAlign: "center"
        },
        {
            field: "address",
            headerName: "العنوان",
            flex: 1,
            align: "center",
            headerAlign: "center"
        },
        {
            field: "participationdate",
            headerName: "تاريخ الالتحاق",
            flex: 1,
            align: "center",
            headerAlign: "center"
        },
        {
            field: "initialsalary",
            headerName: "الراتب الأولي",
            flex: 1,
            align: "center",
            headerAlign: "center"
        },
        {
            field: "currentsalary",
            headerName: "الراتب الحالي",
            flex: 1,
            align: "center",
            headerAlign: "center"
        },
        {
            field: "actions",
            headerName: "إجراءات",
            flex: 1,
            align: "center",
            headerAlign: "center",
          renderCell: (params) => {
   
  return (
    
    <>
      <IconButton onClick={() => handleDeleteClick(params.row.id)} className="icon">
        <DeleteIcon />
      </IconButton>
      <IconButton onClick={() => navigate(`/employees/${params.row.id}`)} className="icon">
        <ArrowCircleLeftIcon />
      </IconButton>
    </>
  );
},

        },
    ];

    if (loading) {
        return <div className="loading">جارٍ تحميل البيانات...</div>;
    }

    if (error) {
        return <div className="error">حدث خطأ: {error}</div>;
    }

    return (
        
        <div style={{ height: 600, width: '100%' }}>
            <DataGrid
                className="grid"
                rows={rows}
                columns={columns}
                pageSize={10}
                rowsPerPageOptions={[5, 10, 20]}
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
                    toolbarDensity: 'كثافة',
                    toolbarDensityLabel: 'كثافة',
                    toolbarDensityCompact: 'مضغوط',
                    toolbarDensityStandard: 'قياسي',
                    toolbarDensityComfortable: 'مريح',
                }}
            />
            <ConfirmModal
  isOpen={showConfirm}
  title="تأكيد الحذف"
  message="هل أنت متأكد أنك تريد حذف هذا الموظف؟"
  onConfirm={handleConfirmDelete}
  onCancel={() => setShowConfirm(false)}
/>

        </div>
    );
};

export default DisplayEmployees;
