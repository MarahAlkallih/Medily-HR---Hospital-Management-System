import {
  People,
  MoneyOff,
  MonetizationOn,
  AccountBalance,
  RequestQuote,
  ListAlt,
  Gavel,
  Info,
  AdminPanelSettings
} from '@mui/icons-material';

export const getSideBarData = () => {
  const role = localStorage.getItem('role');

  const superItem = {
    title: "المشرفين",
    icon: <AdminPanelSettings fontSize="small" />,
    link: "/admins",
  };

  const adminItem = {
    title: "الاحصاءات والمعلومات",
    icon: <Info fontSize="small" />,
    link: "/info",
  };

  const baseItems = [
    {
      title: "إدارة الموظفين",
      icon: <People fontSize="small" />,
      link: "/employees",
    },
    {
      title: "إدارة الخصومات",
      icon: <MoneyOff fontSize="small" />,
      link: "/deductions/list",
    },
    {
      title: "إدارة المستحقات",
      icon: <MonetizationOn fontSize="small" />,
      link: "/allowances/list",
    },
    {
      title: "القسم المالي (الرواتب)",
      icon: <AccountBalance fontSize="small" />,
      link: "/salaries",
    },
    {
      title: "القروض",
      icon: <RequestQuote fontSize="small" />,
      link: "/loans",
    },
    {
      title: "الإجراءات",
      icon: <ListAlt fontSize="small" />,
      link: "/procedures",
    },
    {
      title: "العقوبات",
      icon: <Gavel fontSize="small" />,
      link: "/penalties",
    },
  ];

  if (role === 'super') {
    return [superItem, adminItem, ...baseItems];
  }

  if (role === 'admin') {
    return [adminItem, ...baseItems];
  }

  return baseItems;
};
