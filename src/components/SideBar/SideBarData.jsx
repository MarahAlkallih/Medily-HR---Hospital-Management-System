import React from 'react';
import employeeIcon from '../../assets/organization-chart.png';
import deductionsIcon from '../../assets/Low-Price.svg';
import rightsIcon from '../../assets/Get-Cash.svg';
import decisionsIcon from '../../assets/Project-Management.svg';
import proceduresIcon from '../../assets/Services.svg';

export const SideBarData = [
  { title: "الموظفين", icon: <img src={employeeIcon} height={45} width={45} alt="الموظفين" />, link: "manageEmp" },
  { title: "الخصومات", icon: <img src={deductionsIcon} alt="الخصومات" />, link: "deducation" },
  { title: "المستحقات", icon: <img src={rightsIcon} alt="المستحقات" />, link: "rights" },
  { title: "القرارات", icon: <img src={decisionsIcon} alt="القرارات" />, link: "decisions" },
  { title: "الاجراءات", icon: <img src={proceduresIcon} alt="الاجراءات" />, link: "procedures" }
];
