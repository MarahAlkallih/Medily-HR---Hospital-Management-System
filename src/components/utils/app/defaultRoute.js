// defaultRoute.js
export const getDefaultRoute = (user) => {
    if (!user || !user.role) {
        console.error("لا يوجد مستخدم أو دور في getDefaultRoute");
        return "/employees/list";
    }

    console.log("بيانات المستخدم في getDefaultRoute:", user);

    if (user.role === "super") {
        console.log("توجيه super إلى /admins");
        return "/admins";
    }

    if (user.role === "admin" || user.role === "مشرف") {
        console.log("توجيه admin إلى /procedures");
        return "/procedures";
    }

    // استخدام user.permission بدلاً من user.permissions
    if (Array.isArray(user.permission) && user.permission.length > 0) {
        console.log("صلاحيات المستخدم:", user.permission);
        const first = user.permission[0];

        switch (first) {
            case "تعديل الإجرائات":
                console.log("توجيه إلى /procedures");
                return "/procedures";
            case "تعديل الموظفين":
                console.log("توجيه إلى /employees/list");
                return "/employees/list";
            case "تعديل الزيادات والحسومات":
                console.log("توجيه إلى /allowances/list");
                return "/allowances/list";
            case "تعديل العقوبات":
                console.log("توجيه إلى /penalties/list");
                return "/penalties/list";
            case "تعديل القروض":
                console.log("توجيه إلى /loans");
                return "/loans";
            case "احتساب الرواتب":
                console.log("توجيه إلى /salaries/list");
                return "/salaries/list";
            default:
                console.log("توجيه افتراضي إلى /employees/list");
                return "/employees/list";
        }
    }

    console.log("لا توجد صلاحيات، توجيه افتراضي إلى /employees/list");
    return "/employees/list";
};
