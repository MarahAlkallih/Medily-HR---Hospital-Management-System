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
import {useSelector} from "react-redux";

export const getSideBarData = () => {
  const role = useSelector((state) => state.auth.role);
  const permissions = useSelector((state) => state.auth.permissions);




  const superItem = {
    title: "المشرفين",
    icon: <AdminPanelSettings fontSize="small" />,
    link: "/admins",
  };

  const adminItem =  {
    title: "الإجراءات",
    icon: <ListAlt fontSize="small" />,
    link: "/procedures",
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
