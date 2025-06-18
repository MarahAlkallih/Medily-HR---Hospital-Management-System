import React, { useState } from "react";
import InputField from "../../components/FormField/InputField";
import SelectorField from "../../components/FormField/SelectField.jsx";
import "./Employee.css";

const AddEmployee = () => {
    const [formEmp, setFormEmp] = useState({
        "first_name": "",
        "last_name": "",
        "full_name": "",
        "participation_date": "",
        "birth_date": "",
        "phone_number": "",
        "address": "",
        "initial_gross_salary": 0,
        "current_gross_salary": 0,
        "class_id": 1,
        "job_title_id": 1,
        "ce_id": 2,
        "sp_id": 1,
        "subs_id": 3
    });

    const handleChange = (e) => {
        setFormEmp({ ...formEmp, [e.target.name]: e.target.value });
    };

    return (
        <div className="content">
            <div className="form-columns">
                <div className="first-colum">
                    <InputField label="الاسم الأول" name="firstName" type="text" value={formEmp.first_name} onChange={handleChange} />
                    <InputField label="اسم الأب" name="fatherName" type="text" value={formEmp.full_name} onChange={handleChange} />
                    <InputField label="الاسم الأخير" name="lastName" type="text" value={formEmp.last_name} onChange={handleChange} />
                    <InputField label="الرقم الوطني" name="nationalNum" type="text" value={formEmp.nationalNum} onChange={handleChange} />
                    <SelectorField label="الجنس" name="gender" value={formEmp.gender} onChange={handleChange} options={["ذكر", "أنثى"]} />
                    <InputField label="الجنسية" name="nationality" type="text" value={formEmp.nationality} onChange={handleChange} />
                </div>

                <div className="second-colum">
                    <InputField label="مكان الولادة" name="birthDayPlace" type="text" value={formEmp.birthDayPlace} onChange={handleChange} />
                    <InputField label="تاريخ الولادة" name="birthDay" type="date" value={formEmp.birth_date} onChange={handleChange} />
                    <InputField label="الإقامة" name="stay" type="text" value={formEmp.stay} onChange={handleChange} />
                    <InputField label="الوضع العائلي" name="situation" type="text" value={formEmp.situation} onChange={handleChange} />
                    <InputField label="رقم الهاتف" name="phoneNum" type="text" value={formEmp.phone_number} onChange={handleChange} />
                    <InputField label="الفرع" name="section" type="text" value={formEmp.section} onChange={handleChange} />
                </div>

                <div className="third-colum">
                    <SelectorField label="التصنيف" name="type" value={formEmp.type} onChange={handleChange} options={["فئة أولى", "فئة ثانية", "فئة ثالثة", "فئة رابعة", "فئة خامسة"]} />
                    <SelectorField label="الوضع الحالي" name="currentSituation" value={formEmp.currentSituation} onChange={handleChange} options={["قائم"]} />
                    <InputField label="المسمى الوظيفي" name="job" type="text" value={formEmp.job} onChange={handleChange} />
                    <InputField label="تاريخ التعيين" name="date" type="date" value={formEmp.participation_date} onChange={handleChange} />
                    <InputField label="نوع العقد" name="contractType" type="text" value={formEmp.contractType} onChange={handleChange} />
                    <InputField label="الراتب الأساسي" name="mainSalary" type="text" value={formEmp.initial_gross_salary} onChange={handleChange} />
                </div>
                  <div className="fourth-column">
                    <InputField label="الراتب المقطوع" name="mainSalary" type="number" value={formEmp.current_gross_salary} onChange={handleChange} />

        
                </div>
            </div>

            <button className="submit-button">إضافة الموظف</button>
        </div>
    );
};

export default AddEmployee;
