// src/components/LoanDashboard.jsx
import React, { useState } from 'react';
import StatCard from '../../components/laon/loan-card/StatCard';
import LoansTable from '../../components/laon/loan-table/LoansTable';
import PersonalLoanModal from './personal-loan/PersonalLoanModal';
import AdvancedLoanModal from './advanced-loan/CreateAdvancedLoan';
import './loan.css';

const Loan = () => {
    const [showPersonalModal, setShowPersonalModal] = useState(false);
    const [showAdvancedModal, setShowAdvancedModal] = useState(false);



    return (
        <div className="app-container">
            <div className="loan-main-content">
                {/*<div className="content-header">*/}
                {/*    <h1 className="header-title">*/}
                {/*        <i className="fas fa-hand-holding-usd"></i> نظام إدارة القروض*/}
                {/*    </h1>*/}

                {/*</div>*/}

                <div className="content-body">
                    <div className="dashboard-cards">
                        <StatCard
                            title="إجمالي القروض"
                            value="12,450,000 ل.س"
                            icon="fas fa-sack-dollar"
                            info="زيادة 5% عن الشهر الماضي"
                            color="#2ecc71"
                            delay={0}
                        />
                        <StatCard
                            title="القروض النشطة"
                            value="34 قرض"
                            icon="fas fa-users"
                            info="28 قرض ساري المفعول"
                            color="#2ecc71"
                            delay={100}
                        />
                        <StatCard
                            title="السلف المقدمة"
                            value="18 سلفة"
                            icon="fas fa-file-invoice"
                            info="12 سلفة قيد المعالجة"
                            color="#f39c12"
                            delay={200}
                        />
                        <StatCard
                            title="القروض المسددة"
                            value="42 قرض"
                            icon="fas fa-check-circle"
                            info="زيادة 15% عن العام الماضي"
                            color="#2ecc71"
                            delay={300}
                        />
                    </div>

                    <div className="loans-section">
                        <div className="section-header">
                            <h2 className="section-title">
                                <i className="fas fa-list"></i> سجل القروض والسلف
                            </h2>
                            <div className="search-box">
                                <input type="text" className="form-control" placeholder="ابحث عن قرض أو موظف..." />
                            </div>
                        </div>

                        <LoansTable />
                    </div>
                </div>
            </div>

           </div>
    );
};

export default Loan;
