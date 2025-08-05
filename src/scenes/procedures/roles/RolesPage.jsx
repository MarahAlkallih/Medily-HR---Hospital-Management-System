import React, { useEffect, useState } from 'react';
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
import EditModal from '../../../components/global/EditModel.jsx';
import PermissionsModal from '../../../components/global/PermissionsModal.jsx';

import './rolesPage.css';

export default function RolesPage() {
    const dispatch = useDispatch();
    const { roles, loading, error, success } = useSelector(state => state.roles);

    const [name, setName] = useState('');
    const [editing, setEditing] = useState(null);
    const [search, setSearch] = useState('');
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteTargetId, setDeleteTargetId] = useState(null);
    const [operationType, setOperationType] = useState(null);
    const [permissionsModalOpen, setPermissionsModalOpen] = useState(false); // تم التعديل هنا
    const [selectedRole, setSelectedRole] = useState(null);

    const [modalOpen, setModalOpen] = useState(false);
    const [selectedRoleId, setSelectedRoleId] = useState(null);
    const [selectedRoleName, setSelectedRoleName] = useState('');

    const handleEditPermissions = (role) => {
        setSelectedRoleId(role.id);
        setSelectedRoleName(role.name);
        setModalOpen(true);
    };

    useEffect(() => {
        dispatch(getRoles());
    }, [dispatch]);

    useEffect(() => {
        if (!operationType) return;
        if (error) toast.error(error);
        else if (success) toast.success('تمت العملية بنجاح');
        dispatch(resetStatus());
        setOperationType(null);
    }, [error, success, operationType, dispatch]);

    const handleOpenPermissionsModal = (role) => {
        setSelectedRole(role);
        setPermissionsModalOpen(true); // تم التعديل هنا
    };

    const handleClosePermissionsModal = () => {
        setPermissionsModalOpen(false); // تم التعديل هنا
    };

    const handleSubmitRole = async () => {
        if (!name.trim()) {
            return toast.warning('الرجاء إدخال اسم الدور');
        }
        setOperationType(editing ? 'edit' : 'add');
        const data = { name };
        if (editing) {
            await dispatch(editRole({ id: editing.id, data }));
        } else {
            await dispatch(addRole(data));
        }
        setName('');
        setEditing(null);
    };

    const confirmDelete = async () => {
        if (deleteTargetId) {
            setOperationType('delete');
            await dispatch(deleteRole(deleteTargetId));
            setDeleteTargetId(null);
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

    const filteredRoles = roles.filter(role =>
        role.name.toLowerCase().includes(search.toLowerCase())
    );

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
                    <button onClick={handleSubmitRole} className="button">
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
                        {filteredRoles.map(item => (
                            <tr key={item.id}>
                                <td>{item.name}</td>
                                <td>
                                    <div className="pre-action-buttons">
                                        <button onClick={() => toast.info(`عرض: ${item.name}`)} className="icon-button icon-purple">
                                            <Eye size={18} />
                                        </button>
                                        <button onClick={() => handleEdit(item)} className="icon-button icon-green">
                                            <Pencil size={18} />
                                        </button>
                                        <button onClick={() => handleDeleteClick(item.id)} className="icon-button icon-red">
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
                onSubmit={handleSubmitRole}
                name={name}
                setName={setName}
            />

            {/* تم التعديل هنا - استخدام حالة منفصلة لفتح النافذة */}
            <PermissionsModal
                open={modalOpen}
                onClose={handleClosePermissionsModal}
                roleName={selectedRole?.name || ''}
                id={selectedRole?.id || null}
            />
        </div>
    );
}
