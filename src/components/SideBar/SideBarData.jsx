import React from 'react';
import employeeIcon from '../../assets/sidebar/organization-chart.png';
import deductionsIcon from '../../assets/sidebar/Low-Price.svg';
import rightsIcon from '../../assets/sidebar/Get-Cash.svg';
import decisionsIcon from '../../assets/sidebar/Project-Management.svg';
import proceduresIcon from '../../assets/sidebar/Services.svg';

export const SideBarData = [
  { title: "إدارة الموظفين", icon: <img src={employeeIcon} height={30} width={30} alt="الموظفين" />, link: "manageEmp" },
  { title: "إدارة الخصومات", icon: <img src={deductionsIcon} height={30} width={30} alt="الخصومات" />, link: "deducation" },
  { title: " إدارة المستحقات", icon: <img src={rightsIcon} height={30} width={30} alt="المستحقات" />, link: "rights" },
  { title: "إدارة القرارات", icon: <img src={decisionsIcon} height={30} width={30} alt="القرارات" />, link: "decisions" },
  { title: "الاجراءات", icon: <img src={proceduresIcon} height={30} width={30} alt="الاجراءات" />, link: "procedures" }
];
