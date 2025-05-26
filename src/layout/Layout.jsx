import React from 'react';
import SideBar from '../components/SideBar/SideBar.jsx';
import Topbar from "../components/Topbar/Topbar.jsx";
import './Layout.css';
import ProtectedRoute from "../components/ProtectedRouter.jsx";
import {Outlet} from "react-router-dom";

const Layout = () => {
    return (
        <div className="layout">
            <div className="sidebar">
                <SideBar />
            </div>
            <div className="main-content">
                    <Topbar className="topbar" />
                    <Outlet/>
                <div className="page-content">
                    <ProtectedRoute>
                        // routes here @abdulkader
                    </ProtectedRoute>
                </div>
            </div>
        </div>
    );
};

export default Layout;
