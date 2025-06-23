//src/components/global/ConfirmModal
import React from 'react';
import './ConfirmModal.css';
import {createPortal} from "react-dom";

const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
    if (!isOpen) return null;



    return createPortal(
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
        ,document.body
    );
};

export default ConfirmModal;
