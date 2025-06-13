// layout/Layout.jsx
import React from 'react';
import SideBar from '../components/SideBar/SideBar.jsx';
import Topbar from "../components/Topbar/Topbar.jsx";
import './Layout.css';
import { Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

const Layout = () => {
    const collapsed = useSelector((state) => state.sidebar.collapsed);

    return (
        <div className="layout">
            <SideBar />
            <div
                className="main-content"
                style={{
                    marginRight: collapsed ? "70px" : "250px",
                    transition: "margin-right 0.3s ease",
                }}
            >
                <Topbar className="topbar" />
                <div className="page-content">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default Layout;
