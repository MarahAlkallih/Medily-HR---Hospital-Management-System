import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Topbar.css";
import profile from "../../assets/topbar/Male User.svg"
import { useSelector } from "react-redux";
import topbarConfig from "../../routes/topbarConfig.js";
import Profile from "../profile/Profile.jsx";
import { useDispatch } from "react-redux";
import { setEmployeePage } from "../../features/employees/EmployeesPageSlice.js";

const Topbar = () => {
    const dispatch = useDispatch();

    const navigate = useNavigate();
    const location = useLocation();
    const path = location.pathname;
    const config = topbarConfig[path] ?? {
        sectionTitle: "",
        breadcrumbs: [],
        tabs: [],
    };
    const collapsed = useSelector((state) => state.sidebar.collapsed);

    return (
        <div className="topbar-container"
        style={{
            width: !collapsed ? "calc(100% - var(--sidebar-width) + 70px)":"100%"
        }}>
            <div className="header">
                <div className="profile">
                    <Profile />
                </div>
                <div className="paths">
                    {config?.paths?.map((tab, idx) => (
                        <span key={idx}>
                            {idx > 0 && <span className="separator">›</span>}
                            {tab}
                        </span>
                    ))}

                </div>
            </div>

            <div className="topbar-content">
                {config.sectionTitle && <h2 className="section-title">{config.sectionTitle}</h2>}
                <div className="topbar-tabs">
                    {config.tabs.length > 0 &&
                        config.tabs.map((tab) => (
                            <button
                                key={tab.label}
                                className={`tab-button ${location.pathname === tab.path ? "active" : ""}`}
                                onClick={() => {
                                    navigate(tab.path);

                                 if (tab.path.includes("add")) {
                                        dispatch(setEmployeePage("add"));
                                    } else if (tab.path.includes("list")) {
                                        dispatch(setEmployeePage("list"));
                                    }
                                }}

                            >
                                {tab.label}
                            </button>
                        ))}

                </div>
            </div>
        </div>

    );
};

export default Topbar;
