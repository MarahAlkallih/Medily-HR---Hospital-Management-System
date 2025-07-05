# 🏥 Medily HR - Hospital Management System

**Medily HR** is a Human Resources Management System tailored for hospitals and healthcare institutions. It aims to streamline the management of employees, deductions, allowances, salaries, and job classifications in a professional and intuitive way.

---

## 📦 Features

- Employee Management (Add, Edit, Delete, View)
- Deductions and Allowances Management
- Job Titles, Classes, and Qualifications Management
- Automatic Salary Calculation based on class, job title, and qualification
- Login Page and User Role-Based Access
- Admin Dashboard

---

## 🛠️ Requirements

### Prerequisites:
- Node.js >= 18.x
- npm or yarn
- Database (PostgreSQL or MySQL depending on your API)
- Back-End API must be up and running

### Main Libraries Used:
- React.js
- Redux Toolkit
- React Router
- Axios
- MUI (or Bootstrap if used)
- Toastify

---

## ⚙️ Installation Steps

```bash
# 1. Clone the repository
git clone https://github.com/username/medily-hr.git

# 2. Navigate into the project directory
cd medily-hr

# 3. Install dependencies
npm install

# 4. Set up environment variables
# Create a .env file with the following content:
REACT_APP_API_BASE_URL=http://localhost:3000/api

# 5. Run the development server
npm start
