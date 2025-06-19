import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { Eye, Pencil, Trash2, ShieldCheck } from 'lucide-react';

import {
    getRoles,
    addRole,
    editRole,
    deleteRole,
    resetStatus
} from '../../../features/admins/roles/RoleSlice.js';

import ConfirmModal from '../../../components/global/ConfirmModal';
import EditModal from "../../../components/global/EditModel.jsx";
import PermissionsModal from "../../../components/global/PermissionsModal.jsx";

import './rolesPage.css';
import {
    getAllPermissions,
    getPermissionsByRole,
    assignPermissionsToRole
} from "../../../features/permissions/PermissionSlice.js";

export default function RolesPage() {
    const dispatch = useDispatch();
    const { roles, loading, error, success } = useSelector(state => state.roles);
    const { allPermissions, rolePermissions } = useSelector(state => state.permissions);

    const [name, setName] = useState('');
    const [editing, setEditing] = useState(null);
    const [search, setSearch] = useState('');
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteTargetId, setDeleteTargetId] = useState(null);
    const [operationType, setOperationType] = useState(null);
    const [selectedRole, setSelectedRole] = useState(null);
    const [selectedPermissions, setSelectedPermissions] = useState([]);
    const [openModal, setOpenModal] = useState(false);

    const handleOpenPermissionsModal = async (role) => {
        setSelectedRole(role);
        await dispatch(getPermissionsByRole(role.id));
        dispatch(getAllPermissions());
        console.log(allPermissions)
        setOpenModal(true);
    };


    const handleCloseModal = () => {
        setOpenModal(false);
        setSelectedRole(null);
        setSelectedPermissions([]);
    };

    const handlePermissionsChange = (permId, checked) => {
        setSelectedPermissions(prev =>
            checked ? [...prev, permId] : prev.filter(id => id !== permId)
        );
    };

    const handleSubmitPermissions = async () => {
        if (!selectedRole) return;
        await dispatch(assignPermissionsToRole({ roleId: selectedRole.id, permissions: selectedPermissions }));
        handleCloseModal();
    };

    useEffect(() => {
        dispatch(getRoles());
    }, [dispatch]);

    useEffect(() => {
        if (rolePermissions?.length > 0) {
            setSelectedPermissions(rolePermissions.map(p => p.id));
        }
    }, [rolePermissions]);

    useEffect(() => {
        if (operationType && success && !loading) {
            toast.success('تمت العملية بنجاح');
            dispatch(resetStatus());
            setOperationType(null);
        } else if (operationType && error) {
            toast.error(error);
            dispatch(resetStatus());
            setOperationType(null);
        }
    }, [error, success, loading, operationType, dispatch]);

    const handleSubmit = async () => {
        if (!name.trim()) return toast.warning('الرجاء إدخال اسم الدور');

        const data = { name };
        setOperationType(editing ? 'edit' : 'add');

        if (editing) {
            await dispatch(editRole({ id: editing.id, data })).unwrap();
        } else {
            await dispatch(addRole(data)).unwrap();
        }

        setName('');
        setEditing(null);
        dispatch(getRoles());
    };

    const confirmDelete = async () => {
        if (deleteTargetId) {
            setOperationType('delete');
            await dispatch(deleteRole(deleteTargetId)).unwrap();
            setDeleteTargetId(null);
            dispatch(getRoles());
        }
        setConfirmOpen(false);
    };

    const handleEdit = (item) => {
        setEditing(item);
        setName(item.name);
    };

    const handleDeleteClick = (id) => {
        setDeleteTargetId(id);
        setConfirmOpen(true);
    };

    const filteredRoles = roles?.filter(role =>
        role.name.toLowerCase().includes(search.toLowerCase())
    ) || [];

    return (
        <div className="page-container">
            <h1 className="page-title">إدارة الأدوار</h1>

            <div className="card">
                <div className="form-section form-section-top">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="اسم الدور"
                        className="input"
                    />
                    <button onClick={handleSubmit} className="button">
                        {editing ? 'تعديل' : 'إضافة'}
                    </button>
                </div>
            </div>

            <div className="table-container">
                <div className="search-wrapper">
                    <input
                        type="text"
                        placeholder="ابحث عن دور..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="input search-input"
                    />
                </div>
                {loading ? (
                    <div className="loading">جاري التحميل...</div>
                ) : (
                    <table className="table">
                        <thead>
                        <tr>
                            <th>اسم الدور</th>
                            <th>الإجراءات</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredRoles.map((item) => (
                            <tr key={item.id}>
                                <td>{item.name}</td>
                                <td>
                                    <div className="action-buttons">
                                        <button
                                            onClick={() => toast.info(`عرض: ${item.name}`)}
                                            className="icon-button icon-purple"
                                        >
                                            <Eye size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleEdit(item)}
                                            className="icon-button icon-green"
                                        >
                                            <Pencil size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDeleteClick(item.id)}
                                            className="icon-button icon-red"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleOpenPermissionsModal(item)}
                                            className="icon-button icon-blue"
                                        >
                                            <ShieldCheck size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                )}
            </div>

            <ConfirmModal
                isOpen={confirmOpen}
                title="تأكيد الحذف"
                message="هل أنت متأكد من حذف هذا الدور؟"
                onConfirm={confirmDelete}
                onCancel={() => setConfirmOpen(false)}
            />

            <EditModal
                open={!!editing}
                onClose={() => {
                    setEditing(null);
                    setName('');
                }}
                onSubmit={handleSubmit}
                name={name}
                setName={setName}
            />

            <PermissionsModal
                open={openModal}
                onClose={handleCloseModal}
                permissions={allPermissions}
                selected={selectedPermissions}
                onChange={handlePermissionsChange}
                onSubmit={handleSubmitPermissions}
                roleName={selectedRole?.name}
                id={selectedRole}
            />
        </div>
    );
}
