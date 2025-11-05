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
        { label:  'عرض الموظفين' , path: "/employees/list" },
    ],
},
   "/employees/:id/edit": {
    sectionTitle: "تعديل",
    paths: ["الموظفين", "تعديل"],
    tabs: [
        { label: "تفاصيل الموظف", path: "/employees/:id" },
        { label:  'عرض الموظفين' , path: "/employees/list" },
    ],
},

"/employees/:id/add-pen": {
    sectionTitle: "إضافة عقوبة",
    paths: ["الموظفين", "تفاصيل الموظف", "إضافة عقوبة"],
    tabs: [
        { label: "تفاصيل الموظف", path: "/employees/:id" },
      
        { label: "إضافة عقوبة", path: "/employees/:id/add-pen" },
    ],
},
"/employees/:id/penalety/:penId": {
    sectionTitle: "عرض العقوبة",
    paths: ["الموظفين", "تفاصيل الموظف", "عرض العقوبة"],
    tabs: [
        { label: "تفاصيل الموظف", path: "/employees/:id" },
      
    ],
},
"/employees/:id/penalety/:penId/edit": {
    sectionTitle: "تعديل العقوبة",
    paths: ["الموظفين", "تفاصيل الموظف", "عرض العقوبة"],
    tabs: [
        { label: "تفاصيل الموظف", path: "/employees/:id" },
       
    ],
},

    // ================== salary ==================
    "/salaries/list": {
        sectionTitle: "عرض الرواتب",
        paths: ["الرواتب", "عرض الرواتب"],
        tabs: [
            { label: "عرض الرواتب", path: "/salaries/list" },
            { label: "إحتساب راتب", path: "/salaries/add" },
            { label: "إحتساب راتب حسب الموظفين", path: "/salaries/add/employee" },
        ],
    },
    "/salaries/add": {
        sectionTitle: "إحتساب راتب",
        paths: ["الرواتب", "إحتساب راتب"],
        tabs: [
            { label: "عرض الرواتب", path: "/salaries/list" },
            { label: "إحتساب راتب", path: "/salaries/add" },
            { label: "إحتساب راتب حسب الموظفين", path: "/salaries/add/employee" },
        ],
    },

    "/salaries/add/employee": {
        sectionTitle: "إحتساب راتب حسب موظفين",
        paths: ["الرواتب", "إحتساب راتب حسب موظفين"],
        tabs: [
            { label: "عرض الرواتب", path: "/salaries/list" },
            { label: "إحتساب راتب", path: "/salaries/add" },
            { label: "إحتساب راتب حسب الموظفين", path: "/salaries/add/employee" },
        ],
    },

    "/salaries/view/:id": {
        sectionTitle: "عرض الراتب",
        paths: ["الرواتب", "عرض الرواتب","عرض تفاصيل الراتب"],
        tabs: [
            { label: "عرض الرواتب", path: "/salaries/list" },
            { label: "إضافة راتب", path: "/salaries/add" },
        ]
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

// ================== allowances ==================
    "/allowances/list": {
        sectionTitle: "عرض المستحقات",
        paths: ["المستحقات", "عرض المستحقات"],
        tabs: [
            { label: "عرض المستحقات", path: "/allowances/list" },
            { label: "إضافة مستحق", path: "/allowances/add" },
        ],
    },
    "/allowances/add": {
        sectionTitle: "إضافة مستحق",
        paths: ["المستحقات", "إضافة مستحق"],
        tabs: [
            { label: "عرض المستحقات", path: "/allowances/list" },
            { label: "إضافة مستحق", path: "/allowances/add" },
        ],
    },
    "/allowances/edit/:id": {
        sectionTitle: "تعديل مستحق",
        paths: ["المستحقات", "عرض المستحقات", "تعديل مستحق"],
        tabs: [
            { label: "عرض المستحقات", path: "/allowances/list" },
            { label: "عرض المستحق", path: "/allowances/view/:id" },
            { label: "تعديل المستحق", path: "/allowances/edit/:id" },
            { label: "إضافة مستحق", path: "/allowances/add" },
        ],
    },
    "/allowances/view/:id": {
        sectionTitle: "عرض المستحق",
        paths: ["المستحقات", "عرض المستحقات", "عرض المستحق"],
        tabs: [
            { label: "عرض المستحقات", path: "/allowances/list" },
            { label: "عرض المستحق", path: "/allowances/view/:id" },
            { label: "تعديل المستحق", path: "/allowances/edit/:id" },
            { label: "إضافة مستحق", path: "/allowances/add" },
        ],
    },
    // ================== loan ==================
    "/loans": {
        sectionTitle: " عرض القروض والسلف",
        paths: ["القروض", "عرض القروض"],
        tabs: [
            { label: "إضافة قرض شخصي", path: "/loans/create-personal" },
            { label: "عرض القروض", path: "/loans" },
            { label: "اضافة سلفه", path: "/loans/create-advanced" },

        ],
    },
    "/loans/create-personal": {
        sectionTitle: "إضافة قرض شخصي",
        paths: ["القروض", "إضافة قرض شخصي"],
        tabs: [
            { label: "إضافة قرض شخصي", path: "/loans/create-personal" },
            { label: "عرض القروض", path: "/loans" },
            { label: "اضافة سلفه", path: "/loans/create-advanced" },
        ],
    },
    "/loans/create-advanced": {
        sectionTitle: "اضافة سلفه",
        paths: ["القروض", "اضافة سلفه"],
        tabs: [
            { label: "إضافة قرض شخصي", path: "/loans/create-personal" },
            { label: "عرض القروض", path: "/loans" },
            { label: "اضافة سلفه", path: "/loans/create-advanced" },
        ],
    },
    "/loans/view/:id": {
        sectionTitle: "عرض القرض الخاص",
        paths: ["القروض", "عرض القروض", "عرض القرض الخاص"],
        tabs: [
            { label: "إضافة قرض شخصي", path: "/loans/create-personal" },
            { label: "عرض القروض", path: "/loans" },
            { label: "اضافة سلفه", path: "/loans/create-advanced" },
        ],
    },


    // ================== procedure ==================

    "/procedures/classes": {
        sectionTitle: "إدارة فئات الموظفين",
        paths: ["الإجراءات", "فئات الموظفين"],
        tabs: [
            { label: "فئات الموظفين", path: "/procedures/classes" },
            { label: "وظائف العمل", path: "/procedures/job-titles" },
            { label: "المؤهلات الوظيفية", path: "/procedures/academic-qualification" },
            { label: "المعلومات و الاحصاءات", path: "/procedures/statistic"},
            { label: "عقود العمل", path: "/procedures/contracts"},


        ],

    },

    "/procedures/job-titles": {
        sectionTitle: "إدارة عناوين الوظائف",
        paths: ["الإجراءات", "وظائف العمل"],
        tabs: [
            { label: "فئات الموظفين", path: "/procedures/classes" },
            { label: "وظائف العمل", path: "/procedures/job-titles" },
            { label: "المؤهلات الوظيفية", path: "/procedures/academic-qualification" },
            {label: "المعلومات و الاحصاءات", path: "/procedures/statistic"},
            { label: "عقود العمل", path: "/procedures/contracts"},


        ],

    },
    "/procedures/academic-qualification": {
        sectionTitle: "إدارة المؤهلات الوظيفية",
        paths: ["الإجراءات", "المؤهلات الوظيفية"],
        tabs: [
            { label: "فئات الموظفين", path: "/procedures/classes" },
            { label: "وظائف العمل", path: "/procedures/job-titles" },
            { label: "المؤهلات الوظيفية", path: "/procedures/academic-qualification" },
            {label: "المعلومات و الاحصاءات", path: "/procedures/statistic"},
            { label: "عقود العمل", path: "/procedures/contracts"},

        ],

    },

    "/procedures/statistic": {
        sectionTitle: "المعلومات و الاحصاءات",
        paths: ["المعلومات و الاحصاءات"],
        tabs: [
            { label: "فئات الموظفين", path: "/procedures/classes" },
            { label: "وظائف العمل", path: "/procedures/job-titles" },
            { label: "المؤهلات الوظيفية", path: "/procedures/academic-qualification" },
            { label: "المعلومات و الاحصاءات", path: "/procedures/statistic"},
            { label: "عقود العمل", path: "/procedures/contracts"},

        ],
    },

    "/procedures/contracts": {
        sectionTitle: "عقود العمل",
        paths: ["عقود العمل"],
        tabs: [
            { label: "فئات الموظفين", path: "/procedures/classes" },
            { label: "وظائف العمل", path: "/procedures/job-titles" },
            { label: "المؤهلات الوظيفية", path: "/procedures/academic-qualification" },
            { label: "المعلومات و الاحصاءات", path: "/procedures/statistic"},
            { label: "عقود العمل", path: "/procedures/contracts"},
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
            { label: "ادوار المشرفين", path: "/admins/roles" },
            { label: "سجل النشاطات", path: "/admins/info/logs"},
            { label: "سجل الدخول", path: "/admins/info/logins"},

        ],
    },

    "/admins/add": {
        sectionTitle: "إضافة مشرف",
        paths: ["المشرفين","إضافة مشرف"],
        tabs: [
            { label: "عرض الشرفين", path: "/admins/list" },
            { label: "إضافة مشرف", path: "/admins/add" },
            { label: "ادوار المشرفين", path: "/admins/roles" },
            {label: "سجل النشاطات", path: "/admins/info/logs"},
            {label: "سجل الدخول", path: "/admins/info/logins"},
        ],
    },



    "/admins/roles": {
        sectionTitle: "إدارة ادوار المشرفين",
        paths: ["المشرفين", "اداور المشرفين"],
        tabs: [

            { label: "عرض الشرفين", path: "/admins/list" },
            { label: "إضافة مشرف", path: "/admins/add" },
            { label: "ادوار المشرفين", path: "/admins/roles" },
            {label: "سجل النشاطات", path: "/admins/info/logs"},
            {label: "سجل الدخول", path: "/admins/info/logins"},
        ],
    },

    "/admins/info/logs": {
        sectionTitle: "سجل النشاط",
        paths: ["المشرفين", "المعلومات" , "سجل النشاطات"],
        tabs: [
            { label: "عرض الشرفين", path: "/admins/list" },
            { label: "إضافة مشرف", path: "/admins/add" },
            { label: "ادوار المشرفين", path: "/admins/roles" },
            {label: "سجل النشاطات", path: "/admins/info/logs"},
            {label: "سجل الدخول", path: "/admins/info/logins"},
        ],
    },

    "/admins/info/logins": {
        sectionTitle: "تسجيلات الدخول",
        paths: ["المشرفين", "المعلومات" , "تسجيلات الدخول"],
        tabs: [
            { label: "عرض الشرفين", path: "/admins/list" },
            { label: "إضافة مشرف", path: "/admins/add" },
            { label: "ادوار المشرفين", path: "/admins/roles" },
            {label: "سجل النشاطات", path: "/admins/info/logs"},
            {label: "سجل الدخول", path: "/admins/info/logins"},

        ],
    },



    "/admins/list/view/:id": {
        sectionTitle: "إضافة مشرف",
        paths: ["المشرفين","إضافة مشرف"],
        tabs: [
            { label: "عرض الشرفين", path: "/admins/list" },
            { label: "إضافة مشرف", path: "/admins/add" },
        ],
    },


      // ================== penalties ==================
        "/penalties/unverified": {
        sectionTitle: "عرض العقوبات المطوية",
        paths: ["العقوبات","عرض العقوبات"],
        tabs: [
            { label: "عرض العقوبات", path: "/penalties/unverified" },
            { label: "العقوبات المؤكدة",path:"/penalties/verified" },
            { label: "العقوبات المطوية", path:"/penalties/pleated" },
        ],
    },

    "/penalties/verified": {
        sectionTitle: "عرض العقوبات المطوية",
        paths: ["العقوبات","العقوبات المؤكدة"],
        tabs: [
            { label: "عرض العقوبات", path: "/penalties/unverified" },
            { label: "العقوبات المؤكدة",path:"/penalties/verified" },
            { label: "العقوبات المطوية", path:"/penalties/pleated" },
        ],
    },

    "/penalties/pleated": {
        sectionTitle: "عرض العقوبات المطوية",
        paths: ["العقوبات","العقوبات المطوية"],
        tabs: [
            { label: "عرض العقوبات", path: "/penalties/unverified" },
            { label: "العقوبات المؤكدة",path:"/penalties/verified" },
            { label: "العقوبات المطوية", path:"/penalties/pleated" },
        ],
    },



    // ======================= profile =======================

    "/profile":{
        sectionTitle: "معلومات الملف الشخصي",
        paths: ['الملف الشخصي'],
        tabs: []
    }



    // "/penalties/add": {
    //     sectionTitle: "إضافة عقوبة",
    //     paths: ["العقوبات","إضافة عقوبة"],
    //     tabs: [
    //         { label: "عرض العقوبات", path: "/penalties/list" },
    //         { label: "إضافة عقوبة", path: "/penalties/add" },
    //     ],
    // },

};



export default topbarConfig;
