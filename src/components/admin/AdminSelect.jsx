// components/admins/AdminSelect.jsx
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import Select from "react-select";
import { getAllAdmins } from "../../features/admins/AdminSlice.js";
import "../employee/empSelectModal.css";

const AdminSelect = ({ onSelect, disabled, error }) => {
    const [admins, setAdmins] = useState([]);
    const [selectedAdmin, setSelectedAdmin] = useState(null);
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchAdmins = async () => {
            try {
                const action = await dispatch(getAllAdmins());
                const result = action.payload;
                setAdmins(
                    (result || []).map((admin) => ({
                        ...admin,
                        label: admin.name, // الاسم يظهر في القائمة
                        value: admin.id,   // القيمة اللي نرجعها
                    }))
                );
            } catch (err) {
                console.error("فشل تحميل المشرفين:", err);
            }
        };
        fetchAdmins();
    }, [dispatch]);

    const handleChange = (admin) => {
        setSelectedAdmin(admin);
        onSelect(admin);
    };

    return (
        <div className="async-select-wrapper">
            <Select
                value={selectedAdmin}
                onChange={handleChange}
                options={admins}
                placeholder="اختر مشرفاً..."
                isDisabled={disabled}
                getOptionLabel={(a) => (
                    <div>
                        <strong>{a.name}</strong>
                        <div style={{ fontSize: "0.8em", color: "#666" }}>{a.role}</div>
                    </div>
                )}
                getOptionValue={(a) => a.id}
            />
            {error && <div className="select-error-message">{error}</div>}
        </div>
    );
};

export default AdminSelect;
