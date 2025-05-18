import React from 'react';
import SideBar from '../components/SideBar/SideBar.jsx';
import Topbar from "../components/Topbar/Topbar.jsx";
import './Layout.css';

const Layout = () => {
    return (
        <div className="layout">
            <div className="sidebar">
                <SideBar />
            </div>
            <div className="main-content">
                    <Topbar className="topbar" />
                <div className="page-content">

                </div>
            </div>
        </div>
    );
};

export default Layout;
