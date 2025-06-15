// routes/topbarConfig.js

const topbarConfig = {
    // ================== employee ==================
    "/employees/list": {
        sectionTitle: "عرض الموظفين",
        paths: ["الموظفين", "عرض الموظفين"],
        tabs: [
            { label: "عرض الموظفين", path: "/employees/list" },
            { label: "إضافة موظف", path: "/employees/add" },
        ],
    },
    "/employees/add": {
        sectionTitle: "إضافة موظف",
        paths: ["الموظفين", "إضافة موظف"],
        tabs: [
            { label: "عرض الموظفين", path: "/employees/list" },
            { label: "إضافة موظف", path: "/employees/add" },
        ],
    },
    "/employees/:id": {
    sectionTitle: "تفاصيل الموظف",
    paths: ["الموظفين", "تفاصيل الموظف"],
    tabs: [
        { label: "تفاصيل الموظف", path: "/employees/:id" },
        { label: "تعديل ", path: "/employees/:id/edit" },
    ],
},
   "/employees/:id/edit": {
    sectionTitle: "تعديل",
    paths: ["الموظفين", "تعديل"],
    tabs: [
        { label: "تفاصيل الموظف", path: "/employees/:id" },
        { label: "تعديل ", path: "/employees/:id/edit" },
    ],
},

    // ================== decision ==================
    "/decisions/list": {
        sectionTitle: "عرض القرارات",
        paths: ["القرارات", "عرض القرارات"],
        tabs: [
            { label: "عرض القرارات", path: "/decisions/list" },
            { label: "إضافة قرار", path: "/decisions/add" },
        ],
    },
    "/decisions/add": {
        sectionTitle: "إضافة قرار",
        paths: ["القرارات", "إضافة قرار"],
        tabs: [
            { label: "عرض القرارات", path: "/decisions/list" },
            { label: "إضافة قرار", path: "/decisions/add" },
        ],
    },

    // ================== deduction ==================
    "/deductions/list": {
        sectionTitle: "عرض الخصومات",
        paths: ["الخصومات", "عرض الخصومات"],
        tabs: [
            { label: "عرض الخصومات", path: "/deductions/list" },
            { label: "إضافة خصم", path: "/deductions/add" },
        ],
    },
    "/deductions/add": {
        sectionTitle: "إضافة خصم",
        paths: ["الخصومات", "إضافة خصم"],
        tabs: [
            { label: "عرض الخصومات", path: "/deductions/list" },
            { label: "إضافة خصم", path: "/deductions/add" },
        ],
    },

    // ================== right ==================
    "/rights/list": {
        sectionTitle: "عرض المستحقات",
        paths: ["المستحقات", "عرض المستحقات"],
        tabs: [
            { label: "عرض المستحقات", path: "/rights/list" },
            { label: "إضافة مستحق", path: "/rights/add" },
        ],
    },
    "/rights/add": {
        sectionTitle: "إضافة مستحق",
        paths: ["المستحقات", "إضافة مستحق"],
        tabs: [
            { label: "عرض المستحقات", path: "/rights/list" },
            { label: "إضافة مستحق", path: "/rights/add" },
        ],
    },

    // ================== procedure ==================
    "/procedures/salaries": {
        sectionTitle: "عرض الرواتب",
        paths: ["الإجراءات", "عرض الرواتب"],
        tabs: [],
    },
    "/procedures/employee/:id": {
        sectionTitle: "تفاصيل راتب موظف",
        paths: ["الإجراءات", "تفاصيل راتب موظف"],
        tabs: [

        ],
    },

    // ================== login ==================
    "/": {
        sectionTitle: "تسجيل الدخول",
        paths: [],
        tabs: [],
    },

    // ================== admins ==================
    "/admins/list": {
        sectionTitle: "عرض المشرفين",
        paths: ["المشرفين","عرض المشرفين"],
        tabs: [
            { label: "عرض الشرفين", path: "/admins/list" },
            { label: "إضافة مشرف", path: "/admins/add" },
        ],
    },

    "/admins/add": {
        sectionTitle: "إضافة مشرف",
        paths: ["المشرفين","إضافة مشرف"],
        tabs: [
            { label: "عرض الشرفين", path: "/admins/list" },
            { label: "إضافة مشرف", path: "/admins/add" },
        ],
    },
};



export default topbarConfig;
