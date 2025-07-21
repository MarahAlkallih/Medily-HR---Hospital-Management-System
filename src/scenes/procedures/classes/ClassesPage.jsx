import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Eye, Pencil, Trash2, RefreshCw } from 'lucide-react';
import { toast } from 'react-toastify';

import {
    getClasses,
    addClass,
    editClass,
    deleteClass,
    resetStatus
} from '../../../features/classes/ClassSlice.js';

import ConfirmModal from '../../../components/global/ConfirmModal';
import EditModal from '../../../components/global/EditModel.jsx';
import './ClassesPage.css';

export default function ClassesPage() {
    const dispatch = useDispatch();
    const { classes, loading, error, success } = useSelector(state => state.classes);

    const [name, setName] = useState('');
    const [search, setSearch] = useState('');
    const [editing, setEditing] = useState(null);
    const [operationType, setOperationType] = useState(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteTargetId, setDeleteTargetId] = useState(null);

    useEffect(() => {
        dispatch(getClasses());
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
        if (!name.trim()) return toast.warning('الرجاء إدخال اسم الفئة');

        const data = { name };
        setOperationType(editing ? 'edit' : 'add');

        if (editing) {
            await dispatch(editClass({ id: editing.id, data })).unwrap();
        } else {
            await dispatch(addClass(data)).unwrap();
        }

        setName('');
        setEditing(null);
        dispatch(getClasses());
    };

    const handleEdit = (item) => {
        setEditing(item);
        setName(item.name);
    };

    const confirmDelete = async () => {
        if (deleteTargetId) {
            setOperationType('delete');
            await dispatch(deleteClass(deleteTargetId)).unwrap();
            dispatch(getClasses());
            setDeleteTargetId(null);
        }
        setConfirmOpen(false);
    };

    const handleDeleteClick = (id) => {
        setDeleteTargetId(id);
        setConfirmOpen(true);
    };

    const filteredClasses = classes?.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase())
    ) || [];

    return (
        <div className="page-container">
            <h1 className="page-title">إدارة الفئات</h1>

            {error && (
                <div className="error-refresh">
                    <p className="error-message">فشل في تحميل البيانات</p>
                    <button className="refresh-button" onClick={() => dispatch(getClasses())}>
                        <RefreshCw size={18} /> إعادة تحميل
                    </button>
                </div>
            )}

            <div className="card">
                <div className="form-section form-section-top">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="اسم الفئة"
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
                        placeholder="ابحث عن اسم الفئة..."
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
                            <th>اسم الفئة</th>
                            <th>الإجراءات</th>
                        </tr>
                        </thead>
                        <tbody>
                        {filteredClasses.map((item) => (
                            <tr key={item.id}>
                                <td>{item.name}</td>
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
                message="هل أنت متأكد من حذف هذه الفئة؟"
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
        </div>
    );
}
