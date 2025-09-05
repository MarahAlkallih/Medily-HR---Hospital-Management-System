// PenaltyDetails.jsx
import "./PenDetails.css";
import { useSelector, useDispatch } from "react-redux";
import { fetchPenById, resetStatus } from "../../../features/penalties/PenaltiesSlice";
import { useEffect } from "react";
import { FileText, User, DollarSign, Calendar, CheckCircle } from "lucide-react";
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import GppBadIcon from '@mui/icons-material/GppBad';
import {formatDateTime} from "../../../components/utils/logsUtils.js";
import { useNavigate,useParams } from "react-router-dom";
import { getErrorMessage } from "../../../components/utils/errorMessage.js";
const PenaltyDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id, penId } = useParams(); 
  const { penalty, loading, error } = useSelector((s) => s.penalties);

  useEffect(() => {
    if (id && penId) {
      dispatch(fetchPenById(Number(penId)));
      dispatch(resetStatus());
    }
  }, [dispatch, id, penId]);

  if (loading) return <p className="penalty-details-pen-loading">جاري التحميل...</p>;
  if (!penalty) return <p className="penalty-details-pen-error">لا يوجد بيانات لعرضها</p>;
  if(error) return <p className="penalty-details-pen-error">{getErrorMessage(error) || "خطأ أثناء التحميل "}</p>
  const details = [
    { label: "العنوان", value: penalty.title, icon: <FileText size={28} /> },
    { label: "الوصف", value: penalty.description, icon: <FileText size={28} /> },
    { label: "الموظف", value: penalty.employee?.full_name, icon: <User size={28} /> },
    { label: "القيمة", value: penalty.value, icon: <DollarSign size={28} /> },
    { label: "عدد الأشهر", value: penalty.months, icon: <Calendar size={28} /> },
    { label: "حالة الدفع", value: penalty.pay_status, icon: <CheckCircle size={28} /> },
    { label: "حالة التأكيد", value: penalty.verified ? "تم التأكيد" : "غير مؤكد", icon: <VerifiedUserIcon size={28} /> },
    { label: "حالة الطي", value: penalty.pleated ? "تم الطي" : "غير مطوي", icon: <GppBadIcon size={28} /> },
    { label: "تاريخ الترحيل", value: formatDateTime(penalty.pleated_date), icon: <Calendar size={28} /> },
    { label: "تاريخ التدقيق", value: formatDateTime(penalty.verified_date), icon: <Calendar size={28} /> },
    { label: "تاريخ الإضافة", value: formatDateTime(penalty.add_date), icon: <Calendar size={28} /> },
    { label: "بداية الشهر", value: formatDateTime(penalty.start_month), icon: <Calendar size={28} /> },
  ];

  return (
    <div className="penalty-details-container">
      <h2 className="penalty-details-title">تفاصيل العقوبة</h2>
      <div className="penalty-details-pen-grid">
        {details.map((item, idx) => (
          <div key={idx} className="penalty-details-pen-item">
            <div className="penalty-details-pen-icon">{item.icon}</div>
            <div className="penalty-details-pen-label">{item.label}</div>
            <div className="penalty-details-pen-value">{item.value || "غير محدد"}</div>
          </div>
        ))}
      </div>
      <button className="penalty-details-btn-back" onClick={() => navigate(-1)}>رجوع</button>
    </div>
  );
};

export default PenaltyDetails;
