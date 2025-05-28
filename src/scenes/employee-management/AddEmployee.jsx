import React, { useState } from "react";
import InputField from "../../components/FormField/InputField";
import "./Employee.css"
import SelectorField from "../../components/FormField/SelectField.jsx";
const AddEmployee = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [fatherName, setFatherName] = useState("");
    const [nationalNum, setnationalNum] = useState("");
    const [gender, setGender] = useState("");
    const [nationality, setnationality] = useState("");
    const [birthDayPlace, setBirthdayPlace] = useState("");
    const [birthDay, setBirthday] = useState("");
    const [stay, setStay] = useState("");
    const [situation, setSituation] = useState("");
    const [phoneNum, setphoneNum] = useState("");
    const [section, setSection] = useState("");
    const [type, setType] = useState("");
    const [currentSituation, setCurrentSituation] = useState("");
    const [job, setJob] = useState("");
    const [date,setDate]=useState("");
    const [contractType,setcontractType]=useState("");
    const [mainSalary,setMainSalary]=useState("");
    return <div className="content">
        <div className="form-columns">

       
        <div className="first-colum">
            <InputField label="الاسم الأول"
                value={firstName}
                type="text"
                onChange={(e) => setFirstName(e.target.value)} />
            <InputField label="اسم الأب"
                value={fatherName}
                type="text"
                onChange={(e) => setFatherName(e.target.value)} />
            <InputField label="الاسم الأخير"
                value={lastName}
                type="text"
                onChange={(e) => setLastName(e.target.value)} />
            <InputField label="الرقم الوطني"
                value={nationalNum}
                type="text"
                onChange={(e) => setnationalNum(e.target.value)} />
            <SelectorField
                label="الجنس"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                options={["ذكر", "أنثى"]}
            />
            <InputField label="الجنسية"
                value={nationality}
                type="text"
                onChange={(e) => setnationality(e.target.value)} />
        </div>
        
        <div className="second-colum">
            <InputField label="مكان الولادة"
                value={birthDayPlace}
                type="text"
                onChange={(e) => setBirthdayPlace(e.target.value)} />
            <InputField label="تاريخ الولادة"
                value={birthDay}
                type="date"
                onChange={(e) => setBirthday(e.target.value)} />
            <InputField label="الاقامة"
                value={stay}
                type="text"
                onChange={(e) => setStay(e.target.value)} />
            <InputField label="الوضع العائلي"
                value={situation}
                type="text"
                onChange={(e) => setSituation(e.target.value)} />
             <InputField label="رقم الهاتف"
                value={phoneNum}
                type="text"
                onChange={(e) => setphoneNum(e.target.value)} />
            <InputField label="الفرع"
                value={section}
                type="text"
                onChange={(e) => setSection(e.target.value)} />
        </div>
        <div className="third-colum">
              <SelectorField
                label="التصنيف"
                value={type}
                onChange={(e) => setType(e.target.value)}
                options={["فئة أولى", "فئة ثانية","فئة ثالثة", "فئة رابعة", "فئة خامسة"]}
            />
              <SelectorField
                label="التصنيف"
                value={currentSituation}
                onChange={(e) => setCurrentSituation(e.target.value)}
                options={[" قائم"]}
            />
                <InputField label="المسمى الوظيفي"
                value={job}
                type="text"
                onChange={(e) => setJob(e.target.value)} />
                <InputField label="تاريخ التعيين"
                value={date}
                type="date"
                onChange={(e) => setDate(e.target.value)} />
                 <InputField label="نوع العقد"
                value={contractType}
                type="text"
                onChange={(e) => setcontractType(e.target.value)} />
                <InputField label="الراتب الأساسي"
                value={mainSalary}
                type="text"
                onChange={(e) => setMainSalary(e.target.value)} />


        </div>
         </div>
    
        <button className="submit-button">اضافة الموظف</button>
    </div>

}
export default AddEmployee;