// src/components/LoanDashboard.jsx
import React, {useCallback, useEffect, useRef, useState} from 'react';
import StatCard from '../../components/laon/loan-card/StatCard';
import LoansTable from '../../components/laon/loan-table/LoansTable';
import './loan.css';
import {useDispatch, useSelector} from "react-redux";
import {
    fetchAllLoans,
    getStatistic, resetLoans,
    selectAllLoans, selectCurrentPage,
    selectHasMore,
    selectLoansError,
    selectLoansStatus
} from "../../features/loan/crud/LoanSlice.js";
import {throttle} from "lodash";
import {useNavigate} from "react-router-dom";
import EmployeeSelect from "../../components/employee/EmployeeSelectModal.jsx";


const formatNumber = (num) => {
    return new Intl.NumberFormat('ar-SY').format(num || 0);
};


const formatCurrency = (amount) => {
    return `${formatNumber(amount)} ل.س`;
};


const CARD_COLORS = [
    { bg: '#2ecc71', text: '#fff' },   // red
    { bg: '#3498db', text: '#fff' },   // blue
    { bg: '#f39c12', text: '#fff' },   // orange
    { bg: '#9b59b6', text: '#fff' },   // violet
];


const Loan = () => {



    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { statistic, statisticStatus } = useSelector(state => state.loan);
    const [loading, setLoading] = useState(true);
    const [employeeData,setEmployeeData ]=useState([]);
    const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);


    // table status
    const loans = useSelector(selectAllLoans);
    const status = useSelector(selectLoansStatus);
    const error = useSelector(selectLoansError);
    const hasMore = useSelector(selectHasMore);
    const currentPage = useSelector(selectCurrentPage);

    const lastPageRequested = useRef(0);

    // get statistic
    useEffect(() => {
        const fetchStatistic = async () => {
            await dispatch(getStatistic());
            setLoading(false);
        };
        fetchStatistic();
    }, [dispatch]);

    // get first page
    useEffect(() => {
        dispatch(resetLoans());
        dispatch(fetchAllLoans(1));
        lastPageRequested.current = 1;
    }, [dispatch]);


    const handleEmployeeSelect = (employee) => {
        setSelectedEmployeeId(employee.id);
        dispatch(resetLoans());
        dispatch(fetchAllLoans(1, { employee_id: employee.id }));
        lastPageRequested.current = 1;
    };



    const handleLoadMore = () => {
        if (hasMore && status !== 'loading') {
            dispatch(fetchAllLoans(currentPage + 1, { employee_id: selectedEmployeeId }));
        }
    };



    //card data
    const statCardsData = [
        {
            title: "إجمالي القروض",
            value: formatCurrency(statistic?.totalLoansValue || 0),
            icon: "fas fa-sack-dollar",
            info: "القيمة الإجمالية للقروض",
            color: CARD_COLORS[0],
            trend: statistic?.totalLoansValue > 0 ? 'up' : 'none'
        },
        {
            title: "القروض النشطة",
            value: statistic?.pendingLoans || 0,
            icon: "fas fa-users",
            info: "قروض قيد المعالجة",
            color: CARD_COLORS[1],
            trend: 'up'
        },
        {
            title: "السلف المقدمة",
            value: statistic?.advancedPendingLoans || 0,
            icon: "fas fa-file-invoice",
            info: "طلبات سلف معالجة",
            color: CARD_COLORS[2],
            trend: 'up'
        },
        {
            title: "القروض المسددة",
            value: statistic?.paidLoans || 0,
            icon: "fas fa-check-circle",
            info: "قروض تم سدادها بالكامل",
            color: CARD_COLORS[3],
            trend: 'up'
        }
    ];


    return (
        <div className="app-container">
            <div className="loan-main-content">
                <div className="content-body">
                    <div className="dashboard-cards">
                        {statCardsData.map((card, index) => (
                            <StatCard
                                key={index}
                                title={card.title}
                                value={card.value}
                                icon={card.icon}
                                info={card.info}
                                color={card.color}
                                delay={index * 100}
                                loading={loading}
                                trend={card.trend}
                            />
                        ))}
                    </div>

                    <div className="loans-section">
                        <div className="section-header">
                            <h2 className="section-title">
                                <i className="fas fa-list"></i> سجل القروض والسلف
                            </h2>
                            <EmployeeSelect onSelect={handleEmployeeSelect}/>
                        </div>

                        <LoansTable
                            loans={loans}
                            status={status}
                            error={error}
                            hasMore={hasMore}
                            currentPage={currentPage}
                            onViewLoan={(id) => navigate(`/loans/view/${id}`)}
                            onRetry={() => dispatch(fetchAllLoans(1))}
                            onLoadMore={handleLoadMore}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Loan;
