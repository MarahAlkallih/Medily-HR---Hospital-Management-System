import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import './SalaryModForm.css';
import { addSalaryMod, resetStatus } from '../../../features/salary-modifications/CRUD/SalaryModSlice.js';
import { getClasses } from '../../../features/classes/ClassSlice.js';
import { getJobs } from '../../../features/job title/jobTitlesSlice.js';
import { getAQ } from '../../../features/academic qualifications/aqSlice.js';
import {
    resetSalaryModRelationStatus,
    saveClassesForMod,
    saveJobTitlesForMod,
    saveAcademicModsForMod
} from '../../../features/salary-modifications/relation/SalaryModRelationSlice.js';
import useToast from '../../../components/hooks/useToast.jsx';
import { Container, Row, Col, Form, Button, Card, Spinner, Badge } from 'react-bootstrap';
import { FaPlus, FaTimes, FaForward, FaLink, FaLayerGroup, FaBriefcase, FaGraduationCap } from 'react-icons/fa';
// import 'bootstrap/dist/css/bootstrap.min.css';


export default function AddSalaryMod({ modType }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { notifySuccess, notifyError } = useToast();

    const { loading, error } = useSelector(state => state.salaryMod);
    const {
        classes,
        jobTitles,
        aq,
        savingClasses,
        savingJobs,
        savingAcademics,
        errors
    } = useSelector(state => state.salaryModRelations);

    const [form, setForm] = useState({ name: '', cal_type: '', value: '' });
    const [submitError, setSubmitError] = useState('');
    const [createdId, setCreatedId] = useState(null);
    const [formErrors, setFormErrors] = useState({});
    const [selectedClasses, setSelectedClasses] = useState([]);
    const [selectedJobs, setSelectedJobs] = useState([]);
    const [selectedAcademics, setSelectedAcademics] = useState([]);

    useEffect(() => {
        dispatch(getClasses());
        dispatch(getJobs());
        dispatch(getAQ());

        return () => {
            dispatch(resetStatus());
            dispatch(resetSalaryModRelationStatus());
        };
    }, [dispatch]);

    const validateForm = () => {
        const newErrors = {
            name: !form.name.trim(),
            cal_type: !form.cal_type,
            value: isNaN(form.value) || form.value === '' || Number(form.value) <= 0
        };
        setFormErrors(newErrors);
        return !Object.values(newErrors).some(Boolean);
    };

    const handleCreate = async () => {
        setSubmitError('');
        if (!validateForm()) {
            notifyError('الرجاء تعبئة الحقول المطلوبة بشكل صحيح');
            return;
        }

        try {
            const data = { ...form, value: Number(form.value), mod_type: modType };
            const payload = await dispatch(addSalaryMod(data)).unwrap();
            setCreatedId(payload.id);
            notifySuccess('تم الإنشاء بنجاح');
        } catch (err) {
            notifyError('حدث خطأ أثناء الإنشاء. الرجاء المحاولة مرة أخرى');
        }
    };

    const handleSaveRelations = async () => {
        setSubmitError('');
        let hasError = false;

        try {
            if (selectedClasses.length > 0) {
                await dispatch(saveClassesForMod({
                    salaryModId: createdId,
                    ids: selectedClasses
                })).unwrap();
            }
        } catch (err) {
            hasError = true;
        }

        try {
            if (selectedJobs.length > 0) {
                await dispatch(saveJobTitlesForMod({
                    salaryModId: createdId,
                    ids: selectedJobs
                })).unwrap();
            }
        } catch (err) {
            hasError = true;
        }

        try {
            if (selectedAcademics.length > 0) {
                await dispatch(saveAcademicModsForMod({
                    salaryModId: createdId,
                    ids: selectedAcademics
                })).unwrap();
            }
        } catch (err) {
            hasError = true;
        }

        if (!hasError) {
            notifySuccess('تم حفظ العلاقات بنجاح');
            navigate(`/${modType}s`);
        } else {
            notifyError('حدث خطأ أثناء حفظ بعض العلاقات');
        }
    };

    const skipRelations = () => navigate(`/${modType}s`);

    const getModTypeName = () => modType === 'allowance' ? 'مستحق' : 'خصم';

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

    const isSavingRelations = savingClasses || savingJobs || savingAcademics;
    const hasRelationErrors = errors.classes || errors.jobs || errors.academics;

    return (
        <Container className="salary-mod-container py-4">
            <Card className={`salary-mod-header mb-4 ${modType === 'allowance' ? 'allowance-header' : 'deduction-header'}`}>
                <Card.Body className="py-4">
                    <h1 className="text-center mb-0">
                        <i className="fas fa-file-invoice-dollar me-2"></i>
                        إضافة {getModTypeName()} جديد
                    </h1>
                </Card.Body>
            </Card>

            {!createdId ? (
                <Card className="salary-mod-card mb-4">
                    <Card.Header className="salary-mod-card-header">
                        <FaLink className="me-2" /> المعلومات الأساسية
                    </Card.Header>
                    <Card.Body>
                        <h3 className="form-section-title">تفاصيل {getModTypeName()}</h3>

                        <Row className="g-3 mb-4">
                            <Col md={6}>
                                <Form.Group controlId="formName">
                                    <Form.Label className="fw-bold">اسم {getModTypeName()}</Form.Label>
                                    <Form.Control
                                        type="text"
                                        size="lg"
                                        value={form.name}
                                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                        isInvalid={formErrors.name}
                                        placeholder={`أدخل اسم ${getModTypeName()}`}
                                    />
                                    {formErrors.name && (
                                        <Form.Control.Feedback type="invalid">
                                            هذا الحقل مطلوب
                                        </Form.Control.Feedback>
                                    )}
                                </Form.Group>
                            </Col>

                            <Col md={3}>
                                <Form.Group controlId="formType">
                                    <Form.Label className="fw-bold">نوع الحساب</Form.Label>
                                    <Form.Select
                                        size="lg"
                                        value={form.cal_type}
                                        onChange={e => setForm(f => ({ ...f, cal_type: e.target.value }))}
                                        isInvalid={formErrors.cal_type}
                                    >
                                        <option value="">اختر النوع</option>
                                        <option value="fixed">قيمة ثابتة</option>
                                        <option value="ratio">نسبة مئوية</option>
                                    </Form.Select>
                                    {formErrors.cal_type && (
                                        <Form.Control.Feedback type="invalid">
                                            هذا الحقل مطلوب
                                        </Form.Control.Feedback>
                                    )}
                                </Form.Group>
                            </Col>

                            <Col md={3}>
                                <Form.Group controlId="formValue">
                                    <Form.Label className="fw-bold">القيمة</Form.Label>
                                    <Form.Control
                                        type="number"
                                        size="lg"
                                        value={form.value}
                                        onChange={e => setForm(f => ({ ...f, value: e.target.value }))}
                                        isInvalid={formErrors.value}
                                        placeholder="أدخل القيمة"
                                    />
                                    {formErrors.value && (
                                        <Form.Control.Feedback type="invalid">
                                            القيمة يجب أن تكون أكبر من الصفر
                                        </Form.Control.Feedback>
                                    )}
                                </Form.Group>
                            </Col>
                        </Row>

                        <div className="d-flex justify-content-end gap-3">
                            <Button
                                variant="outline-primary"
                                className="salary-md-button salary-md-button-outline"
                                onClick={() => navigate(-1)}
                            >
                                <FaTimes className="me-1" /> إلغاء
                            </Button>

                            <Button
                                variant="primary"
                                className="salary-md-button salary-md-button-primary"
                                onClick={handleCreate}
                                disabled={loading}
                            >
                                {loading ? (
                                    <>
                                        <Spinner as="span" animation="border" size="sm" className="me-2" />
                                        جاري الإنشاء...
                                    </>
                                ) : (
                                    <>
                                        <FaPlus className="me-1" /> إنشاء
                                    </>
                                )}
                            </Button>
                        </div>
                    </Card.Body>
                </Card>
            ) : (
                <Card className="salary-mod-card">
                    <Card.Header className="salary-mod-card-header">
                        <FaLink className="me-2" /> تحديد العلاقات (اختياري)
                    </Card.Header>
                    <Card.Body>
                        <h3 className="form-section-title">العلاقات المرتبطة</h3>

                        {hasRelationErrors && (
                            <div className="alert alert-warning mb-4">
                                <i className="fas fa-exclamation-triangle me-2"></i>
                                {errors.classes && <div>خطأ في الفئات: {errors.classes}</div>}
                                {errors.jobs && <div>خطأ في المسميات: {errors.jobs}</div>}
                                {errors.academics && <div>خطأ في المؤهلات: {errors.academics}</div>}
                            </div>
                        )}

                        {/* Classes Section */}
                        <div className="relation-section mb-4 p-4 rounded">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h4 className="section-title mb-0">
                                    <FaLayerGroup className="me-2" />
                                    الفئات
                                </h4>
                                <Button
                                    variant="outline-primary"
                                    size="sm"
                                    onClick={() => toggleSelectAll(classes, selectedClasses, setSelectedClasses)}
                                    disabled={isSavingRelations}
                                >
                                    {selectedClasses.length === classes?.length ? "إلغاء التحديد" : "تحديد الكل"}
                                </Button>
                            </div>

                            <Row>
                                {classes?.map(c => (
                                    <Col key={c.id} xs={6} md={4} lg={3} className="mb-2">
                                        <Form.Check
                                            type="checkbox"
                                            id={`class-${c.id}`}
                                            label={c.name}
                                            checked={selectedClasses.includes(c.id)}
                                            onChange={() => toggleSelect(c.id, setSelectedClasses)}
                                            disabled={isSavingRelations}
                                            className="relation-checkbox"
                                        />
                                        {savingClasses && selectedClasses.includes(c.id) && (
                                            <Spinner animation="border" size="sm" className="ms-2" />
                                        )}
                                    </Col>
                                ))}
                            </Row>
                        </div>

                        {/* Job Titles Section */}
                        <div className="relation-section mb-4 p-4 rounded">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h4 className="section-title mb-0">
                                    <FaBriefcase className="me-2" />
                                    المسميات الوظيفية
                                </h4>
                                <Button
                                    variant="outline-primary"
                                    size="sm"
                                    onClick={() => toggleSelectAll(jobTitles, selectedJobs, setSelectedJobs)}
                                    disabled={isSavingRelations}
                                >
                                    {selectedJobs.length === jobTitles?.length ? "إلغاء التحديد" : "تحديد الكل"}
                                </Button>
                            </div>

                            <Row>
                                {jobTitles?.map(j => (
                                    <Col key={j.id} xs={6} md={4} lg={3} className="mb-2">
                                        <Form.Check
                                            type="checkbox"
                                            id={`job-${j.id}`}
                                            label={j.name}
                                            checked={selectedJobs.includes(j.id)}
                                            onChange={() => toggleSelect(j.id, setSelectedJobs)}
                                            disabled={isSavingRelations}
                                            className="relation-checkbox"
                                        />
                                        {savingJobs && selectedJobs.includes(j.id) && (
                                            <Spinner animation="border" size="sm" className="ms-2" />
                                        )}
                                    </Col>
                                ))}
                            </Row>
                        </div>

                        {/* Academic Qualifications Section */}
                        <div className="relation-section mb-4 p-4 rounded">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h4 className="section-title mb-0">
                                    <FaGraduationCap className="me-2" />
                                    المؤهلات الأكاديمية
                                </h4>
                                <Button
                                    variant="outline-primary"
                                    size="sm"
                                    onClick={() => toggleSelectAll(aq, selectedAcademics, setSelectedAcademics)}
                                    disabled={isSavingRelations}
                                >
                                    {selectedAcademics.length === aq?.length ? "إلغاء التحديد" : "تحديد الكل"}
                                </Button>
                            </div>

                            <Row>
                                {aq?.map(a => (
                                    <Col key={a.id} xs={6} md={4} lg={3} className="mb-2">
                                        <Form.Check
                                            type="checkbox"
                                            id={`aq-${a.id}`}
                                            label={a.name}
                                            checked={selectedAcademics.includes(a.id)}
                                            onChange={() => toggleSelect(a.id, setSelectedAcademics)}
                                            disabled={isSavingRelations}
                                            className="relation-checkbox"
                                        />
                                        {savingAcademics && selectedAcademics.includes(a.id) && (
                                            <Spinner animation="border" size="sm" className="ms-2" />
                                        )}
                                    </Col>
                                ))}
                            </Row>
                        </div>

                        <div className="d-flex justify-content-end gap-3">
                            <Button
                                variant="outline-primary"
                                className="salary-md-button salary-md-button-outline"
                                onClick={skipRelations}
                                disabled={isSavingRelations}
                            >
                                <FaForward className="me-1" /> تخطي
                            </Button>

                            <Button
                                variant="primary"
                                className="salary-md-button salary-md-button-primary border-0"
                                onClick={handleSaveRelations}
                                disabled={isSavingRelations}
                            >
                                {isSavingRelations ? (
                                    <>
                                        <Spinner as="span" animation="border" size="sm" className="me-2" />
                                        جاري الحفظ...
                                    </>
                                ) : (
                                    'حفظ العلاقات'
                                )}
                            </Button>
                        </div>
                    </Card.Body>
                </Card>
            )}
        </Container>
    );
}
