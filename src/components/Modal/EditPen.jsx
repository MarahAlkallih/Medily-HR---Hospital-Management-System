
import React from 'react';
import {createPortal} from "react-dom";
import './editModal/EditModal.css';

export default function EditPen({ open, onClose, onSubmit, type, setType, value, setValue }) {
    if (!open) return null;

    return createPortal(
        <div className="modal-overlay">
            <div className="modal-content">
                <h2>تعديل</h2>

                <input
                    type="text"
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="input"
                    placeholder="النوع"
                />

                <input
                    type="number"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    className="input"
                    placeholder="الغرامة"
                />

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                    <button className="button" onClick={() => {
                        onSubmit();
                        onClose();
                    }}>حفظ</button>
                    <button className="btn cancel" style={{ backgroundColor: '#d2d4d5' }} onClick={onClose}>إلغاء</button>
                </div>
            </div>
        </div>,
        document.body
    );
}
