import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DataGrid } from "@mui/x-data-grid";
import { IconButton, Pagination, Select, MenuItem, Box, Typography } from "@mui/material";
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft';
import { useNavigate } from "react-router-dom";
import { fetchEmp, deleteEmp, setPage, setItemsPerPage } from "../../features/employees/EmpSlice";
import ConfirmModal from "../../components/global/ConfirmModal";
import { getSalaries } from "../../features/salary/salarySlice.js";
import useToast from "../../components/hooks/useToast.jsx";
import "./EmployeesList.css"
import {getErrorMessage} from "../../components/utils/errorMessage.js";

const DisplayEmployees = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const {
        data,
        pagination,
        loading,
        error,
        success
    } = useSelector((state) => state.employees);



    const [showConfirm, setShowConfirm] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [searchName, setSearchName] = useState("");

    const { notifySuccess, notifyError, notifyInfo } = useToast();


    const maxPageSize = 100;
    const defaultOptions = [5, 10, 20, 50];
    const pageSizeOptions = defaultOptions.includes(pagination.itemsPerPage)
        ? defaultOptions
        : [...defaultOptions, pagination.itemsPerPage].filter(v => v <= maxPageSize);

    const handleConfirmDelete = () => {
        dispatch(deleteEmp(selectedId));
    };

    const handlePageChange = (event, newPage) => {
        dispatch(setPage(newPage));
    };

    const handleItemsPerPageChange = (e) => {
        const newLimit = parseInt(e.target.value);
        dispatch(setItemsPerPage(newLimit));
    };

    useEffect(() => {
        dispatch(fetchEmp({
            page: pagination.currentPage,
            limit: pagination.itemsPerPage
        }));
    }, [dispatch, pagination.currentPage, pagination.itemsPerPage]);

    // useEffect(() => {
    //     if (success) {
    //         notifySuccess("تم حذف الموظف");
    //         dispatch(fetchEmp({
    //             page: pagination.currentPage,
    //             limit: pagination.itemsPerPage
    //         }));
    //     }
    // }, [success]);

    const onSearch =() =>{
        try {
            dispatch(fetchEmp({
                page: 1,
                limit: pagination.itemsPerPage,
                name: searchName
            }));
        }
        catch (error) {
            notifyError(getErrorMessage(error))
        }
    }

    const formatDate = (dateString) => {
        if (!dateString) return "";
        const date = new Date(dateString);
        return date.toLocaleDateString('ar-EG');
    };

    const formatSalary = (salary) => {
        if (!salary) return "0";
        return salary.toLocaleString('ar-EG');
    };

    const rows = data.map(employee => ({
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
        subs_id: employee.subs_id,
    }));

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

                        <IconButton
                            onClick={() => navigate(`/employees/${params.row.id}`)}
                             sx={{ color: '#E38EE9', marginRight:'30px' }}
                        >
                            <ArrowCircleLeftIcon />
                        </IconButton>
                    </>
                );
            },
        },
    ];


    if (error) {
        return (
            <div className="error-container">
                <h3>حدث خطأ في تحميل البيانات</h3>
                <p>{error || 'يرجى المحاولة مرة أخرى لاحقًا'}</p>
                <button
                    onClick={() => dispatch(fetchEmp({
                        page: pagination.currentPage,
                        limit: pagination.itemsPerPage
                    }))}
                    className="retry-button"
                >
                    إعادة المحاولة
                </button>
            </div>
        );
    }

    return (
        <div className="employees-container">
            <div className="table-header">
                <div>
                    <input
                        type="text"
                        placeholder="ابحث باسم الموظف..."
                        value={searchName}
                        onChange={(e) => setSearchName(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                onSearch();
                            }
                        }}
                        className="search-input"
                    />
                    <button
                        className="search-button"
                        onClick={onSearch}
                    >
                        بحث
                    </button>
                </div>

                <div className="pagination-controls">
                    <div className="items-per-page">
                        <Typography variant="body2">عناصر في الصفحة:</Typography>
                        <Select
                            value={pagination.itemsPerPage}
                            onChange={handleItemsPerPageChange}
                            size="small">
                            <MenuItem value={5}>5</MenuItem>
                            <MenuItem value={10}>10</MenuItem>
                            <MenuItem value={20}>20</MenuItem>
                            <MenuItem value={50}>50</MenuItem>
                        </Select>
                    </div>

                    <Pagination
                        count={pagination.totalPages}
                        page={pagination.currentPage}
                        onChange={handlePageChange}
                        color={"purple"}

                        shape="rounded"
                    />
                </div>
            </div>

            <div style={{ height: 500, width: '100%' }}>
                <DataGrid
                    loading={loading}
                    autoHeight={true}
                    className="grid"
                    rows={rows}
                    columns={columns}
                    pageSize={pagination.itemsPerPage}
                    PageSizeOptions={pageSizeOptions}
                    paginationMode="server"
                    rowCount={pagination.totalItems}
                    paginationModel={{
                        page: pagination.currentPage - 1,
                        pageSize: Math.min(pagination.itemsPerPage, 100), // ا
                    }}
                    onPaginationModelChange={(model) => {
                        dispatch(setPage(model.page + 1));
                        dispatch(setItemsPerPage(model.pageSize));
                    }}
                    sx={{
                        '& .MuiDataGrid-cell': {
                            textAlign: 'right',
                        },
                        '& .MuiDataGrid-columnHeaderTitle': {
                            fontWeight: 'bold',
                        },
                    }}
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
