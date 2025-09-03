import React, {Suspense, useEffect, useMemo, useState} from "react";
import {
    Box,
    Typography,
    IconButton,
    Menu,
    MenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    FormControl,
    InputLabel,
    Select,
    Skeleton,
} from "@mui/material";
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft';
import {
    Edit,
    Delete,
    AdminPanelSettings,
    Security,
    Person,
} from "@mui/icons-material";
import { DataGrid } from "@mui/x-data-grid";
import { useDispatch, useSelector } from "react-redux";
import {
    getAllAdmins,
    removeAdmin,
     updateAdminRole,
} from "../../../features/admins/AdminSlice.js";
import { getRoles } from "../../../features/admins/roles/RoleSlice.js";
import { toast } from "react-toastify";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { arEG } from "@mui/material/locale";
import {getSalaries} from "../../../features/salary/salarySlice.js";
import {useNavigate} from "react-router-dom";
const ConfirmModal = React.lazy(() => import( "../../../components/global/ConfirmModal.jsx") );

const rtlTheme = createTheme(
    {
        direction: "rtl",
        typography: {
            fontFamily: "Cairo, sans-serif",
        },
    },
    arEG
);

const ViewAdmins = () => {
    const dispatch = useDispatch();
    const { errors,admins, loading } = useSelector((state) => state.admins);
    const { roles } = useSelector((state) => state.roles);
    const navigate = useNavigate();

    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedAdmin, setSelectedAdmin] = useState({});
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [openRoleDialog, setOpenRoleDialog] = useState(false);
    const [newRole, setNewRole] = useState("");
    const validAdmins = useMemo(() => admins.filter((a) => a && a.id !== undefined), [admins]);
    useEffect(() => {
        dispatch(getAllAdmins());
        dispatch(getRoles());
    }, [dispatch]);

    const handleOpenMenu = (event, admin) => {
        setAnchorEl(event.currentTarget);
        setSelectedAdmin(admin);
    };

    const handleCloseMenu = () => {
        setAnchorEl(null);
    };

    const handleDelete = async () => {
        if (!selectedAdmin) {
            console.log(selectedAdmin)
            return;
        }
        try {
            console.log(selectedAdmin.id);
            await dispatch(removeAdmin(selectedAdmin.id)).unwrap();
            toast.success("تم حذف المشرف بنجاح");


            dispatch(getAllAdmins());
        } catch (error) {
            toast.error(error.message || "فشل في حذف المشرف");
        } finally {
            setOpenDeleteDialog(false);
            handleCloseMenu();
        }
    };

    const handleUpdateRole = async () => {
        if (!selectedAdmin || !newRole) return;

        try {
            await dispatch(updateAdminRole({ id: selectedAdmin.id, data: {role_id: newRole} })).unwrap();
            toast.success("تم تعديل دور المشرف بنجاح");
            dispatch(getAllAdmins());
        } catch (error) {
            toast.error(error.message || "فشل في تعديل الدور");
        } finally {
            setOpenRoleDialog(false);
            handleCloseMenu();
        }
    };


    const columns = useMemo(() =>
        [
            {field: "id", headerName: "#", width: 70},
            {field: "name", headerName: "الاسم الكامل", flex: 1},
            {field: "username", headerName: "اسم المستخدم", flex: 1},
            {
                field: "role",
                headerName: "الدور",
                flex: 1,
                valueGetter: ( params ) => params?.row?.role_name || "غير معروف",
                renderCell: (params) => {
                    const roleName = params.row?.role_name || "غير معروف";
                    const icon =
                        roleName === "super" ? (
                            <Security color="error" />
                        ) : roleName === "admin" ? (
                            <AdminPanelSettings color="primary" />
                        ) : (
                            <Person color="info" />
                        );

                    return (
                        <Box
                            display="flex"
                            alignItems="center"
                            justifyContent="flex-start"
                            height="100%"
                            sx={{
                                width: '100%',
                                pl: 1,
                            }}
                        >
                            {icon}
                            <Typography sx={{ ml: 1 }}>{roleName}</Typography>
                        </Box>
                    );
                }
            },
            {

                field: "actions",
                headerName: "التفاصيل",
                sortable: false,
                width: 80,
                renderCell: ( params ) => (
                    <IconButton onClick={() => {
                        console.log(params.row.id);
                        navigate(`/admins/list/view/${params.row.id}`)
                    }}
                                sx={{ color: '#E38EE9', marginRight:'30px' }}
                    >
                        <ArrowCircleLeftIcon/>
                    </IconButton>
                ),
            },
        ]
    ,[]);

    if (errors) {
        return (
            <div className="error-container">
                <h3>حدث خطأ في تحميل البيانات</h3>
                <p>{errors || 'يرجى المحاولة مرة أخرى لاحقًا'}</p>
                <button
                    onClick={() => dispatch(getAllAdmins())}
                    className="retry-button"
                >
                    إعادة المحاولة
                </button>
            </div>
        );
    }


    return (
        <ThemeProvider theme={rtlTheme}>
            <Box m={3} dir="rtl">
                <Typography variant="h4" gutterBottom fontWeight="bold" textAlign="right">
                    قائمة المشرفين
                </Typography>

                    <Box
                        sx={{
                            height: 500,
                            borderRadius: 2,
                            backgroundColor: "#fff",
                            boxShadow: 2,
                            p: 1,
                        }}
                    >
                        <DataGrid
                            loading={loading}
                            rows={validAdmins}
                            columns={columns}
                            pageSize={8}
                            rowsPerPageOptions={[8]}
                            getRowId={(row) => row.id}
                            sx={{
                                border: "none",
                                fontFamily: "Cairo",
                                direction: "rtl",
                                "& .MuiDataGrid-cell": {
                                    textAlign: "right",
                                },
                                "& .MuiDataGrid-columnHeaderTitle": {
                                    fontWeight: "bold",
                                },
                            }}
                            localeText={{
                                noRowsLabel: "لا توجد بيانات",
                                footerRowSelected: (count) => `${count.toLocaleString()} صف مختار`,
                            }}
                        />
                    </Box>


                <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleCloseMenu}
                    anchorOrigin={{ horizontal: "left", vertical: "bottom" }}
                    transformOrigin={{ horizontal: "left", vertical: "top" }}
                >
                    <MenuItem
                        onClick={() => {
                            setNewRole(selectedAdmin?.role_id || "");
                            setOpenRoleDialog(true);
                            handleCloseMenu();
                        }}
                    >
                        <Edit fontSize="small" sx={{ ml: 1 }} /> تعديل الدور
                    </MenuItem>
                    <MenuItem
                        onClick={() => {
                            setOpenDeleteDialog(true);
                            handleCloseMenu();
                        }}
                    >
                        <Delete fontSize="small" sx={{ ml: 1 }} /> حذف المشرف
                    </MenuItem>
                </Menu>

                <Suspense fallback={<div>جار التحميل ...</div>}>
                    <ConfirmModal
                        isOpen={openDeleteDialog}
                        title="تأكيد الحذف"
                        message="هل أنت متأكد من حذف هذا المشرف؟"
                        onCancel={() => setOpenDeleteDialog(false)}
                        onConfirm={handleDelete}
                    />
                </Suspense>

                <Dialog
                    open={openRoleDialog}
                    onClose={() => setOpenRoleDialog(false)}
                    dir="rtl"
                >
                    <DialogTitle sx={{ textAlign: "right" }}>تعديل دور المشرف</DialogTitle>
                    <DialogContent>
                        <FormControl fullWidth sx={{ mt: 2 }} size="small">
                            <InputLabel>الدور</InputLabel>
                            <Select
                                value={newRole}
                                label="الدور"
                                onChange={(e) => setNewRole(e.target.value)}
                            >
                                {roles.map((role) => (
                                    <MenuItem key={role.id} value={role.id}>
                                        {role.name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={() => setOpenRoleDialog(false)}>إلغاء</Button>
                        <Button variant="contained" onClick={handleUpdateRole}>
                            حفظ
                        </Button>
                    </DialogActions>
                </Dialog>
            </Box>
        </ThemeProvider>
    );
};

export default ViewAdmins;
