import React, { useEffect, useMemo, useState } from "react";
import "./EmpPenalties.css";
import Addpen from "./AddPenModal";
import PenaltyDetails from "./DisplayPenDetails";
import { useParams } from "react-router-dom";
import { DataGrid } from "@mui/x-data-grid";
import { fetchEmpPen, resetStatus } from "../../../features/penalties/PenaltiesSlice";
import { useSelector, useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { IconButton } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditPenModal from "./EditPenModal";
const EmpPenList = () => {
  const { error, loading, penalties } = useSelector((s) => s.penalties);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPenalty, setSelectedPenalty] = useState(null); 
  const [isDetailsOpen, setIsDetailsOpen] = useState(false); 
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editPenalty, setEditPenalty] = useState(null);
  const dispatch = useDispatch();
  const empId = useParams();
  const numericEmpId = Number(String(empId.id).trim());

  useEffect(() => {
    dispatch(fetchEmpPen(numericEmpId));
      console.log(penalties);
  }, [dispatch, numericEmpId]);

  // useEffect(() => {
  //   if (error) {
  //     toast.error(error);
  //     dispatch(resetStatus());
  //   }
  // }, [error, dispatch]);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const d = new Date(dateString);
    return isNaN(d) ? "" : d.toLocaleDateString("ar-EG", { day: "2-digit", month: "2-digit", year: "numeric" });
  };

 const rows = useMemo(() => {
  const raw = Array.isArray(penalties)
    ? penalties
    : Array.isArray(penalties?.data)
    ? penalties.data
    : [];

  return raw.map((r) => ({
    ...r,
    add_date_display: formatDate(r.add_date),
    start_month_display: formatDate(r.start_month),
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
            setSelectedPenalty(params.row.id);
            setIsDetailsOpen(true);
          }}
        >
          <VisibilityIcon />
        </IconButton>

        {verified || pleated ? (
          <span style={{ margin: 8, fontWeight: "bold", color: "#555" }}>
            {verified && pleated
              ? "تم التأكيد والطي"
              : verified
              ? "تم التأكيد"
              : "تم الطي"}
          </span>
        ) : (
          <IconButton
            color="secondary"
            onClick={() => {
              setEditPenalty(params.row);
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
        <button className="add-pen" onClick={() => setIsModalOpen(true)}>
          إضافة عقوبة
        </button>
      </div>

      <div style={{ height: 400, width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          getRowId={(row) => row.penalty ? row.penalty.id : row.id}
          loading={loading}
          pageSize={10}
          rowsPerPageOptions={[10]}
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

   
      <Addpen onClose={() => setIsModalOpen(false)} isOpen={isModalOpen} empId={empId} />

      {isDetailsOpen && (
        <div className="pen-modal-overlay">
          <div className="card-container">
            <PenaltyDetails id={selectedPenalty} />
            <button className="btnmod" onClick={() => setIsDetailsOpen(false)}>
              إغلاق
            </button>
          </div>
        </div>
      )}
      <EditPenModal
  isOpen={isEditOpen}
  onClose={() => setIsEditOpen(false)}
  penalty={editPenalty}
/>
    </div>
  );
};

export default EmpPenList;
