import React, { useState, useEffect } from "react";
import InputField from "../../components/FormField/InputField";
import SelectorField from "../../components/FormField/SelectField.jsx";
import "./Employee.css";
import { getClasses } from '../../features/classes/ClassSlice.js';
import { useDispatch, useSelector } from "react-redux";
const AddEmployee = () => {
    const dispatch = useDispatch();
    const { classes, loading, error, success } = useSelector(state => state.classes);
    const [formEmp, setFormEmp] = useState({
        first_name: "",
        last_name: "",
        full_name: "",
        participation_date: "",
        birth_date: "",
        phone_number: "",
        address: "",
        initial_gross_salary: "",
        current_gross_salary: "",
        class_id: "",
        job_title_id: "",
        ce_id: "",
        sp_id: "",
        subs_id: "",
    });

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormEmp((prev) => ({
            ...prev,
            [name]: type === "number" && value !== "" ? Number(value) : value
        }));
    };


    useEffect(() => {
        dispatch(getClasses());


    }, [dispatch]);
    const classOptions = classes ? classes.map(c => c.name) : [];

    return (
        <div className="content">
            <div className="form-columns">
                <div className="first-colum">
                    <InputField label="الاسم الأول" name="first_name" type="text" value={formEmp.first_name} onChange={handleChange} />
                    <InputField label="اسم الأب" name="last_name" type="text" value={formEmp.full_name} onChange={handleChange} />
                    <InputField label="الاسم الأخير" name="full_name" type="text" value={formEmp.last_name} onChange={handleChange} />
                    <InputField label="الرقم الوطني" name="nationalNum" type="text" value={formEmp.nationalNum} onChange={handleChange} />
                    <SelectorField label="الجنس" name="gender" value={formEmp.gender} onChange={handleChange} options={["ذكر", "أنثى"]} />
                    <InputField label="الجنسية" name="nationality" type="text" value={formEmp.nationality} onChange={handleChange} />
                </div>

                <div className="second-colum">
                    <InputField label="مكان الولادة" name="birthDayPlace" type="text" value={formEmp.birthDayPlace} onChange={handleChange} />
                    <InputField label="تاريخ الولادة" name="birth_date" type="date" value={formEmp.birth_date} onChange={handleChange} />
                    <InputField label="الإقامة" name="address" type="text" value={formEmp.address} onChange={handleChange} />
                    <InputField label="الوضع العائلي" name="situation" type="text" value={formEmp.situation} onChange={handleChange} />
                    <InputField label="رقم الهاتف" name="phone_number" type="text" value={formEmp.phone_number} onChange={handleChange} />
                    <InputField label="الفرع" name="section" type="text" value={formEmp.section} onChange={handleChange} />
                </div>

                <div className="third-colum">
                    <SelectorField label="التصنيف" name="class_id" value={formEmp.class_id} onChange={handleChange} options={classOptions} />
                    <SelectorField label="الوضع الحالي" name="currentSituation" value={formEmp.currentSituation} onChange={handleChange} options={["قائم"]} />
                    <InputField label="المسمى الوظيفي" name="job" type="text" value={formEmp.job} onChange={handleChange} />
                    <InputField label="تاريخ التعيين" name="participation_date" type="date" value={formEmp.participation_date} onChange={handleChange} />
                    <InputField label="نوع العقد" name="contractType" type="text" value={formEmp.contractType} onChange={handleChange} />
                    <InputField label="الراتب الأساسي" name="initial_gross_salary" type="text" value={formEmp.initial_gross_salary} onChange={handleChange} />
                </div>
                <div className="fourth-column">
                    <InputField label="الراتب المقطوع" name="current_gross_salary" type="number" value={formEmp.current_gross_salary} onChange={handleChange} />


                </div>
            </div>

            <button className="submit-button">إضافة الموظف</button>
        </div>
    );
};

export default AddEmployee;
