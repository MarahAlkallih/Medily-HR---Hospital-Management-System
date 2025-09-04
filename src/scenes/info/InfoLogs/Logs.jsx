// pages/InfoLogsPage.jsx
import { useState } from "react";
import LogsListPage from "../../../components/listLogs/LogsListPage.jsx";
import { fetchAllInfoLogs, setPage, setItemsPerPage } from "../../../features/info/InfoLogs/InfoLogs.js";
import AdminSelect from "../../../components/admin/AdminSelect.jsx";

const InfoLogsPage = () => {
    const [selectedAdminId, setSelectedAdminId] = useState(null);

    return (
        <div>

            <div style={{ marginBottom: "1rem",direction:"rtl" }}>
                <AdminSelect onSelect={(admin) => setSelectedAdminId(admin?.id)} />
            </div>

            <LogsListPage
                title="سجلات النظام"
                sliceSelector={(state) => state.infoLogs}
                fetchAction={fetchAllInfoLogs}
                setPage={setPage}
                setItemsPerPage={setItemsPerPage}
                withPagination={false}
                extraParams={{ userId: selectedAdminId }}
            />
        </div>
    );
};

export default InfoLogsPage;
