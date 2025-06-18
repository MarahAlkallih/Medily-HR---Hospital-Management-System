//src/components/global/ConfirmModal
import React from 'react';
import './ConfirmModal.css';

const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
    if (!isOpen) return null;



    return (
        <div className="modal-backdrop">
            <div className="modal-box">
                <h3>{title}</h3>
                <p>{message}</p>
                <div className="modal-actions">
                    <button className="btn cancel" onClick={onCancel}>إلغاء</button>
                    <button className="btn confirm" onClick={() => {
                        onConfirm();
                        onCancel();
                    }
                    }>تأكيد</button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;
