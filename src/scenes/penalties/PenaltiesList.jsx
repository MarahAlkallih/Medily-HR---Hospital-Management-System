// import "./PenaltiesList.css";
// import { fetchAllPen, resetStatus, updatePen, deletePen } from "../../features/penalties/PenaltiesSlice";
// import { useEffect, useState } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { toast } from "react-toastify";
// import DeleteIcon from '@mui/icons-material/Delete';
// import EditIcon from '@mui/icons-material/Edit';
// import ConfirmModal from "../../components/global/ConfirmModal";
// import EditPen from "../../components/Modal/EditPen";
// import './PenaltiesList.css'


const PenaltiesList = () => {
//     const dispatch = useDispatch();
//     const { penalties, loading, error, success } = useSelector(state => state.penalties);
//     const [filterText, setFilterText] = useState("");
//     const [filterValue, setFilterValue] = useState("");
//     const [modToDelete, setModToDelete] = useState(null);
//
//     const [isEditOpen, setIsEditOpen] = useState(false);
//     const [editType, setEditType] = useState("");
//     const [editValue, setEditValue] = useState("");
//     const [editId, setEditId] = useState(null);
//
//     const filteredPenalties = penalties.filter((pen) =>
//         pen.type.toLowerCase().includes(filterText.toLowerCase()) &&
//         (filterValue === "" || pen.value.toString().includes(filterValue))
//     );
//     useEffect(() => {
//         dispatch(fetchAllPen());
//     }, [dispatch]);
//
//     // useEffect(() => {
//     //     if (success) {
//     //         toast.success("تم التحميل بنجاح");
//     //         dispatch(resetStatus());
//     //     } else if (error) {
//     //         toast.error(error);
//     //         dispatch(resetStatus());
//     //     }
//     // }, [success, error, dispatch]);
//   const handleDelet = async ({ penaltyID }) => {
//     try {
//         const result = await dispatch(deletePen(penaltyID));
//         setModToDelete(null);
//         if (deletePen.fulfilled.match(result)) {
//             toast.success("تم الحذف بنجاح");
//             dispatch(fetchAllPen());
//         } else {
//             toast.error("فشل الحذف");
//         }
//     } catch (err) {
//         toast.error("حدث خطأ أثناء الحذف");
//     } finally {
//         dispatch(resetStatus());
//     }
// };
//
// const handleEditSubmit = async () => {
//     try {
//         const result = await dispatch(updatePen({
//             id: editId,
//             data: {
//                 type: editType,
//                 value: Number(editValue),
//             }
//         }));
//         if (updatePen.fulfilled.match(result)) {
//             toast.success("تم التعديل بنجاح");
//             dispatch(fetchAllPen());
//         } else {
//             toast.error("فشل التعديل");
//         }
//     } catch (err) {
//         toast.error("خطأ أثناء التعديل");
//     } finally {
//         setIsEditOpen(false);
//         dispatch(resetStatus());
//     }
// };

    return (
        <div className="penlties-list">
            <h2>العقوبات</h2>
            {/*{loading && <p>جاري التحميل...</p>}*/}

            {/*{!loading && (*/}
            {/*    <>*/}
            {/*        {penalties.length === 0 ? (*/}
            {/*            <h3>لا يوجد عقوبات لعرضها</h3>*/}
            {/*        ) : (*/}

            {/*            <div>*/}
            {/*                <div className="filtered">*/}
            {/*                    <input*/}
            {/*                        type="text"*/}
            {/*                        placeholder="ابحث حسب نوع العقوبة..."*/}
            {/*                        value={filterText}*/}
            {/*                        onChange={(e) => setFilterText(e.target.value)}*/}
            {/*                        className="filter-input"*/}
            {/*                    />*/}
            {/*                    <input*/}
            {/*                        type="number"*/}
            {/*                        placeholder="ابحث حسب الغرامة..."*/}
            {/*                        value={filterValue}*/}
            {/*                        onChange={(e) => setFilterValue(e.target.value)}*/}
            {/*                        className="filter-input"*/}
            {/*                    />*/}
            {/*                </div>*/}
            {/*                <table className="table">*/}
            {/*                    <thead>*/}
            {/*                        <tr>*/}
            {/*                            <th>نوع العقوبة</th>*/}
            {/*                            <th>الغرامة</th>*/}
            {/*                            <th>الإجراءات</th>*/}
            {/*                        </tr>*/}
            {/*                    </thead>*/}
            {/*                    <tbody>*/}
            {/*                        {filteredPenalties.map((penalty) => (*/}
            {/*                            <tr key={penalty.id}>*/}
            {/*                                <td>{penalty.type}</td>*/}
            {/*                                <td>{penalty.value}</td>*/}
            {/*                                <td>*/}
            {/*                                    <DeleteIcon*/}
            {/*                                        onClick={() => setModToDelete({ penaltyID: penalty.id, name: penalty.type })}*/}
            {/*                                        style={{*/}

            {/*                                            cursor: "pointer",*/}
            {/*                                            color: "red",*/}
            {/*                                            margin: "8px"*/}
            {/*                                        }} />*/}
            {/*                                    <EditIcon*/}
            {/*                                       onClick={() => {*/}
            {/*                                            setEditType(penalty.type);*/}
            {/*                                            setEditValue(penalty.value);*/}
            {/*                                            setEditId(penalty.id);*/}
            {/*                                            setIsEditOpen(true);*/}
            {/*                                        }}*/}
            {/*                                        style={{*/}
            {/*                                            cursor: "pointer",*/}
            {/*                                            color: "#E38EE9",*/}
            {/*                                            margin: "8px"*/}
            {/*                                        }} />*/}

            {/*                                </td>*/}
            {/*                            </tr>*/}
            {/*                        ))}*/}
            {/*                    </tbody>*/}
            {/*                </table>*/}
            {/*            </div>*/}
            {/*        )}*/}
            {/*    </>*/}
            {/*)}*/}
            {/*<ConfirmModal*/}
            {/*    isOpen={!!modToDelete}*/}
            {/*    title="تأكيد الحذف"*/}
            {/*    message={`هل تريد حذف ${modToDelete?.name}؟`}*/}
            {/*    onConfirm={() => handleDelet(modToDelete)}*/}
            {/*    onCancel={() => setModToDelete(null)}*/}
            {/*/>*/}
            {/*       <EditPen*/}
            {/*    open={isEditOpen}*/}
            {/*    onClose={() => setIsEditOpen(false)}*/}
            {/*    onSubmit={handleEditSubmit}*/}
            {/*    type={editType}*/}
            {/*    setType={setEditType}*/}
            {/*    value={editValue}*/}
            {/*    setValue={setEditValue}*/}
            {/*/>*/}
        </div>
    );
};

export default PenaltiesList;
