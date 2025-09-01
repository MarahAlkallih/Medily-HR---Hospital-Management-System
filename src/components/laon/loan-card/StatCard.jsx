
import React from 'react';
import './statCard.css'

const StatCard = ({ title, value, icon, info, color, delay }) => {
    return (
        <div
            className={`stat-card animated`}
            style={{ animationDelay: `${delay}ms` }}
        >
            <div className="card-title">
                <i className={icon}></i> {title}
            </div>
            <div className="card-value">{value}</div>
            <div className="card-info">
                <i className="fas fa-arrow-up" style={{ color }}></i>
                <span>{info}</span>
            </div>
        </div>
    );
};

export default StatCard;
