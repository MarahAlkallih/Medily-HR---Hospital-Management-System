import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchEmp, setPage } from '../../features/employees/EmpSlice.js';
import { createPortal } from "react-dom";

const EmployeeSelectModal = ({ onClose, onSelect }) => {
    const dispatch = useDispatch();
    const { data, pagination, loading } = useSelector(state => state.employees);
    const [search, setSearch] = useState('');
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
        return () => setIsMounted(false);
    }, []);

    useEffect(() => {
        if (isMounted) {
            dispatch(fetchEmp({ page: pagination.currentPage, limit: 5, search }));
        }
    }, [dispatch, pagination.currentPage, search, isMounted]);

    const handleSelect = (employee) => {
        onSelect(employee);
        onClose();
    };

    if (!isMounted) return null;

    return createPortal((
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2><i className="fas fa-users"></i> اختيار موظف</h2>
                    <button
                        className="close-btn"
                        onClick={onClose}
                        aria-label="إغلاق"
                    >
                        <i className="fas fa-times"></i>
                    </button>
                </div>

                <div className="search-container">
                    <div className="input-group">
                        <input
                            type="text"
                            placeholder="ابحث باسم الموظف..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="form-control"
                        />
                        <div className="input-group-append">
                            <span className="input-group-text">
                                <i className="fas fa-search"></i>
                            </span>
                        </div>
                    </div>
                </div>

                {loading ? (
                    <div className="loading-container">
                        <i className="fas fa-spinner fa-spin fa-2x"></i>
                        <p>جاري التحميل...</p>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover">
                            <thead className="thead-light">
                            <tr>
                                <th>الاسم</th>
                                <th>المسمى الوظيفي</th>
                                <th>العمليات</th>
                            </tr>
                            </thead>
                            <tbody>
                            {data.map(emp => (
                                <tr key={emp.id}>
                                    <td>{emp.name}</td>
                                    <td>{emp.position}</td>
                                    <td>
                                        <button
                                            className="btn btn-sm btn-outline-primary"
                                            onClick={() => handleSelect(emp)}
                                        >
                                            <i className="fas fa-check"></i> اختيار
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                )}

                <div className="pagination d-flex justify-content-between align-items-center">
                    <button
                        className="btn btn-outline-secondary"
                        disabled={pagination.currentPage === 1}
                        onClick={() => dispatch(setPage(pagination.currentPage - 1))}
                    >
                        <i className="fas fa-chevron-right"></i> السابق
                    </button>
                    <span>صفحة {pagination.currentPage} من {pagination.totalPages}</span>
                    <button
                        className="btn btn-outline-secondary"
                        disabled={pagination.currentPage >= pagination.totalPages}
                        onClick={() => dispatch(setPage(pagination.currentPage + 1))}
                    >
                        التالي <i className="fas fa-chevron-left"></i>
                    </button>
                </div>

                <div className="modal-footer">
                    <button onClick={onClose} className="btn btn-secondary">
                        <i className="fas fa-times"></i> إغلاق
                    </button>
                </div>
            </div>
        </div>
    ), document.body);
};

export default EmployeeSelectModal;
