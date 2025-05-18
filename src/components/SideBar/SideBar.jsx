
import React from 'react';
import { Link } from "react-router-dom";
import './SideBar.css';
import { SideBarData } from "./SideBarData";
import medly from '../../assets/sidebar/medly.png';
function SideBar() {
    return (
        <div className="sidebar">
            <div className="sidebar-header">
                <img src={medly} className="logo" alt="logo" />
            </div>

            <ul className="sidebar-list">
                {SideBarData.map((val, key) => (
                    <li className="sidebar-item" key={key}>
                        <Link to={val.link} className="sidebar-link">
                            <div className="icon">{val.icon}</div>
                            <div className="title">{val.title}</div>
                        </Link>
                    </li>
                ))}
            </ul>

            <div className="sidebar-footer">
                جميع الحقوق محفوظة © 2025
            </div>
        </div>
    );
}

export default SideBar;