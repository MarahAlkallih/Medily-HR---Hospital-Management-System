import LogsListPage from "../../../components/listLogs/LogsListPage.jsx";
import { fetchAllInfoLogs, setPage, setItemsPerPage } from "../../../features/info/InfoLogs/InfoLogs.js";

const InfoLogsPage = () => {
    return (
        <LogsListPage
            title="سجلات النظام"
            sliceSelector={(state) => state.infoLogs}
            fetchAction={fetchAllInfoLogs}
            setPage={setPage}
            setItemsPerPage={setItemsPerPage}
            withPagination={false}
        />
    );
};

export default InfoLogsPage;
