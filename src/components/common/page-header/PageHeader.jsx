// src/components/common/PageHeader.jsx
import React from 'react';

const PageHeader = ({ title, icon, actions }) => {
    return (
        <div className="content-header">
            <h1 className="header-title">
                {icon && <i className={`${icon} me-2`}></i>}
                {title}
            </h1>
            <div className="header-actions">
                {actions}
            </div>
        </div>
    );
};

export default PageHeader;
