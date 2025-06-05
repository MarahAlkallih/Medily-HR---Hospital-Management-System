import React from 'react';
import SideBar from '../components/SideBar/SideBar.jsx';
import Topbar from "../components/Topbar/Topbar.jsx";
import './Layout.css';
import ProtectedRoute from "../components/ProtectedRouter.jsx";
import {Outlet} from "react-router-dom";
import { useSelector } from "react-redux";
import AddEmployee from "../scenes/employee-management/AddEmployee.jsx"
import DisplayEmployees from '../scenes/employee-management/DisplayEmployees.jsx';
const Layout = () => {
    const currentPage = useSelector((state) => state.employeespage.currentPage);

    return (
        <div className="layout">
            <div className="sidebar">
                <SideBar />
            </div>
            <div className="main-content">
                    <Topbar className="topbar" />
                    <Outlet/>

                <div className="page-content">
                    {/* <ProtectedRoute>

                    </ProtectedRoute> */}
                     {currentPage === "add" && <AddEmployee/>}
                     {currentPage === "list" && <DisplayEmployees/>}
                    
                </div>
            </div>
        </div>
    );
};

export default Layout;
