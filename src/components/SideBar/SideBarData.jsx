import React from 'react';
import employeeIcon from '../../assets/sidebar/organization-chart.png';
import deductionsIcon from '../../assets/sidebar/Low-Price.svg';
import rightsIcon from '../../assets/sidebar/Get-Cash.svg';
import decisionsIcon from '../../assets/sidebar/Project-Management.svg';
import proceduresIcon from '../../assets/sidebar/Services.svg';

export const SideBarData = [
  { title: "الموظفين", icon: <img src={employeeIcon} height={45} width={45} alt="الموظفين" />, link: "manageEmp" },
  { title: "الخصومات", icon: <img src={deductionsIcon} height={45} width={45} alt="الخصومات" />, link: "deducation" },
  { title: "المستحقات", icon: <img src={rightsIcon} height={45} width={45} alt="المستحقات" />, link: "rights" },
  { title: "القرارات", icon: <img src={decisionsIcon} height={45} width={45} alt="القرارات" />, link: "decisions" },
  { title: "الاجراءات", icon: <img src={proceduresIcon} height={45} width={45} alt="الاجراءات" />, link: "procedures" }
];
