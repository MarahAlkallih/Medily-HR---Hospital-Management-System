import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { Eye, Pencil, Trash2 } from 'lucide-react';

import {
    addAQ,
    deleteAQ,
    editAQ,
    getAQ,
    resetStatus
} from '../../../features/academic qualifications/aqSlice.js';

import ConfirmModal from '../../../components/global/ConfirmModal';
import './qualificationPage.css';
import EditModal from "../../../components/global/EditModel.jsx";

export default function QualificationsPage() {
    const dispatch = useDispatch();
    const { aq, loading, error, success } = useSelector(state => state.qualifications);

    const [name, setName] = useState('');
    const [type, setType] = useState('certificate');
    const [editing, setEditing] = useState(null);
    const [search, setSearch] = useState('');
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteTargetId, setDeleteTargetId] = useState(null);
    const [operationType, setOperationType] = useState(null);

    // أنواع المؤهلات المعروضة باللغة العربية
    const qualificationTypes = [
        { value: 'certificate', label: 'شهادة' },
        { value: 'specialization', label: 'تخصص' },
        { value: 'subspecialty', label: 'تخصص فرعي' },
    ];

    useEffect(() => {
        dispatch(getAQ());
    }, [dispatch]);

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
        if (!name.trim() || !type.trim()) return toast.warning('الرجاء إدخال معلومات المؤهل الاكاديمي');

        const data = { name, type };
        setOperationType(editing ? 'edit' : 'add');

        if (editing) {
            await dispatch(editAQ({ id: editing.id, data })).unwrap();
        } else {
            await dispatch(addAQ(data)).unwrap();
        }

        setName('');
        setType('certificate');
        dispatch(getAQ());
    };

    const confirmDelete = async () => {
        if (deleteTargetId) {
            setOperationType('delete');
            await dispatch(deleteAQ(deleteTargetId)).unwrap();
            setDeleteTargetId(null);
            dispatch(getAQ());
        }
        setConfirmOpen(false);
    };

    const handleEdit = (item) => {
        setEditing(item);
        setName(item.name);
        setType(item.type);
    };

    const handleDeleteClick = (id) => {
        setDeleteTargetId(id);
        setConfirmOpen(true);
    };

    const filteredQualifications = aq?.filter(q =>
        q.name.toLowerCase().includes(search.toLowerCase())
    ) || [];

    return (
        <div className="page-container">
            <h1 className="page-title">إدارة المؤهلات الوظيفية</h1>

            <div className="card">
                <div className="form-section">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="اسم المؤهل"
                        className="input"
                    />
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="input"
                    >
                        <option value="">اختر نوع المؤهل</option>
                        {qualificationTypes.map(opt => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                    <button onClick={handleSubmit} className="button">
                        {editing ? 'تعديل' : 'إضافة'}
                    </button>
                </div>
            </div>

            <div className="table-container">
                <div className="search-wrapper">
                    <input
                        type="text"
                        placeholder="ابحث عن المؤهل العلمي..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="input search-input"
                    />
                </div>

                {loading ? (
                    <div className="loading-text">جاري التحميل...</div>
                ) : (
                    <table className="table">
                        <thead>
                        <tr>
                            <th>اسم المؤهل</th>
                            <th>النوع</th>
                            <th>الإجراءات</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredQualifications.map((item) => (
                            <tr key={item.id}>
                                <td>{item.name}</td>
                                <td>{qualificationTypes.find(q => q.value === item.type)?.label || item.type}</td>
                                <td>
                                    <div className="pre-action-buttons">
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
                message="هل أنت متأكد من حذف هذا المؤهل؟"
                onConfirm={confirmDelete}
                onCancel={() => setConfirmOpen(false)}
            />
            <EditModal
                open={!!editing}
                onClose={() => {
                    setEditing(null);
                    setName('');
                    setType('certificate');
                }}
                onSubmit={handleSubmit}
                name={name}
                setName={setName}
                type={type}
                setType={setType}
            />
        </div>
    );
}
