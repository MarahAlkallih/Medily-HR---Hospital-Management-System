import "./PenaltiesList.css";
import {
  fetchAllPen,
  resetStatus,
  verifyPen,
  platePen,
} from "../../features/penalties/PenaltiesSlice";
import { useEffect, useMemo, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { DataGrid } from "@mui/x-data-grid";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import BookmarkRemoveIcon from "@mui/icons-material/BookmarkRemove";
import ConfirmModal from "../../components/global/ConfirmModal";
import { getErrorMessage } from "../../components/utils/errorMessage";

const PenaltiesList = () => {
  const dispatch = useDispatch();
  const { penalties, loading, error } = useSelector(
    (state) => state.penalties
  );

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [actionType, setActionType] = useState(null);

  useEffect(() => {
    dispatch(fetchAllPen());
  }, [dispatch]);

  const rowsSource = useMemo(() => {
    if (Array.isArray(penalties)) return penalties;
    if (Array.isArray(penalties?.data)) return penalties.data;
    return [];
  }, [penalties]);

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
        toast.success(" تم تأكيد العقوبة بنجاح");
      } else if (actionType === "plate") {
        await dispatch(platePen({ penalty_id: selectedId })).unwrap();
        toast.success(" تم طي العقوبة بنجاح");
      }

      dispatch(fetchAllPen());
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
    { field: "full_name", headerName: "اسم الموظف", flex: 1, minWidth: 150 },
    { field: "title", headerName: "العنوان", flex: 1, minWidth: 120 },
    { field: "pay_status", headerName: "حالة الدفع", flex: 0.8, minWidth: 110 },
    {
      field: "pleated",
      headerName: "مطوية",
      flex: 0.6,
      minWidth: 90,
      renderCell: (params) => (params.value ? "مطوية" : "غير مطوية"),
    },
    { field: "add_date", headerName: "تاريخ الإضافة", flex: 0.9, minWidth: 120 },
    { field: "value", headerName: "القيمة", flex: 0.7, minWidth: 100 },
    { field: "start_month", headerName: "بداية الشهر", flex: 0.9, minWidth: 120 },
    { field: "months", headerName: "عدد الأشهر", flex: 0.6, minWidth: 90 },
    {
      field: "actions",
      headerName: "الإجراءات",
      sortable: false,
      flex: 1,
      renderCell: (params) => {
        const { pleated, verified, id } = params.row;

        if (pleated) {
          if (verified) return <span>تم التأكيد والطي</span>;
          return <span>تم الطي</span>;
        }

        if (verified) {
          return (
            <BookmarkRemoveIcon
              style={{ cursor: "pointer", color: "#8C80BF" }}
              titleAccess="طي العقوبة"
              onClick={() => handleOpenConfirm(id, "plate")}
            />
          );
        }

        return (
          <div style={{ display: "flex", gap: 10, margin: "20px" }}>
            <CheckCircleIcon
              style={{ cursor: "pointer", color: "#E38EE9" }}
              titleAccess="تأكيد العقوبة"
              onClick={() => handleOpenConfirm(id, "verify")}
            />
            <BookmarkRemoveIcon
              style={{ cursor: "pointer", color: "#8C80BF" }}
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
      rowsSource.map((pen) => ({
        id: pen.id,
        full_name: pen.employee?.full_name || "",
        title: pen.title ?? "",
        pay_status: pen.pay_status ?? "",
        pleated: Boolean(pen.pleated),
        verified: Boolean(pen.verified), 
        add_date: pen.add_date
          ? new Date(pen.add_date).toLocaleDateString("ar-EG")
          : "",
        value: pen.value ?? "",
        start_month: pen.start_month
          ? new Date(pen.start_month).toLocaleDateString("ar-EG")
          : "",
        months: pen.months ?? "",
      })),
    [rowsSource]
  );

  return (
    <div className="penlties-list" style={{ height: 520, width: "100%" }}>
      

      {error ? (
        <div
          style={{
            textAlign: "center",
            padding: "50px",
            color: "red",
            fontWeight: "bold",
          }}
        >
          خطأ في الاتصال بالخادم
        </div>
      ) : (
        <DataGrid
          rows={rows}
          columns={columns}
          loading={loading}
          disableRowSelectionOnClick
          pageSizeOptions={[5, 10, 25]}
          initialState={{
            pagination: { paginationModel: { pageSize: 10, page: 0 } },
          }}
          localeText={{
            noRowsLabel: "لا توجد بيانات",
            footerRowSelected: (count) => `${count} صفوف محددة`,
          }}
          sx={{
            direction: "rtl",
            fontFamily: "'Cairo', sans-serif",
            "& .MuiDataGrid-cell": { textAlign: "right" },
            "& .MuiDataGrid-columnHeaderTitle": {
              textAlign: "right",
              fontWeight: "bold",
            },
            "& .MuiDataGrid-columnHeaders": { backgroundColor: "#f5f5f5" },
            "& .MuiDataGrid-row": { minHeight: 40 },
          }}
        />
      )}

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

export default PenaltiesList;
