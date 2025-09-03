import React, {useCallback, useEffect, useRef, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {fetchAllInfoLogs, setItemsPerPage, setPage,} from "../../../features/info/InfoLogs/InfoLogs.js";
import "./InfoLogs.css";
import {formatDateTime, getStatusColor, getStatusIcon, getStatusMessage} from "../../../components/utils/logsUtils.js";

const InfoLogsPage = () => {
    const dispatch = useDispatch();
    const {data, pagination, loading, error} = useSelector(( state ) => state.infoLogs);
    const [localLimit, setLocalLimit] = useState(pagination.itemsPerPage);
    const observer = useRef(null);
    const lastItemRef = useRef(null);


    useEffect(() => {
        dispatch(fetchAllInfoLogs({
            page: pagination.currentPage, limit: pagination.itemsPerPage,
        }));
    }, [dispatch, pagination.currentPage, pagination.itemsPerPage]);


    const observeLastItem = useCallback(( node ) => {
        if (loading) return;
        if (observer.current) observer.current.disconnect();

        observer.current = new IntersectionObserver(( entries ) => {
            if (entries[0].isIntersecting && pagination.currentPage < pagination.totalPages && !loading) {
                dispatch(setPage(pagination.currentPage + 1));
            }
        });

        if (node) observer.current.observe(node);
    }, [loading, pagination.currentPage, pagination.totalPages, dispatch]);

    const handleLimitChange = ( e ) => {
        const newLimit = parseInt(e.target.value, 10);
        setLocalLimit(newLimit);
        dispatch(setItemsPerPage(newLimit));
        dispatch(setPage(1));
    };

    const handlePageChange = ( newPage ) => {
        if (newPage >= 1 && newPage <= pagination.totalPages) {
            dispatch(setPage(newPage));
        }
    };

    const formatDate = ( dateString ) => {
        return new Date(dateString).toLocaleDateString("ar-EG", {
            year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit",
        });
    };



    if (error) {
        return (<div className="info-logs-container">
            <div className="error-container">
                <h3 style={{display: "flex"}}>
                    <i
                        style={{alignSelf: "center"}}
                        className="fas fa-exclamation-circle"
                    ></i>
                    حدث خطأ في تحميل البيانات
                </h3>
                <p>{error || "يرجى المحاولة مرة أخرى لاحقًا"}</p>
                <button
                    onClick={() => dispatch(fetchAllInfoLogs({
                        page: pagination.currentPage, limit: pagination.itemsPerPage,
                    }))}
                    className="retry-button"
                >
                    إعادة المحاولة
                </button>
            </div>
        </div>);
    }

    return (<div className="info-logs-container">
        <div className="info-logs-header">
            <h1>سجلات النظام</h1>
            <div className="controls">
                <div className="limit-selector">
                    <span>عرض:</span>
                    <select
                        value={localLimit}
                        onChange={handleLimitChange}
                        disabled={loading}
                    >
                        <option value="5">5</option>
                        <option value="10">10</option>
                        <option value="20">20</option>
                        <option value="50">50</option>
                    </select>
                    <span>عنصر في الصفحة</span>
                </div>
            </div>
        </div>

        {loading && pagination.currentPage === 1 && (<div className="loading-container">
            <div className="loading-spinner"></div>
            <p>جاري تحميل السجلات...</p>
        </div>)}

        <div className="logs-list">
            {data.map(( log, index ) => {
                const isLast = index === data.length - 1;
                return (<div
                    key={log.id}
                    className="log-item"
                    ref={isLast ? observeLastItem : null}
                >
                    <div className="log-header">
                        <div className="log-user-info">
                            <div className="user-avatar">
                                <i className="fas fa-user-circle"></i>
                            </div>
                            <div className="user-details">
                                <div className="user-name">{log.user_full_name}</div>
                                <div className="user-username">@{log.username}</div>
                            </div>
                        </div>
                        <div className="log-date">
                            <i className="fas fa-clock"></i>
                            <span>{formatDateTime(log.createdAt)}</span>
                        </div>
                    </div>

                    <div className="log-content">
                        <div className="log-action">
                            <div className="log-method">
              <span
                  className="method-badge"
                  style={{
                      backgroundColor: log.method === "GET" ? "#4caf50" : log.method === "POST" ? "#2196f3" : log.method === "PUT" || log.method === "PATCH" ? "#ff9800" : log.method === "DELETE" ? "#f44336" : "#9c27b0",
                  }}
              >
                {log.method}
              </span>
                            </div>

                            <div className="log-url">
                                <i className="fas fa-link"></i>
                                <span>{log.url}</span>
                            </div>
                        </div>

                        <div className="log-status">
                            <div className="status-info">
              <span
                  className="status-badge"
                  style={{backgroundColor: getStatusColor(log.status_code)}}
              >
                <i className={getStatusIcon(log.status_code)}></i>
                  {getStatusMessage(log.status_code)}
              </span>
                                <span className="status-code">(رمز الحالة: {log.status_code})</span>
                            </div>
                        </div>
                    </div>
                </div>);
            })}
        </div>
        {loading && pagination.currentPage > 1 && (<div className="loading-more">
            <div className="loading-spinner"></div>
            <p>جاري تحميل المزيد...</p>
        </div>)}

        {!loading && data.length === 0 && (<div className="no-data">
            <i className="fas fa-inbox"></i>
            <p>لا توجد سجلات لعرضها</p>
        </div>)}

        <div className="pagination-controls">
            <button
                onClick={() => handlePageChange(pagination.currentPage - 1)}
                disabled={pagination.currentPage === 1 || loading}
            >
                <i className="fas fa-chevron-right"></i>
                السابق
            </button>

            <span className="page-info">
          الصفحة {pagination.currentPage} من {pagination.totalPages}
        </span>

            <button
                onClick={() => handlePageChange(pagination.currentPage + 1)}
                disabled={pagination.currentPage === pagination.totalPages || loading}
            >
                التالي
                <i className="fas fa-chevron-left"></i>
            </button>
        </div>
    </div>);
};

export default InfoLogsPage;
