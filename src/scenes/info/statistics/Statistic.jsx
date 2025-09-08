import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getStatistic } from '../../../features/statistic/statisticSlice.js';
import './statistic.css';

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';
import {formatNumber} from "../../../components/utils/formatters.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    LineElement,
    PointElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

const Statistic = () => {
    const dispatch = useDispatch();
    const { data, loading, error } = useSelector((state) => state.statistic || state.statistics);

    useEffect(() => {
        dispatch(getStatistic());
    }, [dispatch]);

    if (loading) return (
        <div className="dashboard-statistic-loading-container">
            <div className="dashboard-statistic-loading-spinner"></div>
            <p>جاري تحميل البيانات...</p>
        </div>
    );

    if (error) return (
        <div className="dashboard-statistic-error-alert">
            <i className="fas fa-exclamation-circle"></i>
            <span>حدث خطأ: {error.message || error}</span>
        </div>
    );

    if (!data) return (
        <div className="dashboard-statistic-no-data">
            <i className="fas fa-database"></i>
            <p>لا توجد بيانات متاحة</p>
        </div>
    );

    const {
        general = {},
        employeesByClass = [],
        salaryTrends = [],
        salaryDistribution = {}
    } = data;


    const classChartData = {
        labels: employeesByClass.map(item => item.class_name),
        datasets: [
            {
                label: 'عدد الموظفين',
                data: employeesByClass.map(item => item.count),
                backgroundColor: [
                    'rgba(227, 142, 233, 0.8)',
                    'rgba(142, 128, 191, 0.8)',
                    'rgba(120, 110, 180, 0.8)',
                    'rgba(100, 90, 160, 0.8)',
                    'rgba(80, 70, 140, 0.8)',
                ],
                borderColor: [
                    'rgba(227, 142, 233, 1)',
                    'rgba(142, 128, 191, 1)',
                    'rgba(120, 110, 180, 1)',
                    'rgba(100, 90, 160, 1)',
                    'rgba(80, 70, 140, 1)',
                ],
                borderWidth: 2,
                borderRadius: 6,
                barPercentage: 0.7,
            },
        ],
    };


    const salaryDistData = {
        labels: Object.keys(salaryDistribution).map(key => {
            const ranges = {
                "<100000": "أقل من 100,000",
                "100000-200000": "100,000 - 200,000",
                "200000-300000": "200,000 - 300,000",
                "300000-400000": "300,000 - 400,000",
                ">400000": "أكثر من 400,000"
            };
            return ranges[key] || key;
        }),
        datasets: [
            {
                label: 'عدد الموظفين',
                data: Object.values(salaryDistribution),
                backgroundColor: [
                    'rgba(227, 142, 233, 0.8)',
                    'rgba(142, 128, 191, 0.8)',
                    'rgba(120, 110, 180, 0.8)',
                    'rgba(100, 90, 160, 0.8)',
                    'rgba(80, 70, 140, 0.8)',
                ],
                borderColor: [
                    'rgba(227, 142, 233, 1)',
                    'rgba(142, 128, 191, 1)',
                    'rgba(120, 110, 180, 1)',
                    'rgba(100, 90, 160, 1)',
                    'rgba(80, 70, 140, 1)',
                ],
                borderWidth: 2,
                hoverOffset: 12,
            },
        ],
    };


    const salaryTrendData = {
        labels: salaryTrends.map(item => {
            const date = new Date(item.month);
            return date.toLocaleDateString('ar-EG', { month: 'long', year: 'numeric' });
        }),
        datasets: [
            {
                label: 'إجمالي الرواتب',
                data: salaryTrends.map(item => item.total),
                borderColor: 'rgba(142, 128, 191, 1)',
                backgroundColor: 'rgba(142, 128, 191, 0.1)',
                fill: true,
                tension: 0.4,
                pointBackgroundColor: 'rgba(142, 128, 191, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7,
            },
        ],
    };


    const commonChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                rtl: true,
                labels: {
                    font: {
                        family: "'Cairo', sans-serif",
                        size: 12
                    },
                    padding: 20,
                    boxWidth: 15,
                    usePointStyle: true,
                }
            },
        },
    };


    const doughnutOptions = {
        ...commonChartOptions,
        plugins: {
            ...commonChartOptions.plugins,
            legend: {
                ...commonChartOptions.plugins.legend,
                position: 'bottom',
                labels: {
                    ...commonChartOptions.plugins.legend.labels,
                    boxWidth: 12,
                    padding: 15,
                }
            },
        },
        cutout: '65%'
    };


    const barOptions = {
        ...commonChartOptions,
        plugins: {
            ...commonChartOptions.plugins,
            legend: {
                ...commonChartOptions.plugins.legend,
                position: 'top',
                labels: {
                    ...commonChartOptions.plugins.legend.labels,
                    boxWidth: 15,
                }
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        }
    };


    const lineOptions = {
        ...commonChartOptions,
        scales: {
            y: {
                beginAtZero: false,
                min: 1000000,
                max: 12000000,
                ticks: {
                    stepSize: 500000,
                    callback: function(value) {
                        return formatNumber(value) + ' ر.س';
                    }
                },
                grid: {
                    color: 'rgba(0, 0, 0, 0.05)'
                }
            },
            x: {
                grid: {
                    display: false
                }
            }
        },
        plugins: {
            ...commonChartOptions.plugins,
            legend: {
                ...commonChartOptions.plugins.legend,
                position: 'top',
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        return `إجمالي الرواتب: ${formatNumber(context.raw)} ر.س`;
                    }
                }
            }
        }
    };

    return (
        <div className="dashboard-statistic-container">
            <div className="dashboard-statistic-header">
                <div className="dashboard-statistic-header-title">
                    <h1>لوحة إحصائيات الموظفين</h1>
                </div>
                <div className="dashboard-statistic-header-actions">
                    <button className="dashboard-statistic-refresh-btn" onClick={() => dispatch(getStatistic())}>
                        <i className="fas fa-sync-alt"></i>
                        تحديث البيانات
                    </button>
                </div>
            </div>

            <div className="dashboard-statistic-stats-grid">
                <div className="dashboard-statistic-card dashboard-statistic-card-primary">
                    <div className="dashboard-statistic-card-icon">
                        <i className="fas fa-users"></i>
                    </div>
                    <div className="dashboard-statistic-card-content">
                        <h3>إجمالي الموظفين</h3>
                        <p>{general?.totalEmployees || 0}</p>
                        <span className="dashboard-statistic-card-subtext">عدد الموظفين الكلي</span>
                    </div>
                    <div className="dashboard-statistic-card-badge">المجموع</div>
                </div>

                <div className="dashboard-statistic-card dashboard-statistic-card-success">
                    <div className="dashboard-statistic-card-icon">
                        <i className="fas fa-money-bill-wave"></i>
                    </div>
                    <div className="dashboard-statistic-card-content">
                        <h3>إجمالي الرواتب</h3>
                        <p>{formatNumber(general?.totalSalaries || 0)} ر.س</p>
                        <span className="dashboard-statistic-card-subtext">إجمالي الرواتب الشهرية</span>
                    </div>
                    <div className="dashboard-statistic-card-badge">شهري</div>
                </div>

                <div className="dashboard-statistic-card dashboard-statistic-card-warning">
                    <div className="dashboard-statistic-card-icon">
                        <i className="fas fa-hand-holding-usd"></i>
                    </div>
                    <div className="dashboard-statistic-card-content">
                        <h3>إجمالي القروض</h3>
                        <p>{formatNumber(Math.trunc(Number(general?.totalLoans)) || 0)} ر.س</p>
                        <span className="dashboard-statistic-card-subtext">إجمالي مبلغ القروض</span>
                    </div>
                    <div className="dashboard-statistic-card-badge">إجمالي</div>
                </div>

                <div className="dashboard-statistic-card dashboard-statistic-card-info">
                    <div className="dashboard-statistic-card-icon">
                        <i className="fas fa-calculator"></i>
                    </div>
                    <div className="dashboard-statistic-card-content">
                        <h3>متوسط القرض</h3>
                        <p>{formatNumber(general?.avgLoan || 0)} ر.س</p>
                        <span className="dashboard-statistic-card-subtext">متوسط مبلغ القرض</span>
                    </div>
                    <div className="dashboard-statistic-card-badge">متوسط</div>
                </div>

                <div className="dashboard-statistic-card dashboard-statistic-card-danger">
                    <div className="dashboard-statistic-card-icon">
                        <i className="fas fa-file-invoice-dollar"></i>
                    </div>
                    <div className="dashboard-statistic-card-content">
                        <h3>القروض النشطة</h3>
                        <p>{general?.activeLoans || 0}</p>
                        <span className="dashboard-statistic-card-subtext">عدد القروض الجارية</span>
                    </div>
                    <div className="dashboard-statistic-card-badge">نشطة</div>
                </div>
            </div>


            <div className="dashboard-statistic-charts-grid">
                <div className="dashboard-statistic-chart-container">
                    <div className="dashboard-statistic-chart-header">
                        <h3>توزيع الموظفين حسب الفئة</h3>
                    </div>
                    <div className="dashboard-statistic-chart-wrapper">
                        <Bar
                            data={classChartData}
                            options={barOptions}
                        />
                    </div>
                </div>

                <div className="dashboard-statistic-chart-container">
                    <div className="dashboard-statistic-chart-header">
                        <h3>توزيع الرواتب</h3>
                    </div>
                    <div className="dashboard-statistic-chart-wrapper dashboard-statistic-doughnut-container">
                        <Doughnut
                            data={salaryDistData}
                            options={doughnutOptions}
                        />
                    </div>
                </div>

                <div className="dashboard-statistic-chart-container dashboard-statistic-chart-full-width">
                    <div className="dashboard-statistic-chart-header">
                        <h3>اتجاه الرواتب الشهري</h3>
                    </div>
                    <div className="dashboard-statistic-chart-wrapper">
                        <Line
                            data={salaryTrendData}
                            options={lineOptions}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Statistic;
