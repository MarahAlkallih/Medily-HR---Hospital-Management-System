import React from 'react';
import './ConfirmModal.css';
import { createPortal } from "react-dom";

const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
    if (!isOpen) return null;

    return createPortal(
        <div className="confirm-modal-backdrop">
            <div className="confirm-modal-box">
                <h3 className="confirm-modal-title">{title}</h3>
                <p className="confirm-modal-message">{message}</p>
                <div className="confirm-modal-actions">
                    <button className="confirm-modal-btn cancel" onClick={onCancel}>إلغاء</button>
                    <button className="confirm-modal-btn confirm" onClick={onConfirm}>تأكيد</button>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default ConfirmModal;
