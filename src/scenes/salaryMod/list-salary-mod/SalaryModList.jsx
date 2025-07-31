import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {deleteSalaryMod, getAllSalaryMod, resetStatus} from '../../../features/salary-modifications/CRUD/SalaryModSlice.js';
import {
    DataGrid,
    GridToolbarContainer,
    GridToolbarExport,
    GridToolbarFilterButton
} from '@mui/x-data-grid';
import { useNavigate } from 'react-router-dom';
import { Paper, Menu, MenuItem } from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import './SalaryModList.css';
import ReplayIcon from '@mui/icons-material/Replay';
import DeleteIcon from "@mui/icons-material/Delete";
import {getSalaries} from "../../../features/salary/salarySlice.js";
import ConfirmModal from "../../../components/global/ConfirmModal.jsx";
import {toast} from "react-toastify";


function CustomToolbar() {
    return (
        <GridToolbarContainer sx={{ justifyContent: 'flex-end', padding: '12px 16px', gap: '8px' }}>
            <GridToolbarFilterButton />
            <GridToolbarExport />
        </GridToolbarContainer>
    );
}

function validateData(mods) {
    if (!Array.isArray(mods)) return [];
    return mods.map(mod => ({
        id: mod?.id ?? 0,
        name: mod?.name ?? 'غير معروف',
        cal_type: mod?.cal_type === 'ratio' ? 'نسبة' : 'ثابت',
        value: typeof mod?.value === 'number' ? mod.value : 0,
        mod_type: mod?.mod_type ?? 'unknown'
    }));
}

export default function SalaryModList({ modType }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { salaryMods, loading, error } = useSelector(state => state.salaryMod);

    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedId, setSelectedId] = useState(null);
    const [isOpenModal , setIsOpenModal ] = useState(false);

    useEffect(() => {
        dispatch(getAllSalaryMod(modType));
        return () => dispatch(resetStatus());
    }, [dispatch, modType]);


    const validatedMods = validateData(salaryMods);

    const handleView = id => navigate(`/${modType}s/view/${id}`);
    const handleEdit = id => navigate(`/${modType}s/edit/${id}`);
    const handleDelete = async(id) => {
        try {
            await dispatch(deleteSalaryMod(id))
            toast.success('تم الحذف بنجاح')
        }
        catch (error) {
            toast.error( error?.data?.message||'حدث خطأ اثناء الحذف')
        }

    };
    const handleMenuOpen = (event, id) => {
        setAnchorEl(event.currentTarget);
        setSelectedId(id);
    };
    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedId(null);
    };

    const columns = [
        {
            field: 'id',
            headerName: 'ID',
            width: 80,
            headerAlign: 'center',
            align: 'center'
        },
        {
            field: 'name',
            headerName: 'الاسم',
            flex: 1,
            headerAlign: 'center',
            align: 'center'
        },
        {
            field: 'cal_type',
            headerName: 'نوع الحساب',
            width: 120,
            headerAlign: 'center',
            align: 'center',
        },
        {
            field: 'value',
            headerName: 'القيمة',
            width: 100,
            headerAlign: 'center',
            align: 'center',
            valueFormatter: (params) => {
                const type = params?.row?.cal_type;
                const value = params?.value;
                return type === 'ratio' ? `${value}%` : value;
            }
        },
        {
            field: 'actions',
            headerName: 'إجراءات',
            width: 200,
            headerAlign: 'center',
            align: 'center',
            renderCell: (params) => (
                <div>
                    <button className="action-button" onClick={(e) => handleMenuOpen(e, params.row.id)}>
                        <VisibilityIcon />
                    </button>
                    <button className="action-button" onClick={() => handleEdit(params.row.id)}>
                        <EditIcon />
                    </button>
                    <button className="action-button-delete" onClick={() => {
                        setSelectedId(params.row.id);
                        setIsOpenModal(true)
                    }}>
                        <DeleteIcon />
                    </button>
                </div>
            )
        }
    ];

    if (error) {
        return (
            <div className="error-container">
                <h3>حدث خطأ في تحميل البيانات</h3>
                <p>{error || 'يرجى المحاولة مرة أخرى لاحقًا'}</p>
                <button
                    onClick={() => dispatch(getAllSalaryMod(modType))}
                    className="retry-button"
                >
                    إعادة المحاولة
                </button>
            </div>
        );
    }


    return (
        <div className="salary-mod-list-container">
            <Paper className="table-container">
                <DataGrid
                    autoHeight={true}
                    rows={validatedMods}
                    columns={columns}
                    loading={loading}
                    getRowId={row => row.id}
                    disableSelectionOnClick
                    components={{ Toolbar: CustomToolbar }}
                    rowHeight={40}
                    pageSizeOptions={[10, 15]}
                    initialState={{
                        pagination: { paginationModel: { pageSize: 10, page: 0 } }
                    }}
                    localeText={{
                        toolbarFilters: 'تصفية',
                        toolbarExport: 'تصدير',
                        noRowsLabel: 'لا توجد بيانات متاحة',
                        footerRowSelected: count => `${count.toLocaleString()} صفوف مختارة`,
                        columnMenuLabel: 'القائمة',
                        columnMenuShowColumns: 'إظهار الأعمدة',
                        columnMenuFilter: 'تصفية',
                        columnMenuHideColumn: 'إخفاء',
                        columnMenuUnsort: 'عدم الفرز',
                        columnMenuSortAsc: 'فرز تصاعدي',
                        columnMenuSortDesc: 'فرز تنازلي',
                    }}
                    sx={{
                        '& .MuiDataGrid-columnHeaders': {
                            backgroundColor: '#f5f3ff',
                            borderTopLeftRadius: '16px',
                            borderTopRightRadius: '16px',
                            fontFamily: "'Cairo', sans-serif",
                            fontWeight: 700,
                            fontSize: '1rem',
                            color: '#5a4a9c',
                        },
                        '& .MuiDataGrid-cell': {
                            borderBottom: '1px solid #f0f0f0',
                            fontFamily: "'Cairo', sans-serif",
                        },
                        '& .MuiDataGrid-footerContainer': {
                            borderTop: '1px solid #f0f0f0',
                            fontFamily: "'Cairo', sans-serif",
                        },
                        overflow: 'visible'
                    }}
                />
            </Paper>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                container={document.body}
                PaperProps={{ style: { zIndex: 2000 } }}
            >
                <MenuItem onClick={() => { handleView(selectedId); handleMenuClose(); }}>
                    عرض التفاصيل
                </MenuItem>
                <MenuItem onClick={() => { handleEdit(selectedId); handleMenuClose(); }}>
                    تعديل
                </MenuItem>
            </Menu>

            <ConfirmModal
                isOpen={isOpenModal}
                title="حذف  "
                message={" هل انت متأكد من الحذف"}
                onConfirm={() => handleDelete(selectedId)}
                onCancel={() => setIsOpenModal(false)}
            />
        </div>
    );
}
