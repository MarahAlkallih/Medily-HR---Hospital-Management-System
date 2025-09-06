// PenaltyDetails.jsx
import "./PenDetails.css";
import { useSelector, useDispatch } from "react-redux";
import { fetchPenById, resetStatus } from "../../../features/penalties/PenaltiesSlice";
import { useEffect } from "react";
import { FileText, User, DollarSign, Calendar, CheckCircle } from "lucide-react";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import GppBadIcon from "@mui/icons-material/GppBad";
import { formatDateTime } from "../../../components/utils/logsUtils.js";

const PenaltyDetails = ({ penId, onClose }) => {
  const dispatch = useDispatch();
  const { penalty, loading, error } = useSelector((s) => s.penalties);

  useEffect(() => {
    if (penId) {
      dispatch(fetchPenById(Number(penId)));
      dispatch(resetStatus());
    }
  }, [dispatch, penId]);

  return (
      <div className="pen-modal-overlay">
        <div className="pen-modal">

          {loading && <p className="penalty-details-pen-loading">جاري التحميل...</p>}


          {!loading && error && (
              <p className="penalty-details-pen-error">خطأ أثناء التحميل</p>
          )}


          {!loading && !error && !penalty && (
              <p className="penalty-details-pen-error">لا يوجد بيانات</p>
          )}


          {!loading && !error && penalty && (
              <>
                <h2 className="penalty-details-title">تفاصيل العقوبة</h2>
                <div className="penalty-details-grid">
                  {[
                    { label: "العنوان", value: penalty.title, icon: <FileText size={20} /> },
                    { label: "الوصف", value: penalty.description, icon: <FileText size={20} /> },
                    { label: "الموظف", value: penalty.employee?.full_name, icon: <User size={20} /> },
                    { label: "القيمة", value: penalty.value, icon: <DollarSign size={20} /> },
                    { label: "عدد الأشهر", value: penalty.months, icon: <Calendar size={20} /> },
                    { label: "حالة الدفع", value: penalty.pay_status, icon: <CheckCircle size={20} /> },
                    { label: "التأكيد", value: penalty.verified ? "تم التأكيد" : "غير مؤكد", icon: <VerifiedUserIcon fontSize="small" /> },
                    { label: "الطي", value: penalty.pleated ? "تم الطي" : "غير مطوي", icon: <GppBadIcon fontSize="small" /> },
                    { label: "تاريخ الترحيل", value: formatDateTime(penalty.pleated_date), icon: <Calendar size={20} /> },
                    { label: "تاريخ التدقيق", value: formatDateTime(penalty.verified_date), icon: <Calendar size={20} /> },
                    { label: "تاريخ الإضافة", value: formatDateTime(penalty.add_date), icon: <Calendar size={20} /> },
                    { label: "بداية الشهر", value: formatDateTime(penalty.start_month), icon: <Calendar size={20} /> },
                  ].map((item, idx) => (
                      <div key={idx} className="penalty-details-item">
                        <div className="penalty-details-icon">{item.icon}</div>
                        <div className="penalty-details-label">{item.label}</div>
                        <div className="penalty-details-value">{item.value || "غير محدد"}</div>
                      </div>
                  ))}
                </div>
              </>
          )}

          <button className="penalty-details-btn-close" onClick={onClose}>
            إغلاق
          </button>
        </div>
      </div>
  );
};

export default PenaltyDetails;
