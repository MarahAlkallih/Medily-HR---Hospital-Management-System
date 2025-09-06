import { useEffect, useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { DataGrid } from "@mui/x-data-grid";
import { toast } from "react-toastify";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import BookmarkRemoveIcon from "@mui/icons-material/BookmarkRemove";
import ConfirmModal from "../global/ConfirmModal";
import EmployeeSelect from "../employee/EmployeeSelectModal";
import {
    fetchAllPen,
    resetStatus,
    verifyPen,
    platePen,
} from "../../features/penalties/PenaltiesSlice";
import './PenaltiesTable.css';
import { getErrorMessage } from "../utils/errorMessage";

const PenaltiesTable = ({ type }) => {
    const dispatch = useDispatch();
    const { penalties, loading, error, pagination } = useSelector(
        (state) => state.penalties
    );

    const [filters, setFilters] = useState({
        type,
        employee_id: null,
        page: 1,
        limit: 10,
    });

    const [confirmOpen, setConfirmOpen] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [actionType, setActionType] = useState(null);

    useEffect(() => {
        setFilters((prev) => ({ ...prev, type }));
    }, [type]);

    useEffect(() => {
        dispatch(fetchAllPen(filters));
    }, [dispatch, filters]);

    const handleEmployeeSelect = (employee) => {
        setFilters((prev) => ({
            ...prev,
            employee_id: employee.id,
            page: 1,
        }));
    };

    const resetEmployeeFilter = () => {
        setFilters((prev) => ({
            ...prev,
            employee_id: null,
            page: 1,
        }));
    };

    const handleOpenConfirm = (id, type) => {
        setSelectedId(id);
        setActionType(type);
        setConfirmOpen(true);
    };

    const handleConfirm = async () => {
        if (!selectedId || !actionType) return;
        try {
            if (actionType === "verify") {
                await dispatch(verifyPen({ penalty_id: selectedId })).unwrap();
                toast.success("تم تأكيد العقوبة بنجاح");
            } else if (actionType === "plate") {
                await dispatch(platePen({ penalty_id: selectedId })).unwrap();
                toast.success("تم طي العقوبة بنجاح");
            }
            dispatch(fetchAllPen(filters));
        } catch (err) {
            toast.error(getErrorMessage(err));
        } finally {
            dispatch(resetStatus());
            setConfirmOpen(false);
            setSelectedId(null);
            setActionType(null);
        }
    };

    const handleCancel = () => {
        setConfirmOpen(false);
        setSelectedId(null);
        setActionType(null);
    };

    const columns = [
        {
            field: "full_name",
            headerName: "اسم الموظف",
            flex: 1,
            minWidth: 150,
            headerAlign: 'center',
            align: 'center'
        },
        {
            field: "title",
            headerName: "العنوان",
            flex: 1,
            minWidth: 120,
            headerAlign: 'center',
            align: 'center'
        },
        {
            field: "pay_status",
            headerName: "حالة الدفع",
            flex: 0.8,
            minWidth: 110,
            headerAlign: 'center',
            align: 'center'
        },
        {
            field: "pleated",
            headerName: "مطوية",
            flex: 0.6,
            minWidth: 90,
            headerAlign: 'center',
            align: 'center',
            renderCell: (params) => (
                <span
                    className={
                        params.value
                            ? "penalties-list-status-plated"
                            : "penalties-list-status-pending"
                    }
                >
          {params.value ? "مطوية" : "غير مطوية"}
        </span>
            ),
        },
        {
            field: "add_date",
            headerName: "تاريخ الإضافة",
            flex: 0.9,
            minWidth: 120,
            headerAlign: 'center',
            align: 'center'
        },
        {
            field: "value",
            headerName: "القيمة",
            flex: 0.7,
            minWidth: 100,
            headerAlign: 'center',
            align: 'center'
        },
        {
            field: "start_month",
            headerName: "بداية الشهر",
            flex: 0.9,
            minWidth: 120,
            headerAlign: 'center',
            align: 'center'
        },
        {
            field: "months",
            headerName: "عدد الأشهر",
            flex: 0.6,
            minWidth: 90,
            headerAlign: 'center',
            align: 'center'
        },
        {
            field: "actions",
            headerName: "الإجراءات",
            sortable: false,
            flex: 1,
            minWidth: 150,
            headerAlign: 'center',
            align: 'center',
            renderCell: (params) => {
                const { pleated, verified, id } = params.row;

                if (pleated) {
                    if (verified)
                        return <span className="penalties-list-status-verified">تم التأكيد والطي</span>;
                    return <span className="penalties-list-status-plated">تم الطي</span>;
                }

                if (verified) {
                    return (
                        <div className="action-buttons-container">
                            <BookmarkRemoveIcon
                                className="penalties-list-action-icon penalties-list-plate-icon"
                                titleAccess="طي العقوبة"
                                onClick={() => handleOpenConfirm(id, "plate")}
                            />
                        </div>
                    );
                }

                return (
                    <div className="action-buttons-container">
                        <CheckCircleIcon
                            className="penalties-list-action-icon penalties-list-verify-icon"
                            titleAccess="تأكيد العقوبة"
                            onClick={() => handleOpenConfirm(id, "verify")}
                        />
                        <BookmarkRemoveIcon
                            className="penalties-list-action-icon penalties-list-plate-icon"
                            titleAccess="طي العقوبة"
                            onClick={() => handleOpenConfirm(id, "plate")}
                        />
                    </div>
                );
            },
        },
    ];

    const rows = useMemo(
        () =>
            (Array.isArray(penalties) ? penalties : []).map((pen) => ({
                id: pen.id,
                full_name: pen.employee?.full_name || "",
                title: pen.title ?? "",
                pay_status: pen.pay_status ?? "",
                pleated: Boolean(pen.pleated),
                verified: Boolean(pen.verified),
                add_date: pen.add_date
                    ? new Date(pen.add_date).toLocaleDateString("ar-EG")
                    : "",
                value: pen.value ? `${pen.value.toLocaleString()} SYP` : "",
                start_month: pen.start_month
                    ? new Date(pen.start_month).toLocaleDateString("ar-EG")
                    : "",
                months: pen.months ?? "",
            })),
        [penalties]
    );

    return (
        <div className="penalties-list-container">
            <div className="penalties-list-filters">
                <div className="penalties-list-filter-item">
                    <label className="penalties-list-filter-label">الموظف:</label>
                    <EmployeeSelect onSelect={handleEmployeeSelect} />
                    {filters.employee_id && (
                        <button
                            className="penalties-list-remove-button"
                            onClick={resetEmployeeFilter}
                        >
                            إزالة التصفية
                        </button>
                    )}
                </div>
                <div className="penalties-list-filter-item">
                    <label className="penalties-list-filter-label">عدد العناصر:</label>
                    <select
                        className="penalties-list-filter-select"
                        value={filters.limit}
                        onChange={(e) =>
                            setFilters((prev) => ({
                                ...prev,
                                limit: Number(e.target.value),
                                page: 1,
                            }))
                        }
                    >
                        <option value={10}>10</option>
                        <option value={25}>25</option>
                        <option value={50}>50</option>
                    </select>
                </div>
            </div>

            <div className="summary-info">
                <div className="summary-item">
                    <span className="summary-label">عدد العقوبات: </span>
                    <span className="summary-value">{pagination?.total || 0}</span>
                </div>
                <div className="summary-item">
                    <span className="summary-label">الصفحة:</span>
                    <span className="summary-value">{filters.page} من {pagination?.totalPages || 1}</span>
                </div>
            </div>

            <div className="penalties-list-grid-container">
                {error ? (
                    <div className="penalties-list-error-container">
                        <h3 className="penalties-list-error-title">خطأ في تحميل البيانات</h3>
                        <p className="penalties-list-error-message">{error}</p>
                        <button
                            className="penalties-list-retry-button"
                            onClick={() => dispatch(fetchAllPen(filters))}
                        >
                            إعادة المحاولة
                        </button>
                    </div>
                ) : (
                    <DataGrid
                        rows={rows}
                        columns={columns}
                        loading={loading}
                        paginationMode="server"
                        rowCount={pagination?.total || 0}
                        page={filters.page - 1}
                        pageSize={filters.limit}
                        onPageChange={(newPage) =>
                            setFilters((prev) => ({ ...prev, page: newPage + 1 }))
                        }
                        onPageSizeChange={(newSize) =>
                            setFilters((prev) => ({ ...prev, limit: newSize, page: 1 }))
                        }
                        className="penalties-list-data-grid"
                        sx={{
                            '& .MuiDataGrid-cell': {
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            },
                            '& .MuiDataGrid-columnHeader': {
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            },
                        }}
                    />
                )}
            </div>

            <ConfirmModal
                isOpen={confirmOpen}
                title={actionType === "verify" ? "تأكيد العقوبة" : "طي العقوبة"}
                message={
                    actionType === "verify"
                        ? "هل أنت متأكد أنك تريد تأكيد هذه العقوبة؟"
                        : "هل أنت متأكد أنك تريد طي هذه العقوبة؟"
                }
                onConfirm={handleConfirm}
                onCancel={handleCancel}
            />
        </div>
    );
};

export default PenaltiesTable;
