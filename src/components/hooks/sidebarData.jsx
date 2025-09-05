import {
    People,
    MoneyOff,
    MonetizationOn,
    AccountBalance,
    RequestQuote,
    ListAlt,
    Gavel,
    AdminPanelSettings
} from '@mui/icons-material';
import { useSelector } from "react-redux";
import {useMemo} from "react";

export const useSideBarData = () => {
    const role = useSelector((state) => state.auth.role);
    const permissions = useSelector((state) => state.auth.permissions || []);



    console.table(permissions);
    const superItem = {
        title: "المشرفين",
        icon: <AdminPanelSettings fontSize="small" />,
        link: "/admins",
        requiredPermissions: [],
    };

    const adminItem = {
        title: "الإجراءات",
        icon: <ListAlt fontSize="small" />,
        link: "/procedures",
        requiredPermissions: [],
    };

    const baseItems = [
        {
            title: "إدارة الموظفين",
            icon: <People fontSize="small" />,
            link: "/employees",
            requiredPermissions: ["إدارة الموظفين"],
        },
        {
            title: "إدارة الخصومات",
            icon: <MoneyOff fontSize="small" />,
            link: "/deductions/list",
            requiredPermissions: ["تعديل الزيادات والحسومات"],
        },
        {
            title: "إدارة المستحقات",
            icon: <MonetizationOn fontSize="small" />,
            link: "/allowances/list",
            requiredPermissions: ["تعديل الزيادات والحسومات"],
        },
        {
            title: "قسم المحاسبة",
            icon: <AccountBalance fontSize="small" />,
            link: "/salaries",
            requiredPermissions: ["احتساب الرواتب"],
        },
        {
            title: "القروض",
            icon: <RequestQuote fontSize="small" />,
            link: "/loans",
            requiredPermissions: ["تعديل القروض"],
        },
        {
            title: "العقوبات",
            icon: <Gavel fontSize="small" />,
            link: "/penalties",
            requiredPermissions: ["تعديل العقوبات"],
        },
    ];

    const filterByPermissions = (items) =>
        items.filter(
            (item) =>
                item.requiredPermissions.length === 0 ||
                item.requiredPermissions.some((p) => permissions.includes(p))
        );

    return useMemo(() => {
        if (!permissions) return [];



        if (role === 'super') return [superItem, adminItem, ...baseItems];
        if (role === 'admin') return filterByPermissions([adminItem, ...baseItems]);
        return filterByPermissions(baseItems);
    }, [role, permissions]);
};
