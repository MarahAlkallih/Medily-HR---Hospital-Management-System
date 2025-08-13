import React from 'react';
import employeeIcon from '../../assets/sidebar/organization-chart.png';
import deductionsIcon from '../../assets/sidebar/Low-Price.svg';
import rightsIcon from '../../assets/sidebar/Get-Cash.svg';
import decisionsIcon from '../../assets/sidebar/Project-Management.svg';
import proceduresIcon from '../../assets/sidebar/Services.svg';
import { AdminPanelSettingsOutlined } from '@mui/icons-material';
import ReportProblemIcon from '@mui/icons-material/ReportProblem';
import { Ban } from "lucide-react";
export const getSideBarData = () => {
  const role = localStorage.getItem('role');

  const adminItem = {
    title: "المشرفين",
    icon: <AdminPanelSettingsOutlined style={{ fontSize: 20 }} />,
    link: "/admins",
  };

  const baseItems = [
    {
      title: "إدارة الموظفين",
      icon: <img src={employeeIcon} height={30} width={30} alt="الموظفين" />,
      link: "/employees",
    },
    {
      title: "إدارة الخصومات",
      icon: <img src={deductionsIcon} height={30} width={30} alt="الخصومات" />,
      link: "/deductions/list",
    },
    {
      title: "إدارة المستحقات",
      icon: <img src={rightsIcon} height={30} width={30} alt="المستحقات" />,
      link: "/allowances/list",
    },
    {
      title: "قسم المحاسبة",
      icon: <img src={decisionsIcon} height={30} width={30} alt="الرواتب" />,
      link: "/salaries",
    },
    {
      title: "القسم قروض",
      icon: <img src={decisionsIcon} height={30} width={30} alt="القروض" />,
      link: "/loans",
    },
    {
      title: "الإجراءات",
      icon: <img src={proceduresIcon} height={30} width={30} alt="الإجراءات" />,
      link: "/procedures",
    },
    //   {
    //   title: "العقوبات",
    //   icon: <Ban height={20} width={20} alt="العقوبات" />,
    //   link: "/penalties",
    // },

  ];

   if (role === 'super') {
    return [adminItem, ...baseItems];
  }

  return baseItems;
};
