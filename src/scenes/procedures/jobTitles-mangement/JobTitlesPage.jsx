import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { Pencil, Trash2, Eye } from 'lucide-react';
import ConfirmModal from '../../../components/global/ConfirmModal';
import { addJob, deleteJob, editJob, getJobs } from '../../../features/job title/jobTitlesSlice.js';
import './jobTitlesPage.css'
import {resetStatus} from "../../../features/admins/AdminSlice.js";

export default function JobTitlesPage() {
    const dispatch = useDispatch();
    const {  jobTitles, loading, error, success } = useSelector((state) => state.jobTitles);

    const [name, setName] = useState('');
    const [editing, setEditing] = useState(null);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [deleteTargetId, setDeleteTargetId] = useState(null);
    const [operationType, setOperationType] = useState(null);
    const [search, setSearch] = useState('');



    useEffect(() => {
        dispatch(getJobs());
    }, [dispatch]);

    useEffect(() => {
        if (!operationType || loading) return;

        if (error) {
            toast.error(error);
        } else if (success) {
            toast.success('تمت العملية بنجاح');
        }

        dispatch(resetStatus());
        setOperationType(null);
    }, [error, success, loading, operationType, dispatch]);


    const handleSubmit = async () => {
        if (!name.trim()) return toast.warning('الرجاء إدخال اسم الوظيفة');
        setOperationType(editing ? 'edit' : 'add');
        if (editing) {
            await dispatch(editJob({ id: editing.id, data: { name } })).unwrap();
            await dispatch(getJobs());
            setEditing(null);
        } else {
            await dispatch(addJob({ name }));
            await dispatch(getJobs());
        }
        setName('');
        dispatch(getJobs());
    };

    const confirmDelete = async () => {
        if (deleteTargetId) {
            setOperationType('delete');
            await dispatch(deleteJob(deleteTargetId)).unwrap();
            await dispatch(getJobs());
        }
        setDeleteTargetId(null);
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

    const filteredJobTitles = jobTitles.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );



    return (
        <div className="page-container">
            <h1 className="page-title">إدارة المسميات الوظيفية</h1>

            <div className="card">
                <div className="form-search-wrapper">
                    <div className="form-section">
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="اسم الوظيفة"
                            className="input"
                        />
                        <button onClick={handleSubmit} className="button">
                            {editing ? 'تعديل' : 'إضافة'}
                        </button>
                    </div>
                    <div className="search-section">
                        <input
                            type="text"
                            placeholder="بحث عن اسم وظيفة..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="input search-input"
                        />
                    </div>
                </div>


            </div>

            <div className="table-container">
                <table className="table">
                    <thead>
                    <tr>
                        <th>اسم الوظيفة</th>
                        <th>الإجراءات</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredJobTitles?.map((item) => (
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
                                </div>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <ConfirmModal
                isOpen={confirmOpen}
                title="تأكيد الحذف"
                message="هل أنت متأكد من حذف هذه الوظيفة؟"
                onConfirm={confirmDelete}
                onCancel={() => setConfirmOpen(false)}
            />
        </div>

    );
}
