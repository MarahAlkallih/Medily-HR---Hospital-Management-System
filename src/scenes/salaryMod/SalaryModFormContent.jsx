// SalaryModFormContent.jsx
import React from 'react';
import './add-salary-mod/SalaryModForm.css';

export default function SalaryModFormContent({
                                                 isEdit,
                                                 form,
                                                 setForm,
                                                 errors,
                                                 submitError,
                                                 handleSubmit,
                                                 modType,
                                                 classes,
                                                 jobTitles,
                                                 aq,
                                                 selectedClasses,
                                                 setSelectedClasses,
                                                 selectedJobs,
                                                 setSelectedJobs,
                                                 selectedAcademics,
                                                 setSelectedAcademics,
                                                 loading
                                             }) {

    const toggleSelect = (id, setter) => {
        setter(prev => prev.includes(id)
            ? prev.filter(x => x !== id)
            : [...prev, id]);
    };

    const toggleSelectAll = (allItems, selectedItems, setSelected) => {
        if (selectedItems.length === allItems.length) {
            setSelected([]);
        } else {
            const allIds = allItems.map(item => item.id);
            setSelected(allIds);
        }
    };

    const getModTypeName = () => modType === 'allowance' ? 'مستحق' : 'خصم';

    return (
        <div className="salary-mod-form-container">
            <h2 className={`salary-mod-form-header ${modType === 'allowance' ? 'allowance-title' : 'deduction-title'}`}>
                {isEdit ? 'تعديل' : 'إضافة'} {getModTypeName()}
            </h2>

            <div className="form-container">
                <h3 className="section-title-form">المعلومات الأساسية</h3>
                <div className="form-grid">
                    <div className="form-field">
                        <label>الاسم</label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                            className={errors.name ? 'input-error' : ''}
                        />
                        {errors.name && <p className="form-error">هذا الحقل مطلوب</p>}
                    </div>

                    <div className="form-select-field">
                        <label>نوع الحساب</label>
                        <div className={`select-wrapper ${errors.cal_type ? 'error' : ''}`}>
                            <select
                                value={form.cal_type}
                                onChange={e => setForm(f => ({ ...f, cal_type: e.target.value }))}
                            >
                                <option value="">_ اختر _</option>
                                <option value="fixed">قيمة ثابتة</option>
                                <option value="ratio">نسبة مئوية</option>
                            </select>
                        </div>
                        {errors.cal_type && <p className="form-error">الرجاء اختيار نوع الحساب</p>}
                    </div>

                    <div className="form-field">
                        <label>القيمة</label>
                        <input
                            type="number"
                            value={form.value}
                            onChange={e => setForm(f => ({ ...f, value: e.target.value }))}
                            className={errors.value ? 'input-error' : ''}
                        />
                        {errors.value && <p className="form-error">القيمة يجب أن تكون رقماً أكبر من الصفر</p>}
                    </div>
                </div>
            </div>

            <div className="form-container">
                <h3 className="section-title">
                    الفئات
                    <button
                        type="button"
                        className="select-all-button"
                        onClick={() => toggleSelectAll(classes, selectedClasses, setSelectedClasses)}
                    >
                        {selectedClasses.length === classes.length ? "إلغاء التحديد" : "تحديد الكل"}
                    </button>
                </h3>
                <div className="checkbox-section">
                    {classes.map(c => (
                        <label key={c.id} className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={selectedClasses.includes(c.id)}
                                onChange={() => toggleSelect(c.id, setSelectedClasses)}
                            />
                            {c.name}
                        </label>
                    ))}
                </div>
            </div>

            <div className="form-container">
                <h3 className="section-title">
                    المسميات الوظيفية
                    <button
                        type="button"
                        className="select-all-button"
                        onClick={() => toggleSelectAll(jobTitles, selectedJobs, setSelectedJobs)}
                    >
                        {selectedJobs.length === jobTitles.length ? "إلغاء التحديد" : "تحديد الكل"}
                    </button>
                </h3>
                <div className="checkbox-section">
                    {jobTitles.map(j => (
                        <label key={j.id} className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={selectedJobs.includes(j.id)}
                                onChange={() => toggleSelect(j.id, setSelectedJobs)}
                            />
                            {j.name}
                        </label>
                    ))}
                </div>
            </div>

            <div className="form-container">
                <h3 className="section-title">
                    المؤهلات الأكاديمية
                    <button
                        type="button"
                        className="select-all-button"
                        onClick={() => toggleSelectAll(aq, selectedAcademics, setSelectedAcademics)}
                    >
                        {selectedAcademics.length === aq.length ? "إلغاء التحديد" : "تحديد الكل"}
                    </button>
                </h3>
                <div className="checkbox-section">
                    {aq.map(a => (
                        <label key={a.id} className="checkbox-label">
                            <input
                                type="checkbox"
                                checked={selectedAcademics.includes(a.id)}
                                onChange={() => toggleSelect(a.id, setSelectedAcademics)}
                            />
                            {a.name}
                        </label>
                    ))}
                </div>
            </div>

            <div className="salary-form-actions">
                <button className="cancel-form" onClick={() => window.history.back()}>إلغاء</button>
                <button className="submit-button" onClick={handleSubmit} disabled={loading}>
                    {isEdit ? 'حفظ التعديلات' : 'إنشاء'}
                </button>
            </div>

            {submitError && <div className="error-alert">{submitError}</div>}
        </div>
    );
}
