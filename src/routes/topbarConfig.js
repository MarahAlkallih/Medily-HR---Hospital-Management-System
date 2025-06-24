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
            { label: "عرض الرواتب", path: "/decisions/list" },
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

// ================== deductions ==================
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
    "/deductions/edit/:id": {
        sectionTitle: "تعديل خصم",
        paths: ["الخصومات", "عرض الخصومات", "تعديل خصم"],
        tabs: [
            { label: "عرض الخصومات", path: "/deductions/list" },
            { label: "عرض الخصم", path: "/deductions/view/:id" },
            { label: "تعديل الخصم", path: "/deductions/edit/:id" },
            { label: "إضافة خصم", path: "/deductions/add" },
        ],
    },
    "/deductions/view/:id": {
        sectionTitle: "عرض الخصم",
        paths: ["الخصومات", "عرض الخصومات", "عرض الخصم"],
        tabs: [
            { label: "عرض الخصومات", path: "/deductions/list" },
            { label: "عرض الخصم", path: "/deductions/view/:id" },
            { label: "تعديل الخصم", path: "/deductions/edit/:id" },
            { label: "إضافة خصم", path: "/deductions/add" },
        ],
    },

// ================== rights ==================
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
    "/rights/edit/:id": {
        sectionTitle: "تعديل مستحق",
        paths: ["المستحقات", "عرض المستحقات", "تعديل مستحق"],
        tabs: [
            { label: "عرض المستحقات", path: "/rights/list" },
            { label: "عرض المستحق", path: "/rights/view/:id" },
            { label: "تعديل المستحق", path: "/rights/edit/:id" },
            { label: "إضافة مستحق", path: "/rights/add" },
        ],
    },
    "/rights/view/:id": {
        sectionTitle: "عرض المستحق",
        paths: ["المستحقات", "عرض المستحقات", "عرض المستحق"],
        tabs: [
            { label: "عرض المستحقات", path: "/rights/list" },
            { label: "عرض المستحق", path: "/rights/view/:id" },
            { label: "تعديل المستحق", path: "/rights/edit/:id" },
            { label: "إضافة مستحق", path: "/rights/add" },
        ],
    },

    // ================== procedure ==================
    "/procedures/roles": {
        sectionTitle: "إدارة ادوار المشرفين",
        paths: ["الإجراءات", "اداور المشرفين"],
        tabs: [
            { label: "فئات الموظفين", path: "/procedures/classes" },
            { label: "ادوار المشرفين", path: "/procedures/roles" },
            { label: "وظائف العمل", path: "/procedures/job-titles" },
            { label: "المؤهلات الوظيفية", path: "/procedures/academic-qualification" },
        ],
    },
    "/procedures/classes": {
        sectionTitle: "إدارة فئات الموظفين",
        paths: ["الإجراءات", "فئات الموظفين"],
        tabs: [
            { label: "فئات الموظفين", path: "/procedures/classes" },
            { label: "ادوار المشرفين", path: "/procedures/roles" },
            { label: "وظائف العمل", path: "/procedures/job-titles" },
            { label: "المؤهلات الوظيفية", path: "/procedures/academic-qualification" },
        ],

    },

    "/procedures/job-titles": {
        sectionTitle: "إدارة عناوين الوظائف",
        paths: ["الإجراءات", "وظائف العمل"],
        tabs: [
            { label: "فئات الموظفين", path: "/procedures/classes" },
            { label: "ادوار المشرفين", path: "/procedures/roles" },
            { label: "وظائف العمل", path: "/procedures/job-titles" },
            { label: "المؤهلات الوظيفية", path: "/procedures/academic-qualification" },
        ],

    },
    "/procedures/academic-qualification": {
        sectionTitle: "إدارة المؤهلات الوظيفية",
        paths: ["الإجراءات", "المؤهلات الوظيفية"],
        tabs: [
            { label: "فئات الموظفين", path: "/procedures/classes" },
            { label: "ادوار المشرفين", path: "/procedures/roles" },
            { label: "وظائف العمل", path: "/procedures/job-titles" },
            { label: "المؤهلات الوظيفية", path: "/procedures/academic-qualification" },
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
