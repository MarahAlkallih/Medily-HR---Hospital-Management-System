import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Row, Col, Card, Badge, Button, Spinner } from 'react-bootstrap';
import {
    FaFileInvoiceDollar,
    FaLayerGroup,
    FaBriefcase,
    FaGraduationCap,
    FaArrowLeft,
    FaEdit
} from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import {
    getOneSalaryMod,
    resetStatus
} from '../../../features/salary-modifications/CRUD/SalaryModSlice.js';
import {
    getClassesByMod,
    getJobTitlesByMod,
    getAcademicModsByMod,
    resetSalaryModRelationStatus
} from '../../../features/salary-modifications/relation/SalaryModRelationSlice.js';

import './SalaryModView.css'

export default function SalaryModView({ modType }) {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();

    const { oneSalaryMod, loading, error } = useSelector(state => state.salaryMod);
    const { RelationClasses, RelationJobTitles, RelationAcademicMods } = useSelector(state => state.salaryModRelations);

    const safeRelationClasses = Array.isArray(RelationClasses) ? RelationClasses : [];
    const safeRelationJobTitles = Array.isArray(RelationJobTitles) ? RelationJobTitles : [];
    const safeRelationAcademicMods = Array.isArray(RelationAcademicMods) ? RelationAcademicMods : [];

    useEffect(() => {
        const Id = Number.parseInt(id);
        dispatch(getOneSalaryMod(Id));
        dispatch(getClassesByMod(Id));
        dispatch(getJobTitlesByMod(Id));
        dispatch(getAcademicModsByMod(Id));

        return () => {
            dispatch(resetStatus());
            dispatch(resetSalaryModRelationStatus());
        };
    }, [dispatch, id]);

    const getCalType = (type) =>
        type === 'fixed' ? 'قيمة ثابتة' : type === 'ratio' ? 'نسبة مئوية' : 'غير معروف';

    const getModTypeName = () => modType === 'allowance' ? 'مستحق' : 'خصم';

    const getModTypeBadge = () => modType === 'allowance' ?
        <Badge bg="success" className="ms-2">مستحق</Badge> :
        <Badge bg="danger" className="ms-2">خصم</Badge>;

    return (
        <Container className="py-4 salary-mod-view">
            {loading ? (
                <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '50vh' }}>
                    <Spinner animation="border" variant="primary" />
                </div>
            ) : oneSalaryMod && (
                <>
                    {/* Header Card */}
                    <Card className="mb-4 shadow-sm border-0">
                        <Card.Body className="py-4 text-center">
                            <h2 className="mb-0">
                                <FaFileInvoiceDollar className="me-2" />
                                عرض {getModTypeName()}
                                {getModTypeBadge()}
                            </h2>
                        </Card.Body>
                    </Card>

                    {/* Basic Information Card */}
                    <Card className="mb-4 shadow-sm">
                        <Card.Header className="py-3 bg-light">
                            <h5 className="mb-0">المعلومات الأساسية</h5>
                        </Card.Header>
                        <Card.Body>
                            <Row>
                                <Col md={4}>
                                    <div className="info-item mb-3">
                                        <h6 className="text-muted mb-1">الاسم</h6>
                                        <p className="mb-0 fs-5">{oneSalaryMod.name || '—'}</p>
                                    </div>
                                </Col>
                                <Col md={4}>
                                    <div className="info-item mb-3">
                                        <h6 className="text-muted mb-1">نوع الحساب</h6>
                                        <p className="mb-0 fs-5">{getCalType(oneSalaryMod.cal_type)}</p>
                                    </div>
                                </Col>
                                <Col md={4}>
                                    <div className="info-item mb-3">
                                        <h6 className="text-muted mb-1">القيمة</h6>
                                        <p className="mb-0 fs-5">
                                            {oneSalaryMod.cal_type === 'ratio' ?
                                                `${oneSalaryMod.value}%` :
                                                oneSalaryMod.value}
                                        </p>
                                    </div>
                                </Col>
                            </Row>
                        </Card.Body>
                    </Card>

                    {/* Classes Card */}
                    <Card className="mb-4 shadow-sm">
                        <Card.Header className="py-3 bg-light d-flex align-items-center">
                            <FaLayerGroup className="me-2" />
                            <h5 className="mb-0">الفئات</h5>
                        </Card.Header>
                        <Card.Body>
                            {safeRelationClasses.length > 0 ? (
                                <div className="d-flex flex-wrap gap-2">
                                    {safeRelationClasses.map(c => (
                                        <Badge key={c.id} bg="info" className="fs-6 p-2">
                                            {c.name}
                                        </Badge>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted text-center py-3">لا توجد فئات مرتبطة</p>
                            )}
                        </Card.Body>
                    </Card>

                    {/* Job Titles Card */}
                    <Card className="mb-4 shadow-sm">
                        <Card.Header className="py-3 bg-light d-flex align-items-center">
                            <FaBriefcase className="me-2" />
                            <h5 className="mb-0">المسميات الوظيفية</h5>
                        </Card.Header>
                        <Card.Body>
                            {safeRelationJobTitles.length > 0 ? (
                                <div className="d-flex flex-wrap gap-2">
                                    {safeRelationJobTitles.map(j => (
                                        <Badge key={j.id} bg="warning" className="fs-6 p-2 text-dark">
                                            {j.name}
                                        </Badge>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted text-center py-3">لا توجد مسميات وظيفية مرتبطة</p>
                            )}
                        </Card.Body>
                    </Card>

                    {/* Academic Qualifications Card */}
                    <Card className="mb-4 shadow-sm">
                        <Card.Header className="py-3 bg-light d-flex align-items-center">
                            <FaGraduationCap className="me-2" />
                            <h5 className="mb-0">المؤهلات الأكاديمية</h5>
                        </Card.Header>
                        <Card.Body>
                            {safeRelationAcademicMods.length > 0 ? (
                                <div className="d-flex flex-wrap gap-2">
                                    {safeRelationAcademicMods.map(a => (
                                        <Badge key={a.id} bg="primary" className="fs-6 p-2">
                                            {a.name}
                                        </Badge>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted text-center py-3">لا توجد مؤهلات أكاديمية مرتبطة</p>
                            )}
                        </Card.Body>
                    </Card>

                    {/* Action Buttons */}
                    <div className="d-flex justify-content-between mt-4">
                        <Button
                            variant="outline-secondary"
                            onClick={() => navigate(`/${modType}s`)}
                            className="d-flex align-items-center"
                        >
                            <FaArrowLeft className="me-2" />
                            عودة
                        </Button>
                        <Button
                            variant="primary"
                            onClick={() => navigate(`/${modType}s/edit/${id}`)}
                            className="d-flex align-items-center"
                        >
                            <FaEdit className="me-2" />
                            تعديل
                        </Button>
                    </div>
                </>
            )}

            {error && (
                <Alert variant="danger" className="mt-4">
                    {error}
                </Alert>
            )}
        </Container>
    );
}
