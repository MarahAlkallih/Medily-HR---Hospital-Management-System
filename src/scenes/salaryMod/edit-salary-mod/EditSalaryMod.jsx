import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import {
    Container, Row, Col, Form, Button, Card, Spinner, Alert, Badge
} from 'react-bootstrap';
import {
    FaSave, FaTimes, FaCheck, FaLayerGroup,
    FaBriefcase, FaGraduationCap, FaLink, FaEdit
} from 'react-icons/fa';
import './EditSalaryMod.css';
import {
    editSalaryMod,
    getOneSalaryMod,
    resetStatus
} from '../../../features/salary-modifications/CRUD/SalaryModSlice.js';
import { getClasses } from '../../../features/classes/ClassSlice.js';
import { getJobs } from '../../../features/job title/jobTitlesSlice.js';
import { getAQ } from '../../../features/academic qualifications/aqSlice.js';
import {
    getClassesByMod,
    getJobTitlesByMod,
    getAcademicModsByMod,
    resetSalaryModRelationStatus,
    saveClassesForMod,
    saveJobTitlesForMod,
    saveAcademicModsForMod
} from '../../../features/salary-modifications/relation/SalaryModRelationSlice.js';
import useToast from '../../../components/hooks/useToast.jsx';


export default function EditSalaryMod({ modType }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();
    const numericId = Number(id);
    const { notifySuccess, notifyError } = useToast();

    // Redux selectors
    const { oneSalaryMod, loading: infoLoading } = useSelector(state => state.salaryMod);
    const {
        RelationClasses,
        RelationJobTitles,
        RelationAcademicMods,
        savingClasses,
        savingJobs,
        savingAcademics,
        errors
    } = useSelector(state => state.salaryModRelations);

    const { classes = [] } = useSelector(state => state.classes);
    const { jobTitles = [] } = useSelector(state => state.jobTitles);
    const { aq = [] } = useSelector(state => state.qualifications);

    // State management
    const [form, setForm] = useState({ name: '', cal_type: '', value: '' });
    const [selectedClasses, setSelectedClasses] = useState([]);
    const [selectedJobs, setSelectedJobs] = useState([]);
    const [selectedAcademics, setSelectedAcademics] = useState([]);
    const [formErrors, setFormErrors] = useState({
        name: false,
        cal_type: false,
        value: false
    });

    // Initialize data
    useEffect(() => {
        if (id) {
            dispatch(getOneSalaryMod(id));
            dispatch(getClassesByMod(id));
            dispatch(getJobTitlesByMod(id));
            dispatch(getAcademicModsByMod(id));
        }
        dispatch(getClasses());
        dispatch(getJobs());
        dispatch(getAQ());

        return () => {
            dispatch(resetStatus());
            dispatch(resetSalaryModRelationStatus());
        };
    }, [dispatch, id]);

    // Set form data when salary mod is loaded
    useEffect(() => {
        if (oneSalaryMod) {
            setForm({
                name: oneSalaryMod.name || '',
                cal_type: oneSalaryMod.cal_type || '',
                value: oneSalaryMod.value ? oneSalaryMod.value.toString() : ''
            });
        }
    }, [oneSalaryMod]);

    // Set selected items when relations are loaded
    useEffect(() => {
        if (RelationClasses.length > 0) setSelectedClasses(RelationClasses.map(c => c.id));
        if (RelationJobTitles.length > 0) setSelectedJobs(RelationJobTitles.map(j => j.id));
        if (RelationAcademicMods.length > 0) setSelectedAcademics(RelationAcademicMods.map(a => a.id));
    }, [RelationClasses, RelationJobTitles, RelationAcademicMods]);

    // Helper functions
    const getModTypeName = () => modType === 'allowance' ? 'مستحق' : 'خصم';
    const isSavingRelations = savingClasses || savingJobs || savingAcademics;
    const hasRelationErrors = errors.classes || errors.jobs || errors.academics;

    const validateForm = () => {
        const newErrors = {
            name: !form.name.trim(),
            cal_type: !form.cal_type,
            value: isNaN(form.value) || form.value === '' || Number(form.value) <= 0
        };
        setFormErrors(newErrors);
        return !Object.values(newErrors).some(Boolean);
    };

    const toggleSelect = (id, setter) => {
        setter(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const toggleSelectAll = (allItems, selectedItems, setSelected) => {
        setSelected(selectedItems.length === allItems.length ? [] : allItems.map(item => item.id));
    };

    // Submit handlers
    const handleInfoSubmit = async () => {
        if (!validateForm()) {
            notifyError('الرجاء تعبئة الحقول المطلوبة بشكل صحيح');
            return;
        }

        try {
            const data = {
                cal_type: form.cal_type,
                value: Number(form.value),
                mod_type: modType
            };
            await dispatch(editSalaryMod({ id: numericId, ...data })).unwrap();
            notifySuccess('تم تعديل المعلومات بنجاح');
        } catch (err) {
            notifyError('فشل تعديل المعلومات');
        }
    };

    const handleRelationsSubmit = async () => {
        let hasError = false;

        try {
            if (selectedClasses.length > 0) {
                await dispatch(saveClassesForMod({
                    salaryModId: numericId,
                    ids: selectedClasses
                })).unwrap();
            }
        } catch (err) {
            hasError = true;
        }

        try {
            if (selectedJobs.length > 0) {
                await dispatch(saveJobTitlesForMod({
                    salaryModId: numericId,
                    ids: selectedJobs
                })).unwrap();
            }
        } catch (err) {
            hasError = true;
        }

        try {
            if (selectedAcademics.length > 0) {
                await dispatch(saveAcademicModsForMod({
                    salaryModId: numericId,
                    ids: selectedAcademics
                })).unwrap();
            }
        } catch (err) {
            hasError = true;
        }

        if (!hasError) {
            notifySuccess('تم تعديل العلاقات بنجاح');
            navigate(`/${modType}s`);
        } else {
            notifyError('حدث خطأ أثناء تعديل بعض العلاقات');
        }
    };

    // Render section for each relation type
    const renderRelationSection = (title, icon, items, selectedItems, setSelected, saving) => (
        <Card className="mb-4">
            <Card.Header className="d-flex justify-content-between align-items-center py-3">
                <h5 className="mb-0">
                    {icon} {title}
                </h5>
                <Button
                    variant="outline-primary"
                    size="sm"
                    onClick={() => toggleSelectAll(items, selectedItems, setSelected)}
                    disabled={isSavingRelations}
                >
                    {selectedItems.length === items.length ? "إلغاء التحديد" : "تحديد الكل"}
                </Button>
            </Card.Header>
            <Card.Body>
                <Row>
                    {items.map(item => (
                        <Col key={item.id} xs={6} md={4} lg={3} className="mb-2">
                            <Form.Check
                                type="checkbox"
                                id={`${title}-${item.id}`}
                                label={
                                    <div className="d-flex align-items-center">
                                        {item.name}
                                        {saving && selectedItems.includes(item.id) && (
                                            <Spinner animation="border" size="sm" className="ms-2" />
                                        )}
                                    </div>
                                }
                                checked={selectedItems.includes(item.id)}
                                onChange={() => toggleSelect(item.id, setSelected)}
                                disabled={isSavingRelations}
                                className="checkbox-label"
                            />
                        </Col>
                    ))}
                </Row>
            </Card.Body>
        </Card>
    );

    return (
        <Container className="py-4">
            <Card className="mb-4 border-0 shadow-sm">
                <Card.Body className="py-4 text-center">
                    <h2 className={`mb-0 ${modType === 'allowance' ? 'text-primary' : 'text-danger'}`}>
                        <FaEdit className="me-2" />
                        تعديل {getModTypeName()}
                    </h2>
                </Card.Body>
            </Card>

            {/* Basic Information Section */}
            <Card className="mb-4">
                <Card.Header className="d-flex align-items-center py-3">
                    <FaLink className="me-2" />
                    <h5 className="mb-0">المعلومات الأساسية</h5>
                </Card.Header>
                <Card.Body>
                    <Row>
                        <Col md={6}>
                            <Form.Group controlId="formName" className="mb-3">
                                <Form.Label className="fw-bold">الاسم</Form.Label>
                                <Form.Control
                                    disabled
                                    type="text"
                                    value={form.name}
                                    isInvalid={formErrors.name}
                                />
                                {formErrors.name && (
                                    <Form.Control.Feedback type="invalid">
                                        هذا الحقل مطلوب
                                    </Form.Control.Feedback>
                                )}
                            </Form.Group>
                        </Col>

                        <Col md={3}>
                            <Form.Group controlId="formType" className="mb-3">
                                <Form.Label className="fw-bold">نوع الحساب</Form.Label>
                                <Form.Select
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
                            <Form.Group controlId="formValue" className="mb-3">
                                <Form.Label className="fw-bold">القيمة</Form.Label>
                                <Form.Control
                                    type="number"
                                    value={form.value}
                                    onChange={e => setForm(f => ({ ...f, value: e.target.value }))}
                                    isInvalid={formErrors.value}
                                />
                                {formErrors.value && (
                                    <Form.Control.Feedback type="invalid">
                                        القيمة يجب أن تكون أكبر من الصفر
                                    </Form.Control.Feedback>
                                )}
                            </Form.Group>
                        </Col>
                    </Row>

                    <div className="d-flex justify-content-end mt-3">
                        <Button
                            variant="primary"
                            onClick={handleInfoSubmit}
                            disabled={infoLoading}
                            className="d-flex align-items-center"
                        >
                            {infoLoading ? (
                                <>
                                    <Spinner as="span" animation="border" size="sm" className="me-2" />
                                    جاري التحديث...
                                </>
                            ) : (
                                <>
                                    <FaSave className="me-2 " />
                                    تحديث المعلومات
                                </>
                            )}
                        </Button>
                    </div>
                </Card.Body>
            </Card>

            {/* Relation Errors */}
            {hasRelationErrors && (
                <Alert variant="warning" className="mb-4">
                    <Alert.Heading>خطأ في العلاقات</Alert.Heading>
                    {errors.classes && <div className="mb-2">خطأ في الفئات: {errors.classes}</div>}
                    {errors.jobs && <div className="mb-2">خطأ في المسميات: {errors.jobs}</div>}
                    {errors.academics && <div>خطأ في المؤهلات: {errors.academics}</div>}
                </Alert>
            )}

            {/* Relations Sections */}
            {renderRelationSection("الفئات", <FaLayerGroup />, classes, selectedClasses, setSelectedClasses, savingClasses)}
            {renderRelationSection("المسميات الوظيفية", <FaBriefcase />, jobTitles, selectedJobs, setSelectedJobs, savingJobs)}
            {renderRelationSection("المؤهلات الأكاديمية", <FaGraduationCap />, aq, selectedAcademics, setSelectedAcademics, savingAcademics)}

            {/* Save Relations Button */}
            <Card className="mb-4">
                <Card.Body>
                    <div className="d-flex justify-content-between">
                        <Button
                            variant="outline-danger"
                            onClick={() => navigate(-1)}
                            disabled={isSavingRelations || infoLoading}
                            className="d-flex align-items-center"
                        >
                            <FaTimes className="me-2 m-1" />
                            إلغاء
                        </Button>

                        <Button
                            variant="success"
                            onClick={handleRelationsSubmit}
                            disabled={isSavingRelations}
                            className="d-flex align-items-center"
                        >
                            {isSavingRelations ? (
                                <>
                                    <Spinner as="span" animation="border" size="sm" className="me-2 m-1" />
                                    جاري تحديث العلاقات...
                                </>
                            ) : (
                                <div className={"justify-content-between"}>
                                    <FaCheck className="me-2 m-1" />
                                    تحديث العلاقات
                                </div>
                            )}
                        </Button>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
}
