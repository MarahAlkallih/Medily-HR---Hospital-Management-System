import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    DataGrid,
    GridToolbarContainer,
    GridToolbarFilterButton,
    GridToolbarExport
} from '@mui/x-data-grid';
import {getSalaries, setFilters} from '../../../features/salary/salarySlice.js';
import './SalaryList.css';
import { useNavigate } from "react-router-dom";
import { getClasses } from "../../../features/classes/ClassSlice.js";
import { getJobs } from "../../../features/job title/jobTitlesSlice.js";

const CustomToolbar = () => (
    <GridToolbarContainer className="custom-toolbar">
        <GridToolbarFilterButton className="toolbar-button" />
        <GridToolbarExport className="toolbar-button" />
    </GridToolbarContainer>
);

export default function SalaryList() {
    const dispatch = useDispatch();
    const { list, status, filters, error } = useSelector(state => state.salary);
    const { classes } = useSelector(state => state.classes);
    const { jobTitles } = useSelector(state => state.jobTitles);
    const navigate = useNavigate();
    const [filterValues, setFilterValues] = useState({
        name: '',
        class_id: '',
        job_title_id: ''
    });


    const currentMonth = filters.month
        ? parseInt(filters.month.split('-')[1], 10)
        : new Date().getMonth() + 1;

    const handleMonthChange = (e) => {
        const monthValue = e.target.value;
        // Dispatch filter change with month number (will be converted to YYYY-MM in reducer)
        dispatch(setFilters({ month: monthValue }));
    };

    const [filteredList, setFilteredList] = useState([]);
    const [validatedRows, setValidatedRows] = useState([]);

    useEffect(() => {
        dispatch(getClasses());
        dispatch(getJobs());
        dispatch(getSalaries(filters));
    }, [dispatch, filters]);


    const classOptions = useMemo(() => {
        return Array.isArray(classes)
            ? classes.map(cls => ({ id: cls.id, name: cls.name }))
            : [];
    }, [classes]);

    const jobTitleOptions = useMemo(() => {
        return Array.isArray(jobTitles)
            ? jobTitles.map(job => ({ id: job.id, name: job.name }))
            : [];
    }, [jobTitles]);

    useEffect(() => {
        if (Array.isArray(list)) {
            const filtered = list.filter(item => {
                const employee = item.employee || {};
                const employeeClassName = employee.class?.name;
                const employeeJobTitleName = employee.jobTitle?.name;

                const selectedClass = classes.find(c => c.id.toString() === filterValues.class_id);
                const selectedJob = jobTitles.find(j => j.id.toString() === filterValues.job_title_id);

                const matchesName =
                    filterValues.name === '' ||
                    (employee.full_name &&
                        employee.full_name.toLowerCase().includes(filterValues.name.toLowerCase()));

                const matchesClass =
                    filterValues.class_id === '' ||
                    (employeeClassName && selectedClass && employeeClassName === selectedClass.name);

                const matchesJob =
                    filterValues.job_title_id === '' ||
                    (employeeJobTitleName && selectedJob && employeeJobTitleName === selectedJob.name);

                return matchesName && matchesClass && matchesJob;
            });

            setFilteredList(filtered);
        }
    }, [list, filterValues, classes, jobTitles]);


    useEffect(() => {
        if (Array.isArray(filteredList)) {
            const validated = filteredList.map(item => ({
                id: item.id,
                final_value: Number(item.final_value ?? 0),
                full_name: item.employee?.full_name || 'غير معروف',
                class_id: item.employee?.class?.name || 'غير معروف',
                job_title_id: item.employee?.jobTitle?.name || 'غير معروف',
            }));
            setValidatedRows(validated);
        }
    }, [filteredList]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilterValues(prev => ({
            ...prev,
            [name]: value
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
                        <input
                            type="text"
                            id="name-filter"
                            name="name"
                            value={filterValues.name}
                            onChange={handleFilterChange}
                            placeholder="ابحث باسم الموظف"
                        />
                    </div>

                    <div className="filter-item">
                        <label htmlFor="class-filter">فلترة بالفئة:</label>
                        <select
                            id="class-filter"
                            name="class_id"
                            value={filterValues.class_id}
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
                            name="job_title_id"
                            value={filterValues.job_title_id}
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
                </div>
            </div>

            <div className="summary-info">
                <div className="summary-item">
                    <span className="summary-label">عدد الموظفين:</span>
                    <span className="summary-value">{validatedRows.length}</span>
                </div>
                <div className="summary-item">
                    <span className="summary-label">إجمالي الرواتب:</span>
                    <span className="summary-value">
                        {validatedRows.reduce((sum, item) => sum + item.final_value, 0).toLocaleString()} SYP
                    </span>
                </div>
            </div>

            <div className="data-grid-container">
                <DataGrid
                    autoHeight
                    rows={validatedRows}
                    columns={columns}
                    pageSize={10}
                    rowsPerPageOptions={[10, 25, 50]}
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
                    }}
                    sx={{
                        width:'auto',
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
        </div>
    );
}
