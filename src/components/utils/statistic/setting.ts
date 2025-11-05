import { formatNumber } from "../formatters";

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


 export   const doughnutOptions = {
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


export  const barOptions = {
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


export const lineOptions = {
        ...commonChartOptions,
        scales: {
            y: {
                beginAtZero: false,
                min: 1000000,
                max: 12000000,
                ticks: {
                    stepSize: 500000,
                    callback: function(value:any) {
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
                    label: function(context:any) {
                        return `إجمالي الرواتب: ${formatNumber(context.raw)} ر.س`;
                    }
                }
            }
        }
    };
