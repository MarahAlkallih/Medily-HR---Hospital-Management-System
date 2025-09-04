import React, {useEffect, useState} from 'react';
import { Link, useLocation } from "react-router-dom";
import './SideBar.css';
import { getSideBarData } from "./SideBarData.jsx";
import medly from '../../assets/sidebar/medly.svg';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {toggleSidebar} from "../../features/layout/sidebar/SidebarSlice.js";
import {useDispatch, useSelector} from "react-redux";

function SideBar() {
    const location = useLocation();
    const collapsed = useSelector((state) => state.sidebar.collapsed);
    const dispatch = useDispatch();
    const SideBarData = getSideBarData()

    useEffect(() => {
        document.documentElement.style.setProperty('--sidebar-width', collapsed ? '70px' : '240px');
    }, [collapsed]);

    return (
        <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
            <button className="toggle-btn" onClick={() => dispatch(toggleSidebar())}>
                {collapsed ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
            </button>

            <div className="sidebar-header">
                <img src={medly} className="logo" alt="logo" />
            </div>

            <ul className="sidebar-list">
                {SideBarData.map((val, key) => {
                    const isActive = location.pathname.includes(val.link);
                    return (
                        <li
                            className={`sidebar-item ${isActive ? "selected" : "not"}`}
                            key={key}
                        >
                            <Link to={val.link} className="sidebar-link">
                                <div className="icon">{val.icon}</div>
                                {!collapsed && <div className="title">{val.title}</div>}
                            </Link>
                        </li>
                    );
                })}
            </ul>

            {!collapsed && (
                <div className="sidebar-footer">
                    جميع الحقوق محفوظة © 2025
                </div>
            )}
        </div>
    );
}

export default SideBar;
