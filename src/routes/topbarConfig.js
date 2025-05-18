// routes/topbarConfig.js
const topbarConfig = {
    "/": {
        sectionTitle: "إضافة موظف",
        paths: ["الموظفين", "إضافة موظف"],
        tabs: [
            { label: "عرض الموظفين", path: "/employees/list" },
            { label: "إضافة موظف", path: "/employees/add" },
        ],
    },
    "/decisions/list": {
        sectionTitle: "عرض القرارات",
        paths: ["القرارات", "عرض القرارات"],
        tabs: [
            { label: "عرض القرارات", path: "/decisions/list" },
            { label: "إضافة قرار", path: "/decisions/add" },
        ],
    },

};

export default topbarConfig;
