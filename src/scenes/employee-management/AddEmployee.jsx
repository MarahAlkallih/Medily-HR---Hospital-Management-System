import React, { useState, useEffect } from "react";
import InputField from "../../components/FormField/InputField";
import SelectorField from "../../components/FormField/SelectField.jsx";
import { getClasses } from '../../features/classes/ClassSlice.js';
import { getJobs } from "../../features/job title/jobTitlesSlice.js";
import { getAQ } from "../../features/academic qualifications/aqSlice.js";
import { addEmp, resetSuccess } from "../../features/employees/EmpSlice.js";
import { useDispatch, useSelector } from "react-redux";
import useToast from "../../components/hooks/useToast.jsx";
import "./Employee.css";
import {getErrorMessage} from "../../components/utils/errorMessage.js";

const initialFormState = {
    first_name: "",
    last_name: "",
    participation_date: "",
    birth_date: "",
    phone_number: "",
    address: "",
    initial_gross_salary: "",
    national_number: "",
    birthplace: "",
    gender: "",
    nationality: "",
    family_situation: "",
    contract_type: "",
    class_id: null,
    job_title_id: null,
    ce_id: null,
    sp_id: null,
    subs_id: null
};

const formGroups = [
    {
        id: 'personal',
        title: 'المعلومات الشخصية',
        fields: ['first_name', 'last_name',  'national_number', 'gender', 'nationality'],
        required: true
    },
    {
        id: 'additional',
        title: 'معلومات إضافية',
        fields: ['birthplace', 'birth_date', 'address', 'family_situation', 'phone_number'],
        required: true
    },
    {
        id: 'employment',
        title: 'المعلومات الوظيفية',
        fields: ['job_title_id', 'participation_date', 'contract_type', 'initial_gross_salary'],
        required: true
    },
    {
        id: 'qualifications',
        title: 'المؤهلات والتصنيف',
        fields: ['class_id'],
        required: true
    },
    {
        id: 'qualifications_no_req',
        title: 'المؤهلات الأكاديمية',
        fields: ['ce_id', 'sp_id', 'subs_id'],
        required: false
    }
];

const AddEmployee = () => {
    const dispatch = useDispatch();
    const { classes } = useSelector(state => state.classes);
    const { jobTitles } = useSelector(state => state.jobTitles);
    const { aq } = useSelector(state => state.qualifications);
    const { loading, error, success } = useSelector(state => state.employees);
    const { notifyInfo, notifySuccess, notifyError } = useToast();

    const [formEmp, setFormEmp] = useState(initialFormState);
    const [formErrors, setFormErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [currentGroup, setCurrentGroup] = useState(0);

    const numberFields = [
        "class_id", "job_title_id", "ce_id", "sp_id", "subs_id",
        "initial_gross_salary"
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormEmp(prev => ({
            ...prev,
            [name]: numberFields.includes(name)
                ? value === "" ? "" : Number(value)
                : value
        }));

        if (formErrors[name]) {
            setFormErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const validateCurrentGroup = () => {
        const errors = {};
        const currentGroupFields = formGroups[currentGroup].fields;
        const requiredFields = formGroups[currentGroup].required ? currentGroupFields : [];

        requiredFields.forEach(field => {
            if (!formEmp[field]) {
                errors[field] = "هذا الحقل مطلوب";
            }
        });

        if (currentGroupFields.includes('phone_number') && formEmp.phone_number && !/^\d{10}$/.test(formEmp.phone_number)) {
            errors.phone_number = "يجب أن يتكون رقم الهاتف من 10 أرقام";
        }

        if (currentGroupFields.includes('national_number') && formEmp.national_number && !/^\d{9,15}$/.test(formEmp.national_number)) {
            errors.national_number = "يجب أن يتكون الرقم الوطني من 9-15 رقم";
        }

        if (currentGroupFields.includes('initial_gross_salary') && formEmp.initial_gross_salary && formEmp.initial_gross_salary <= 0) {
            errors.initial_gross_salary = "يجب أن يكون الراتب أكبر من الصفر";
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleNextGroup = () => {
        if (validateCurrentGroup()) {
            setCurrentGroup(prev => Math.min(prev + 1, formGroups.length - 1));
        } else {
            notifyInfo("الرجاء إكمال جميع الحقول المطلوبة بشكل صحيح");
        }
    };

    const handlePrevGroup = () => {
        setCurrentGroup(prev => Math.max(prev - 1, 0));
    };

    const handleSubmit = async () => {
        if (validateCurrentGroup()) {
            setIsSubmitting(true);
            try {
                await dispatch(addEmp(formEmp));
            } catch (err) {
                notifyError(getErrorMessage(err));
                setIsSubmitting(false);
            }
        } else {
            notifyInfo("الرجاء إكمال جميع الحقول المطلوبة بشكل صحيح");
        }
    };

    useEffect(() => {
        dispatch(getClasses());
        dispatch(getJobs());
        dispatch(getAQ());
        dispatch(resetSuccess());
    }, [dispatch]);

    useEffect(() => {
        if (success) {
            notifySuccess("تم إضافة الموظف بنجاح!");
            setFormEmp(initialFormState);
            setIsSubmitting(false);
            setCurrentGroup(0);
            dispatch(resetSuccess());
        }

        if (error) {
            notifyError(error || "حدث خطأ أثناء الإضافة");
            dispatch(resetSuccess());
            setIsSubmitting(false);
        }
    }, [success, error, notifySuccess, notifyError, dispatch]);


    const classOptions = classes?.map(c => ({ label: c.name, value: c.id })) || [];
    const jobsOptions = jobTitles?.map(j => ({ label: j.name, value: j.id })) || [];

    const certificates = aq?.filter(item => item.type === "certificate") || [];
    const specializations = aq?.filter(item => item.type === "specialization") || [];
    const subspecialties = aq?.filter(item => item.type === "subspecialty") || [];

    const certificateOptions = certificates.map(c => ({ label: c.name, value: c.id }));
    const specializationOptions = specializations.map(s => ({ label: s.name, value: s.id }));
    const subspecialtyOptions = subspecialties.map(s => ({ label: s.name, value: s.id }));

    const genderOptions = [
        { label: "ذكر", value: "male" },
        { label: "أنثى", value: "female" }
    ];

    const familySituationOptions = [
        { label: "عازب", value: "single" },
        { label: "متزوج", value: "married" }
    ];

    const contractTypeOptions = [
        { label: "دائم", value: "permanent" },
        { label: "مؤقت", value: "temporary" },
        { label: "جزئي", value: "part_time" }
    ];

    const nationalityOptions = [
        { label: "سوري", value: "syrian" },
        { label: "سوري فلسطيني", value: "syrian_palestinian" }
    ];

    const getFieldComponent = (name) => {
        const value = formEmp[name];
        const error = formErrors[name];
        const required = formGroups[currentGroup].fields.includes(name) && formGroups[currentGroup].required;

        const commonProps = {
            name,
            value,
            onChange: handleChange,
            error,
            required
        };

        switch(name) {
            case 'gender':
                return <SelectorField label="الجنس" options={genderOptions} {...commonProps} />;

            case 'nationality':
                return <SelectorField label="الجنسية" options={nationalityOptions} {...commonProps} />;

            case 'family_situation':
                return <SelectorField label="الوضع العائلي" options={familySituationOptions} {...commonProps} />;

            case 'contract_type':
                return <SelectorField label="نوع العقد" options={contractTypeOptions} {...commonProps} />;

            case 'job_title_id':
                return <SelectorField label="المسمى الوظيفي" options={jobsOptions} {...commonProps} />;

            case 'class_id':
                return <SelectorField label="التصنيف" options={classOptions} {...commonProps} />;

            case 'ce_id':
                return <SelectorField label="الشهادة الأكاديمية" options={certificateOptions} {...commonProps} />;

            case 'sp_id':
                return <SelectorField label="التخصص" options={specializationOptions} {...commonProps} />;

            case 'subs_id':
                return <SelectorField label="التخصص الفرعي" options={subspecialtyOptions} {...commonProps} />;

            case 'birth_date':
            case 'participation_date':
                return <InputField
                    label={name === 'birth_date' ? "تاريخ الولادة" : "تاريخ التعيين"}
                    type="date"
                    {...commonProps}
                />;

            case 'initial_gross_salary':
                return <InputField
                    label="الراتب الأساسي"
                    type="number"
                    min="0"
                    {...commonProps}
                />;

            case 'phone_number':
                return <InputField
                    label="رقم الهاتف"
                    type="tel"
                    placeholder="مثال: 09663322830"
                    {...commonProps}
                />;

            case 'national_number':
                return <InputField
                    label="الرقم الوطني"
                    type="text"
                    placeholder="أدخل 9-15 رقم"
                    {...commonProps}
                />;

            default:
                const labels = {
                    first_name: "الاسم الأول",
                    last_name: "الاسم الأخير",
                    birthplace: "مكان الولادة",
                    address: "الإقامة"
                };

                return <InputField label={labels[name] || name} type="text" {...commonProps} />;
        }
    };

    return (
        <div className="add-emp-container">
            <div className="add-emp-form">
                <div className="form-header">
                    <h2>إضافة موظف جديد</h2>
                    <p>املأ جميع الحقول المطلوبة لإضافة موظف جديد إلى النظام</p>
                </div>

                <div className="sticky-progress">
                    <div className="progress-bar">
                        {formGroups.map((group, index) => (
                            <div
                                key={group.id}
                                className={`progress-step ${index <= currentGroup ? 'active' : ''}`}
                                onClick={() => index < currentGroup && setCurrentGroup(index)}
                            >
                                <div className="step-number">{index + 1}</div>
                                <div className="step-title">{group.title}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="form-group active">
                    <h3 className="group-title">{formGroups[currentGroup].title}</h3>

                    <div className="fields-grid">
                        {formGroups[currentGroup].fields.map(field => (
                            <div key={field} className="form-field">
                                {getFieldComponent(field)}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="form-actions">
                    {currentGroup > 0 && (
                        <button
                            className="nav-button prev-button"
                            onClick={handlePrevGroup}
                            disabled={loading || isSubmitting}
                        >
                            السابق
                        </button>
                    )}

                    {currentGroup < formGroups.length - 1 ? (
                        <button
                            className="nav-button next-button"
                            onClick={handleNextGroup}
                            disabled={loading || isSubmitting}
                        >
                            التالي
                        </button>
                    ) : (
                        <button
                            className="submit-button"
                            onClick={handleSubmit}
                            disabled={loading || isSubmitting}
                        >
                            {loading || isSubmitting ? (
                                <>
                                    <span className="spinner"></span>
                                    جاري الإضافة...
                                </>
                            ) : (
                                "إضافة الموظف"
                            )}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AddEmployee;