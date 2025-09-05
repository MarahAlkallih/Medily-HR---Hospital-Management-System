import LogsListPage from "../../../components/listLogs/LogsListPage.jsx";
import { fetchAllLoginLogs, setPage, setItemsPerPage } from "../../../features/info/logins/AuthLogsSlice.js";

const LoginLogsPage = () => {
    return (
        <>
            <LogsListPage
                title="سجلات الدخول"
                sliceSelector={(state) => state.loginLogs}
                fetchAction={fetchAllLoginLogs}
                setPage={setPage}
                setItemsPerPage={setItemsPerPage}
                withPagination={false}
            />
        </>
    );
};

export default LoginLogsPage;
