import React from 'react';
import SideBar from "../../components/SideBar/SideBar";
import { Outlet } from 'react-router-dom';
const EmployeeManagement = () => {
    return (
        <div>
            <SideBar />
            <div>
                <Outlet/>
            </div>
        </div>
    );
};

export default EmployeeManagement;
