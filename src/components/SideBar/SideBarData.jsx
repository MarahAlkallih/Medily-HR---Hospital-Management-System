import React from 'react';
import employeeIcon from '../../assets/sidebar/organization-chart.png';
import deductionsIcon from '../../assets/sidebar/Low-Price.svg';
import rightsIcon from '../../assets/sidebar/Get-Cash.svg';
import decisionsIcon from '../../assets/sidebar/Project-Management.svg';
import proceduresIcon from '../../assets/sidebar/Services.svg';
import { AdminPanelSettingsOutlined } from '@mui/icons-material';


export const SideBarData = [
  {
    title: "المشرفين",
    icon: <AdminPanelSettingsOutlined style={{ fontSize: 20 }} />,
    link: "/admins",
  },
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
    title: "ادارة الرواتب",
    icon: <img src={decisionsIcon} height={30} width={30} alt="الرواتب" />,
    link: "/salaries",
  },
  {
    title: "الإجراءات",
    icon: <img src={proceduresIcon} height={30} width={30} alt="الإجراءات" />,
    link: "/procedures",
  },
];
