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

const DisplayEmployees = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { data, loading, error } = useSelector((state) => state.employees);

    useEffect(() => {
        dispatch(fetchEmp());
    }, [dispatch]);

    // دالة لتنسيق التاريخ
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
            renderCell: (params) => (
                <>
                    <IconButton onClick={() => alert("تعديل الموظف")} color="grey">
                        <EditIcon />
                    </IconButton>
                    <IconButton onClick={() => alert("حذف الموظف")} color="grey">
                        <DeleteIcon />
                    </IconButton>
                    <IconButton onClick={() => navigate(`/employees/${params.row.id}`)} color="#8C80BF">
                        <ArrowCircleLeftIcon/>
                    </IconButton>
                </>
            ),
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
        </div>
    );
};

export default DisplayEmployees;
