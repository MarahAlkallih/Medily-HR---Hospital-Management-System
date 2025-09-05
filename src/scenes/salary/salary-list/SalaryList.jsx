import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    DataGrid,
    GridToolbarContainer,
    GridToolbarFilterButton,
    GridToolbarExport
} from '@mui/x-data-grid';
import {
    getSalaries
} from '../../../features/salary/salarySlice.js';
import './SalaryList.css';
import { useNavigate } from "react-router-dom";
import { getClasses } from "../../../features/classes/ClassSlice.js";
import { getJobs } from "../../../features/job title/jobTitlesSlice.js";
import EmployeeSelect from "../../../components/employee/EmployeeSelectModal.jsx";

const CustomToolbar = () => (
    <GridToolbarContainer className="custom-toolbar">
        <GridToolbarFilterButton className="toolbar-button" />
        <GridToolbarExport className="toolbar-button" />
    </GridToolbarContainer>
);

export default function SalaryList() {
    const dispatch = useDispatch();
    const { list, status, pagination, error } = useSelector(state => state.salary);
    const { classes } = useSelector(state => state.classes);
    const { jobTitles } = useSelector(state => state.jobTitles);
    const navigate = useNavigate();


    const defaultFilters = {
        month: new Date().toISOString().slice(0, 7),
        name: '',
        classIds: '',
        jobTitleIds: '',
        page: 1,
        limit: 10,
        employee_id: null,
    };

    const [filters, setFilters] = useState(defaultFilters);

    const handleEmployeeSelect = (employee) => {
        setFilters(prev => ({
            ...prev,
            employee_id: employee.id,
            page: 1,
        }));
    };


    // const resetFilters = () => {
    //     setFilters(defaultFilters);
    // };

    const currentMonth = filters.month
        ? parseInt(filters.month.split('-')[1], 10)
        : new Date().getMonth() + 1;

    const handleMonthChange = (e) => {
        const monthValue = e.target.value;
        const year = new Date().getFullYear();
        const month = monthValue.toString().padStart(2, '0');

        setFilters(prev => ({
            ...prev,
            month: `${year}-${month}`,
            page: 1
        }));
    };

    const [validatedRows, setValidatedRows] = useState([]);

    useEffect(() => {
        dispatch(getClasses());
        dispatch(getJobs());
    }, [dispatch]);

    useEffect(() => {
        dispatch(getSalaries(filters));
    }, [dispatch, filters]);

    const handlePageChange = (newPage) => {
        setFilters(prev => ({
            ...prev,
            page: newPage + 1
        }));
    };

    const handlePageSizeChange = (newPageSize) => {
        setFilters(prev => ({
            ...prev,
            limit: newPageSize,
            page: 1
        }));
    };

    const classOptions = useMemo(() => {
        return Array.isArray(classes)
            ? classes.map(cls => ({ id: +cls.id, name: cls.name }))
            : [];
    }, [classes]);

    const jobTitleOptions = useMemo(() => {
        return Array.isArray(jobTitles)
            ? jobTitles.map(job => ({ id: +job.id, name: job.name }))
            : [];
    }, [jobTitles]);

    useEffect(() => {
        if (Array.isArray(list)) {
            const validated = list.map(item => ({
                id: item.id,
                final_value: Number(item.final_value ?? 0),
                full_name: item.employee?.full_name || 'غير معروف',
                class_id: item.employee?.class?.name || 'غير معروف',
                job_title_id: item.employee?.jobTitle?.name || 'غير معروف',
            }));
            setValidatedRows(validated);
        }
    }, [list]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        console.log(name, value)
        setFilters(prev => ({
            ...prev,
            [name]: value === '' ? '' : Number(value),
            page: 1
        }));
    };

    const handleDetailsClick = (id) => {
        navigate(`/salaries/view/${id}`);
    };

    const columns = useMemo(() => [
        {
            field: 'id',
            headerName: 'المعرف',
            width: 100,
            headerClassName: 'header-cell',
            cellClassName: 'data-cell',
        },
        {
            field: 'full_name',
            headerName: 'اسم الموظف',
            width: 150,
            headerClassName: 'header-cell',
            cellClassName: 'data-cell',
        },
        {
            field: 'class_id',
            headerName: 'الفئة',
            width: 150,
            headerClassName: 'header-cell',
            cellClassName: 'data-cell',
        },
        {
            field: 'job_title_id',
            headerName: 'المسمى الوظيفي',
            width: 200,
            headerClassName: 'header-cell',
            cellClassName: 'data-cell',
        },
        {
            field: 'final_value',
            headerName: 'الراتب النهائي',
            width: 200,
            headerClassName: 'header-cell',
            cellClassName: 'data-cell salary-cell',
            type: 'number',
            renderCell: (params) =>
                <strong>{params.value.toLocaleString()} SYP</strong>
        },
        {
            field: 'actions',
            headerName: 'التفاصيل',
            width: 170,
            headerClassName: 'header-cell',
            cellClassName: 'data-cell',
            renderCell: (params) => (
                <button
                    onClick={() => handleDetailsClick(params.row.id)}
                    className="details-button"
                >
                    عرض التفاصيل
                </button>
            )
        }
    ], []);

    if (status === 'failed') {
        return (
            <div className="error-container">
                <h3>حدث خطأ في تحميل البيانات</h3>
                <p>{error || 'يرجى المحاولة مرة أخرى لاحقًا'}</p>
                <button
                    onClick={() => dispatch(getSalaries(filters))}
                    className="retry-button"
                >
                    إعادة المحاولة
                </button>
            </div>
        );
    }

    return (
        <div className="salary-list-container">
            <div className="salary-list-header-section">
                <h2 className="list-title">قائمة الرواتب</h2>

                <div className="filters-container">
                    <div className="filter-item">
                        <label htmlFor="name-filter">فلترة بالاسم:</label>
                        <EmployeeSelect
                            onSelect={handleEmployeeSelect}
                        />
                        {filters.employee_id && (
                            <button
                                onClick={() => setFilters(prev => ({ ...prev, employee_id: null, page: 1 }))}
                                className="remove-filter-button"
                            >
                                إزالة التصفية
                            </button>
                        )}
                    </div>

                    <div className="filter-item">
                        <label htmlFor="class-filter">فلترة بالفئة:</label>
                        <select
                            id="class-filter"
                            name="classIds"
                            value={filters.classIds}
                            onChange={handleFilterChange}
                        >
                            <option value="">جميع الفئات</option>
                            {classOptions.map(cls => (
                                <option key={`class-${cls.id}`} value={cls.id}>
                                    {cls.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-item">
                        <label htmlFor="job-filter">فلترة بالمسمى:</label>
                        <select
                            id="job-filter"
                            name="jobTitleIds"
                            value={filters.jobTitleIds}
                            onChange={handleFilterChange}
                        >
                            <option value="">جميع المسميات</option>
                            {jobTitleOptions.map(job => (
                                <option key={`job-${job.id}`} value={job.id}>
                                    {job.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-item">
                        <label htmlFor="month-filter">الشهر:</label>
                        <select
                            id="month-filter"
                            name="month"
                            value={currentMonth}
                            onChange={handleMonthChange}
                        >
                            <option value="">جميع الأشهر</option>
                            {Array.from({ length: 12 }, (_, i) => i + 1).map(month => (
                                <option key={month} value={month}>
                                    {month}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-item">
                        <label htmlFor="limit-select">عدد العناصر:</label>
                        <select
                            id="limit-select"
                            value={filters.limit}
                            onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                        >
                            <option value={10}>10</option>
                            <option value={25}>25</option>
                            <option value={50}>50</option>
                        </select>
                    </div>


                </div>
            </div>

            <div className="summary-info">
                <div className="summary-item">
                    <span className="summary-label">عدد الموظفين:</span>
                    <span className="summary-value">{pagination.total}</span>
                </div>
                <div className="summary-item">
                    <span className="summary-label">إجمالي الرواتب:</span>
                    <span className="summary-value">
                        {validatedRows.reduce((sum, item) => sum + item.final_value, 0).toLocaleString()} SYP
                    </span>
                </div>
                <div className="summary-item">
                    <span className="summary-label">الصفحة:</span>
                    <span className="summary-value">
                        {filters.page} من {pagination.totalPages}
                    </span>
                </div>
            </div>

            <div className="data-grid-container">
                <DataGrid
                    autoHeight
                    rows={validatedRows}
                    columns={columns}
                    pageSize={filters.limit}
                    page={filters.page - 1}
                    rowsPerPageOptions={[10, 25, 50]}
                    rowCount={pagination.total}
                    paginationMode="server"
                    onPageChange={handlePageChange}
                    onPageSizeChange={handlePageSizeChange}
                    loading={status === 'loading'}
                    rowHeight={100}
                    components={{ Toolbar: CustomToolbar }}
                    localeText={{
                        toolbarExport: 'تصدير',
                        toolbarFilters: 'فلترة',
                        noRowsLabel: 'لا توجد بيانات',
                        footerRowSelected: (count) => `${count.toLocaleString()} صفوف مختارة`,
                        columnMenuLabel: 'القائمة',
                        columnMenuShowColumns: 'إظهار الأعمدة',
                        columnMenuManageColumns: 'إدارة الأعمدة',
                        columnsPanelTextFieldLabel: 'البحث عن عمود',
                        columnsPanelTextFieldPlaceholder: 'عنوان العمود',
                        columnsPanelHideAllButton: 'إخفاء الكل',
                        columnsPanelShowAllButton: 'إظهار الكل',
                        filterPanelAddFilter: 'إضافة فلتر',
                        filterPanelDeleteIconLabel: 'حذف',
                        filterPanelOperators: 'المشغلات',
                        filterPanelOperatorAnd: 'و',
                        filterPanelOperatorOr: 'أو',
                        filterPanelColumns: 'الأعمدة',
                        filterPanelInputLabel: 'القيمة',
                        filterPanelInputPlaceholder: 'قيمة الفلتر',
                        MuiTablePagination: {
                            labelRowsPerPage: 'عدد الصفوف في الصفحة:',
                            labelDisplayedRows: ({ from, to, count }) =>
                                `${from}-${to} من ${count !== -1 ? count : `أكثر من ${to}`}`,
                        },
                    }}
                    sx={{
                        width: 'auto',
                        direction: "rtl",
                        '& .MuiDataGrid-cell': {
                            textAlign: 'right',
                            direction: 'rtl',
                        },
                        '& .MuiDataGrid-columnHeaderTitle': {
                            fontWeight: 'bold',
                        }
                    }}
                />
            </div>

            <div className="pagination-controls">
                <button
                    className="pagination-button"
                    disabled={filters.page === 1}
                    onClick={() => setFilters(prev => ({ ...prev, page: prev.page - 1 }))}
                >
                    الصفحة السابقة
                </button>

                <span className="pagination-info">
                    الصفحة {filters.page} من {pagination.totalPages}
                </span>

                <button
                    className="pagination-button"
                    disabled={filters.page === pagination.totalPages}
                    onClick={() => setFilters(prev => ({ ...prev, page: prev.page + 1 }))}
                >
                    الصفحة التالية
                </button>
            </div>
        </div>
    );
}
