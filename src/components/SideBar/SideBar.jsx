import React, { useEffect } from 'react';
import { Link, useLocation } from "react-router-dom";
import './SideBar.css';
import medly from '../../assets/sidebar/medly.svg';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { toggleSidebar } from "../../features/layout/sidebar/SidebarSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { useSideBarData } from "../hooks/sidebarData.jsx";

function SideBar() {
    const location = useLocation();
    const collapsed = useSelector((state) => state.sidebar.collapsed);
    const dispatch = useDispatch();
    const SideBarData = useSideBarData();


    const permissionsLoaded = useSelector(state => state.auth.permissions !== null);

    useEffect(() => {
        document.documentElement.style.setProperty('--sidebar-width', collapsed ? '70px' : '240px');
    }, [collapsed]);


    const skeletonCount = 6;

    return (
        <div className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
            <button className="toggle-btn" onClick={() => dispatch(toggleSidebar())}>
                {collapsed ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
            </button>

            <div className="sidebar-header">
                <img src={medly} className="logo" alt="logo" />
            </div>

            <ul className="sidebar-list">
                {!permissionsLoaded ? (

                    Array.from({ length: skeletonCount }).map((_, idx) => (
                        <li className="sidebar-item skeleton" key={idx}>
                            <div className="sidebar-link">
                                <div className="icon skeleton-box"></div>
                                {!collapsed && <div className="title skeleton-box"></div>}
                            </div>
                        </li>
                    ))
                ) : (
                    SideBarData.map((val, key) => {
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
                    })
                )}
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
