import React, { useState, useEffect } from "react";
import InputField from "../../components/FormField/InputField";
import SelectorField from "../../components/FormField/SelectField.jsx";
import "./Employee.css";
import { getClasses } from '../../features/classes/ClassSlice.js';
import { getJobs } from "../../features/job title/jobTitlesSlice.js";
import { getAQ } from "../../features/academic qualifications/aqSlice.js";
import { addEmp } from "../../features/employees/EmpSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const AddEmployee = () => {
    const dispatch = useDispatch();
    const { classes } = useSelector(state => state.classes);
    const { jobTitles } = useSelector((state) => state.jobTitles);
    const { aq, loading, error, success } = useSelector(state => state.qualifications);
    const { error: empError } = useSelector(state => state.employees);

    const [formEmp, setFormEmp] = useState({
        "first_name": "",
        "last_name": "",
        "full_name": "",
        "participation_date": "",
        "birth_date": "",
        "phone_number": "",
        "address": "",
        "initial_gross_salary": "",
        "ntional_number": "",
        "birthplace": "",
        "gender": "",
        "nationality": "",
        "family_situation": "",
        "current_situation": "",
        "branch": "",
        "contract_type": "",
        "class_id": "",
        "job_title_id": "",
        "ce_id": "",
        "sp_id": "",
        "subs_id": ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        const numberFields = ["class_id", "job_title_id", "ce_id", "sp_id", "subs_id", "initial_gross_salary", "current_gross_salary", "ntional_number"];

        setFormEmp((prev) => ({
            ...prev,
            [name]: numberFields.includes(name) ? Number(value) : value
        }));

    };



    const qualificationTypes = aq.map((item) => ({
        name: item.name,

    }))
    useEffect(() => {
         if (empError) {
        toast.error(empError);
    }
        dispatch(getClasses());
        dispatch(getJobs());
        dispatch(getAQ());


    }, [dispatch,empError]);
    const handleSubmit = () => {
        console.log(formEmp);
        dispatch(addEmp(formEmp));
    }
    const classOptions = classes ? classes.map(c => ({ label: c.name, value: c.id })) : [];
    const jobsOptions = jobTitles ? jobTitles.map(j => ({ label: j.name, value: j.id })) : [];
    const certificates = aq.filter(item => item.type === "certificate");
    const specializations = aq.filter(item => item.type === "specialization");
    const subspecialties = aq.filter(item => item.type === "subspecialty");

    const certificateOptions = certificates.map(c => ({ label: c.name, value: c.id }));
    const specializationOptions = specializations.map(s => ({ label: s.name, value: s.id }));
    const subspecialtyOptions = subspecialties.map(s => ({ label: s.name, value: s.id }));
    const genderOptions = [
  { label: "ذكر", value: "male" },
  { label: "أنثى", value: "female" }
];










    return (
        <div className="content">
            <div className="form-columns">
                <div className="first-colum">
                    <InputField label="الاسم الأول" name="first_name" type="text" value={formEmp.first_name} onChange={handleChange} />
                    <InputField label="الاسم الأخير" name="last_name" type="text" value={formEmp.last_name} onChange={handleChange} />
                    <InputField label="الاسم الكامل" name="full_name" type="text" value={formEmp.full_name} onChange={handleChange} />
                    <InputField label="الرقم الوطني" name="ntional_number" type="text" value={formEmp.ntional_number} onChange={handleChange} />
                    <SelectorField label="الجنس"name="gender" type="text" value={formEmp.gender}onChange={handleChange} options={genderOptions} />
                    <InputField label="الجنسية" name="nationality" type="text" value={formEmp.nationality} onChange={handleChange} />
                </div>

                <div className="second-colum">
                    <InputField label="مكان الولادة" name="birthplace" type="text" value={formEmp.birthplace} onChange={handleChange} />
                    <InputField label="تاريخ الولادة" name="birth_date" type="date" value={formEmp.birth_date} onChange={handleChange} />
                    <InputField label="الإقامة" name="address" type="text" value={formEmp.address} onChange={handleChange} />
                    <InputField label="الوضع العائلي" name="family_situation" type="text" value={formEmp.family_situation} onChange={handleChange} />
                    <InputField label="رقم الهاتف" name="phone_number" type="text" value={formEmp.phone_number} onChange={handleChange} />

                </div>

                <div className="third-colum">
              
                    <InputField label="الوضع الحالي" name="current_situation" type="text" value={formEmp.current_situation} onChange={handleChange} />
                    <SelectorField label="المسمى الوظيفي" name="job_title_id" value={formEmp.job_title_id} onChange={handleChange} options={jobsOptions} />
                    <InputField label="تاريخ التعيين" name="participation_date" type="date" value={formEmp.participation_date} onChange={handleChange} />
                    <InputField label="نوع العقد" name="contract_type" type="text" value={formEmp.contract_type} onChange={handleChange} />
                    <InputField label="الراتب الأساسي" name="initial_gross_salary" type="text" value={formEmp.initial_gross_salary} onChange={handleChange} />
                </div>
                <div className="fourth-column">
                           <SelectorField
                        label="التصنيف"
                        name="class_id"
                        value={formEmp.class_id}
                        onChange={handleChange}
                        options={classOptions}
                    />
                    <SelectorField label="الشهادة الأكاديمية" name="ce_id" value={formEmp.ce_id} onChange={handleChange} options={certificateOptions} />
                    <SelectorField label="التخصص" name="sp_id" value={formEmp.sp_id} onChange={handleChange} options={specializationOptions} />
                    <SelectorField label="التخصص الفرعي" name="subs_id" value={formEmp.subs_id} onChange={handleChange} options={subspecialtyOptions} />
                    <InputField label="الفرع" name="branch" type="text" value={formEmp.branch} onChange={handleChange} />



                </div>
            </div>

            <button className="submit-button" onClick={handleSubmit}>إضافة الموظف</button>

        </div>
    );
};

export default AddEmployee;
