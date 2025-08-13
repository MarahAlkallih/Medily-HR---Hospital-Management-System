import "./AddPen.css";
import { useEffect, useState } from "react";
import {createPen,resetStatus} from "../../features/penalties/PenaltiesSlice"
import { useDispatch,useSelector } from "react-redux";
import { toast } from "react-toastify";
const AddPenalties = () => {
    const {success,error,loading}=useSelector(state=> state.penalties);
    const dispatch=useDispatch();
    const [penaltyForm, setPenaltyForm] = useState({
        type: "",
        value: null,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setPenaltyForm((prevForm) => ({
            ...prevForm,
            [name]: name === "value" ? Number(value) : value,
        }));
    };

const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(createPen(penaltyForm));
};

// useEffect(() => {
//     if (success) {
//         toast.success("تمت الإضافة بنجاح");
//         dispatch(resetStatus());
//         setPenaltyForm({
//             type:"",
//             value:null
//         })
//     }
//     if (error) {
//         toast.error(error);
//         dispatch(resetStatus());
//     }
// }, [success, error, dispatch]);


    return (
        <div className="container">
            <h2>إضافة عقوبة جديدة</h2>
            <form onSubmit={handleSubmit}>
                <label>نوع العقوبة</label>
                <input
                    type="text"
                    name="type"
                    value={penaltyForm.type}
                    onChange={handleChange}
                />

                <label>قيمة الغرامة</label>
                <input
                    type="number"
                    name="value"
                    value={penaltyForm.value || ""}
                    onChange={handleChange}
                />

                <button type="submit">إضافة العقوبة</button>
            </form>
        </div>
    );
};

export default AddPenalties;
