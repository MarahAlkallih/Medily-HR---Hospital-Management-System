import "./PenDetails.css";
import { useSelector, useDispatch } from "react-redux";
import { fetchPenById, resetStatus } from "../../../features/penalties/PenaltiesSlice";
import { useEffect } from "react";
import { FileText, User, DollarSign, Calendar, CheckCircle } from "lucide-react";
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import GppBadIcon from '@mui/icons-material/GppBad';
const formatDate = (dateString) => {
  if (!dateString) return "غير محدد";
  return new Date(dateString).toLocaleDateString("ar-EG", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
};

const PenaltyDetails = ({ id }) => {
  const dispatch = useDispatch();
  const { penalty, loading } = useSelector((s) => s.penalties);

  useEffect(() => {
    if (id) {
      dispatch(fetchPenById(id));
      dispatch(resetStatus());
    }
  }, [dispatch, id]);

  if (loading) return <p>جاري التحميل...</p>;
  if (!penalty) return <p>لا يوجد بيانات لعرضها</p>;

const details = [
  { label: "العنوان", value: penalty.title, icon: <FileText size={28} /> },
  { label: "الوصف", value: penalty.description, icon: <FileText size={28} /> },
  { label: "الموظف", value: penalty.employee?.full_name, icon: <User size={28} /> },
  { label: "القيمة", value: penalty.value, icon: <DollarSign size={28} /> },
  { label: "عدد الأشهر", value: penalty.months, icon: <Calendar size={28} /> },
 { label: "حالة الدفع", value: penalty.pay_status, icon: <CheckCircle size={28} /> },
  { 
    label: "حالة التأكيد", 
    value: penalty.verified ? "تم التأكيد" : "غير مؤكد", 
    icon: <VerifiedUserIcon size={28} /> 
  },
  { 
    label: "حالة الطي", 
    value: penalty.pleated ? "تم الطي" : "غير مطوي", 
    icon: <GppBadIcon size={28} /> 
  },
  { label: "تاريخ الترحيل", value: formatDate(penalty.pleated_date), icon: <Calendar size={28} /> },
  { label: "تاريخ التدقيق", value: formatDate(penalty.verified_date), icon: <Calendar size={28} /> },
 
  { label: "تاريخ الإضافة", value: formatDate(penalty.add_date), icon: <Calendar size={28} /> },
  { label: "بداية الشهر", value: formatDate(penalty.start_month), icon: <Calendar size={28} /> },


];


  return (
    <div className="pen-details">
      <div className="pen-grid">
        {details.map((item, idx) => (
          <div key={idx} className="pen-item">
            <div className="pen-icon">{item.icon}</div>
            <div className="pen-label">{item.label}</div>
            <div className="pen-value">{item.value || "غير محدد"}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PenaltyDetails;
