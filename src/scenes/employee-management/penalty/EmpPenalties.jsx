
import React, { useEffect, useMemo, useState } from "react";
import "./EmpPenalties.css";
import PenaltyDetails from "./DisplayPenDetails";
import { useParams, useNavigate } from "react-router-dom";
import { DataGrid } from "@mui/x-data-grid";
import { fetchEmpPen } from "../../../features/penalties/PenaltiesSlice";
import { useSelector, useDispatch } from "react-redux";
import { IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";
import AddPenalty from "./addPenaleties/AddPenalty.jsx";
import EditPenalty from "./editPenaleties/EditPenalty.jsx";

const EmpPenList = () => {
  const { penalties, loading, error, pagination } = useSelector((s) => s.penalties);
  const [selectedPenalty, setSelectedPenalty] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const dispatch = useDispatch();
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editId, setEditId] = useState(null);

  const { id: empId } = useParams();
  const navigate = useNavigate();

  const [page, setPage] = useState(pagination.page || 1);
  const [pageSize, setPageSize] = useState(pagination.limit || 10);

  useEffect(() => {
    dispatch(fetchEmpPen({ empId: Number(empId), page, limit: pageSize }));
  }, [dispatch, empId, page, pageSize]);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const d = new Date(dateString);
    return isNaN(d) ? "" : d.toLocaleDateString("ar-EG", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  const rows = useMemo(() => {
    return penalties.map((p) => ({
      ...p,
      add_date_display: formatDate(p.add_date),
      start_month_display: formatDate(p.start_month),
    }));
  }, [penalties]);

  const columns = [
    { field: "title", headerName: "العنوان", flex: 1 },
    { field: "pay_status", headerName: "حالة الدفع", flex: 1 },
    { field: "add_date_display", headerName: "تاريخ الإضافة", flex: 1 },
    { field: "months", headerName: "عدد الأشهر", flex: 1 },
    { field: "start_month_display", headerName: "تاريخ البداية", flex: 1 },
    { field: "value", headerName: "القيمة", flex: 1 },
    {
      field: "actions",
      headerName: "إجراءات",
      flex: 1,
      sortable: false,
      renderCell: (params) => {
        const { verified, pleated } = params.row;
        return (
            <>
              <IconButton
                  color="primary"
                  onClick={() => {


                    const idToOpen = params.row.id ?? params.row._id;
                    setSelectedPenalty(idToOpen);
                    setIsDetailsOpen(true);
                  }}
              >
                <VisibilityIcon />
              </IconButton>

              {verified || pleated ? (
                  <span style={{ margin: 8, fontWeight: "bold", color: "#555" }}>
                {verified && pleated ? "تم التأكيد والطي" : verified ? "تم التأكيد" : "تم الطي"}
              </span>
              ) : (
                  <IconButton
                      color="secondary"
                      onClick={() => {
                        const idToEdit = params.row.id ?? params.row._id;
                        setEditId(idToEdit);
                        setIsEditOpen(true);
                      }}
                  >
                    <EditIcon />
                  </IconButton>
              )}
            </>
        );
      },
    },
  ];

  return (
      <div className="pen-container">
        <div className="pen-header">
          <h2>عقوبات الموظف</h2>
          <button className="add-pen" onClick={() => setIsAddOpen(true)}>
            إضافة عقوبة
          </button>
        </div>

        {error ? (
            <div style={{ textAlign: "center", color: "red", marginTop: 20 }}>
              فشل جلب البيانات، يرجى التحقق من الاتصال بالشبكة
            </div>
        ) : (
            <div style={{ height: 500, width: "100%" }}>
              <DataGrid
                  rows={rows}
                  columns={columns}
                  getRowId={(row) => row.id ?? row._id}
                  loading={loading}
                  page={page - 1}
                  pageSize={pageSize}
                  rowsPerPageOptions={[5, 10, 20]}
                  paginationMode="server"
                  rowCount={pagination.total || 0}
                  onPageChange={(newPage) => setPage(newPage + 1)}
                  onPageSizeChange={(newSize) => {
                    setPageSize(newSize);
                    setPage(1);
                  }}
                  sx={{
                    direction: "rtl",
                    fontFamily: "'Cairo', sans-serif",
                    "& .MuiDataGrid-cell": { textAlign: "right" },
                    "& .MuiDataGrid-columnHeaderTitle": { textAlign: "right", fontWeight: "bold" },
                    "& .MuiDataGrid-columnHeaders": { backgroundColor: "#f5f5f5" },
                    "& .MuiDataGrid-row": { minHeight: 40 },
                  }}
              />
            </div>
        )}


        {isDetailsOpen && selectedPenalty && (

                <PenaltyDetails
                    penId={selectedPenalty}
                    onClose={() => {
                      setIsDetailsOpen(false);
                      setSelectedPenalty(null);
                    }}
                />

        )}

        {isAddOpen && <AddPenalty empId={empId} onClose={() => setIsAddOpen(false)} />}

        {isEditOpen && (
            <EditPenalty penId={editId} empId={empId} onClose={() => setIsEditOpen(false)} />
        )}
      </div>
  );
};

export default EmpPenList;
