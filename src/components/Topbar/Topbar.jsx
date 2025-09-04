import React from "react";
import {useLocation, useNavigate, useParams} from "react-router-dom";
import "./Topbar.css";
import {useDispatch, useSelector} from "react-redux";
import topbarConfig from "../../routes/topbarConfig.js";
import Profile from "../profile/Profile.jsx";
import {setEmployeePage} from "../../features/employees/EmployeesPageSlice.js";

const fillParams = ( path, params ) => {
    let result = path;
    for (const key in params) {
        result = result.replace(`:${key}`, params[key]);
    }
    return result;
};

const Topbar = () => {
    const dispatch = useDispatch();
    const params = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const path = location.pathname;


    const getMatchedConfig = () => {
        console.log()
        for (const key in topbarConfig) {
            const pattern = new RegExp("^" + key.replace(/:\w+/g, "[^/]+") + "$");
            if (pattern.test(path)) {
                return {
                    ...topbarConfig[key],
                    pattern: key,
                };
            }
        }
        return {
            sectionTitle: "",
            paths: [],
            tabs: [],
            pattern: "",
        };
    };


    const config = getMatchedConfig();
    // const config = topbarConfig[path] ?? {
    //     sectionTitle: "",
    //     breadcrumbs: [],
    //     tabs: [],
    // };
    const collapsed = useSelector(( state ) => state.sidebar.collapsed);

    return (
        <div className="topbar-container"
             style={{
                 width: !collapsed ? "calc(100% - var(--sidebar-width) + 70px)" : "100%"
             }}>
            <div className="header">
                <div className="profile">
                    <Profile/>
                </div>
                <div className="paths">
                    {config?.paths?.map(( tab, idx ) => (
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
                        config.tabs.map(( tab ) => {
                            const finalPath = tab.path.includes(":") ? fillParams(tab.path, params) : tab.path;
                            return (
                                <button
                                    key={tab.label}
                                    className={`tab-button ${location.pathname === finalPath ? "active" : ""}`}
                                    onClick={() => {
                                        navigate(finalPath);


                                    }}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}


                </div>
            </div>
        </div>

    );
};

export default Topbar;
