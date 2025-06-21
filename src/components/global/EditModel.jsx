import React from 'react';
import './editModel.css';
import {useSelector} from "react-redux";

export default function EditModal({ open, onClose, onSubmit, name, setName, type, setType }) {
    if (!open) return null;
    const {aq} = useSelector((state) => state.qualifications);

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>تعديل المؤهل</h2>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input"
                    placeholder="اسم المؤهل"
                />{
                type &&
                <select
                    value={type}
                    onChange={( e ) => setType(e.target.value)}
                    className="input"
                >
                    <option>اختر النوع</option>
                    {aq.map(( q, index ) => (
                        <option key={index} value={q.type}>{q.type}</option>
                    ))
                    }
                </select>}
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button className="button" onClick={() => {
                        onSubmit();
                        onClose();
                    }}>حفظ</button>
                    <button className="btn cancel" style={{ backgroundColor: '#d2d4d5' }} onClick={onClose}>إلغاء</button>
                </div>
            </div>
        </div>
    );
}
