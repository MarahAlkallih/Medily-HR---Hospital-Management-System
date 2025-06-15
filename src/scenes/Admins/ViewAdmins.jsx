import React, { useEffect, useState } from "react";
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
import {
    MoreVert,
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
    updateAdmin,
} from "../../features/admins/adminSlice";
import { getRoles } from "../../features/admins/roles/RoleSlice";
import { toast } from "react-toastify";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { arEG } from "@mui/material/locale";
import ConfirmModal from "../../components/global/ConfirmModal.jsx";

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
    const { admins, loading } = useSelector((state) => state.admins);
    const { roles } = useSelector((state) => state.roles);

    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedAdmin, setSelectedAdmin] = useState(null);
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [openRoleDialog, setOpenRoleDialog] = useState(false);
    const [newRole, setNewRole] = useState("");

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
        setSelectedAdmin(null);
    };

    const handleDelete = async () => {
        if (!selectedAdmin) return;
        try {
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

        const updatedAdmin = {
            id: selectedAdmin.id,
            name: selectedAdmin.name,
            username: selectedAdmin.username,
            role: roles.find(r => r.id === newRole),
            password: selectedAdmin.password || "",
        };

        try {
            await dispatch(updateAdmin(updatedAdmin)).unwrap();
            toast.success("تم تعديل دور المشرف بنجاح");


            dispatch(getAllAdmins());
        } catch (error) {
            toast.error(error.message || "فشل في تعديل الدور");
        } finally {
            setOpenRoleDialog(false);
            handleCloseMenu();
        }
    };

    const columns = [
        { field: "id", headerName: "#", width: 70 },
        { field: "name", headerName: "الاسم الكامل", flex: 1 },
        { field: "username", headerName: "اسم المستخدم", flex: 1 },
        {
            field: "role",
            headerName: "الدور",
            flex: 1,
            valueGetter: (params) => params?.row?.role_name || "غير معروف",
            renderCell: (params) => {
                const roleName = params.value || "غير معروف";
                const icon =
                    roleName === "super" ? (
                        <Security color="error" />
                    ) : roleName === "admin" ? (
                        <AdminPanelSettings color="primary" />
                    ) : (
                        <Person />
                    );

                return (
                    <Box display="flex" alignItems="center" gap={1}>
                        {icon}
                        <Typography>{roleName}</Typography>
                    </Box>
                );
            },
        },
        {
            field: "actions",
            headerName: "الإجراءات",
            sortable: false,
            width: 80,
            renderCell: (params) => (
                <IconButton onClick={(e) => handleOpenMenu(e, params.row)}>
                    <MoreVert />
                </IconButton>
            ),
        },
    ];

    return (
        <ThemeProvider theme={rtlTheme}>
            <Box m={3} dir="rtl">
                <Typography variant="h4" gutterBottom fontWeight="bold" textAlign="right">
                    قائمة المشرفين
                </Typography>

                {loading ? (
                    <Skeleton
                        variant="rectangular"
                        height={400}
                        animation="wave"
                        sx={{ borderRadius: 2 }}
                    />
                ) : (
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
                            rows={admins}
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
                )}

                <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleCloseMenu}
                    anchorOrigin={{ horizontal: "left", vertical: "bottom" }}
                    transformOrigin={{ horizontal: "left", vertical: "top" }}
                >
                    <MenuItem
                        onClick={() => {
                            setNewRole(selectedAdmin?.role?.id || "");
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

                <ConfirmModal
                    isOpen={openDeleteDialog}
                    title="تأكيد الحذف"
                    message="هل أنت متأكد من حذف هذا المشرف؟"
                    onCancel={() => setOpenDeleteDialog(false)}
                    onConfirm={handleDelete}
                />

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
