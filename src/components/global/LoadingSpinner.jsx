import React from 'react';
import {FaSpinner} from "react-icons/fa";

const LoadingSpinner = () => {
    return (
        <div className="loading-container">
            <div className="loading-content">
                <FaSpinner className="spinner-icon" />
                <h2>جاري تحميل البيانات ...</h2>
            </div>
        </div>
    );
};

export default LoadingSpinner;
