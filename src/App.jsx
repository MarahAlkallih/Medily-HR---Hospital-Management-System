import React, {useEffect, useState} from 'react';
import './App.css';
import {Navigate, Route, Routes} from "react-router-dom";
import {useDispatch, useSelector} from "react-redux";
import {checkAuth} from "./features/auth/AuthSlice.js";
import SplashScreen from "./scenes/splash/SplashScreen.jsx";
import Layout from "./layout/Layout.jsx";
import Login from "./scenes/login/Login.jsx";
import ProtectedRoute from "./components/ProtectedRouter.jsx";
import AddEmployee from "./scenes/employee-management/AddEmployee.jsx";
import DisplayEmployees from "./scenes/employee-management/DisplayEmployees.jsx";
import DisplayDeductions from "./scenes/deduction/DisplayDeductions.jsx";
import DisplayRights from "./scenes/rights/DisplayRights.jsx";
import AddAdmins from "./scenes/Admins/addAdmin/AddAdmins.jsx";
import ViewAdmins from "./scenes/Admins/view/ViewAdmins.jsx";
import DisplayDetails from './scenes/employee-management/DisplayEmployeeDetails.jsx';
import EditEmployee from './scenes/employee-management/EditEmployee.jsx';
import JobTitlesPage from './scenes/procedures/jobTitles-mangement/JobTitlesPage.jsx'
import {ToastContainer} from "react-toastify";
import QualificationsPage from "./scenes/procedures/qualifications/QualificationsPage.jsx";
import ClassesPage from "./scenes/procedures/classes/ClassesPage.jsx";
import RolesPage from "./scenes/procedures/roles/RolesPage.jsx";

import SalaryModView from "./scenes/salaryMod/salary-mod-view/SalaryModView.jsx";
import AddSalaryMod from "./scenes/salaryMod/add-salary-mod/AddSalaryMod.jsx";
import EditSalaryMod from "./scenes/salaryMod/edit-salary-mod/EditSalaryMod.jsx";
import SalaryList from "./scenes/salary/salary-list/SalaryList.jsx";
import SalaryDetails from "./scenes/salary/salary-details/SalaryDetails.jsx"
import SalaryCalculation from "./scenes/salary/salary-calculation/SalaryCalculation.jsx";
import EmployeeSalaryCalculation from "./scenes/salary/EmployeeSalaryCalculation.jsx";
import Loan from "./scenes/loan/Loan.jsx";
import '@fortawesome/fontawesome-free/css/all.min.css';
import CreatePersonalLoanPage from "./scenes/loan/personal-loan/PersonalLoanModal.jsx";
import CreateAdvancedLoanPage from "./scenes/loan/advanced-loan/CreateAdvancedLoan.jsx";
import GetLoan from "./scenes/loan/one-loan/getLoan.jsx";
import {OneAdmin} from './scenes/Admins/manage/OneAdmin.jsx';
import Statistic from "./scenes/info/statistics/Statistic.jsx";
import AuthLogs from "./scenes/info/logins/AuthLogs.jsx";
import Logs from "./scenes/info/InfoLogs/Logs.jsx";
import ProfilePage from "./scenes/profile-page/ProfilePage.jsx";

import {getDefaultRoute} from './components/utils/app/defaultRoute.js';
import UnverifiedPenalties from "./scenes/penalties/unverified/UnverifiedPenalties.jsx";
import VerifiedPenalties from "./scenes/penalties/verified/VerifiedPenalties.jsx";
import PleatedPenalties from "./scenes/penalties/pleated/PleatedPenalties.jsx";
import AddPenPage from "./scenes/employee-management/penalty/AddPenModal.jsx";
import AddPenalty from "./scenes/employee-management/penalty/addPenaleties/AddPenalty.jsx";
import EditPenalty from "./scenes/employee-management/penalty/editPenaleties/EditPenalty.jsx";
import ContractsPage from './scenes/procedures/contracts/ContractPage.jsx';

function App() {
    const [splash, setSplash] = useState(true);
    const [showConnectionMessage, setShowConnectionMessage] = useState(false);
    const [isAuthChecked, setIsAuthChecked] = useState(false);
    const dispatch = useDispatch();


    const { loading, role, permissions, isAuthenticated } = useSelector((state) => state.auth);

    useEffect(() => {
        const initializeApp = async () => {
            try {
                await dispatch(checkAuth()).unwrap();
            } catch (error) {
                console.error("فشل في التحقق من المصادقة:", error);
            } finally {
                setIsAuthChecked(true);
                setSplash(false);
            }
        };

        initializeApp();

        const timer = setTimeout(() => {
            setShowConnectionMessage(true);
        }, 3000);

        return () => clearTimeout(timer);
    }, []);


    const user = {
        role,
        permission: permissions
    };



    if (loading || splash || !isAuthChecked) {
        return (
            <SplashScreen onFinish={() => setSplash(false)}>
                {showConnectionMessage && (
                    <div style={{color: "white", marginTop: "20px", fontSize: "1.2rem"}}>
                        جارٍ التحقق من الاتصال...
                    </div>
                )}
            </SplashScreen>
        );
    }

    return (
        <>
            <Routes>
                <Route path="/login" element={<Login/>}/>

                <Route path="/" element={<ProtectedRoute><Layout/></ProtectedRoute>}>
                    {/* employees */}
                    <Route path="employees">
                        <Route index element={<Navigate to="list"/>}/>
                        <Route path="list" element={<DisplayEmployees/>}/>
                        <Route path="add" element={<AddEmployee/>}/>
                        <Route path=":id" element={<DisplayDetails/>}/>
                        <Route path=":id/add-pen" element={<AddPenalty />} />
                        <Route path=":id/penalety/:penId/edit" element={<EditPenalty />} />

                    </Route>

                    {/* salary */}
                    <Route path="salaries">
                        <Route index element={<Navigate to="list"/>}/>
                        <Route path="list" element={<SalaryList/>}/>
                        <Route path="add" element={<SalaryCalculation/>}/>
                        <Route path={"add/employee"} element={<EmployeeSalaryCalculation/>}/>
                        <Route path={"view/:id"} element={<SalaryDetails/>}/>
                    </Route>

                    <Route path="deductions">
                        <Route index element={<Navigate to="list"/>}/>
                        <Route path="list" element={<DisplayDeductions/>}/>
                        <Route path="add" element={<AddSalaryMod modType="deduction"/>}/>
                        <Route path="edit/:id" element={<EditSalaryMod modType="deduction"/>}/>
                        <Route path="view/:id" element={<SalaryModView modType="deduction"/>}/>
                    </Route>

                    <Route path="allowances">
                        <Route index element={<Navigate to="list"/>}/>
                        <Route path="list" element={<DisplayRights/>}/>
                        <Route path="add" element={<AddSalaryMod modType="allowance"/>}/>
                        <Route path="edit/:id" element={<EditSalaryMod modType="allowance"/>}/>
                        <Route path="view/:id" element={<SalaryModView modType="allowance"/>}/>
                    </Route>

                    {/* penalties */}

                    <Route path="penalties">
                        <Route index element={<Navigate to="unverified"/>}/>
                        <Route path={"unverified"} element={<UnverifiedPenalties/>} />
                        <Route path={"verified"} element={<VerifiedPenalties/>} />
                        <Route path={"pleated"} element={<PleatedPenalties/>} />
                        <Route path={"add"} element={<AddPenPage />} />

                    </Route>


                    {/* loans */}
                    <Route path="loans">
                        <Route index element={<Loan/>}/>
                        <Route path="create-personal" element={<CreatePersonalLoanPage/>}/>
                        <Route path="create-advanced" element={<CreateAdvancedLoanPage/>}/>
                        <Route path={"view/:id"} element={<GetLoan/>}/>
                    </Route>


                    {/* procedures */}

                    <Route path="procedures">
                        <Route index element={<Navigate to={"statistic"}/>} />
                        <Route path="job-titles" element={<JobTitlesPage/>} />
                        <Route path={"classes"} element={<ClassesPage/>} />
                        <Route path={"academic-qualification"} element={<QualificationsPage/>} />
                        <Route path={"statistic"} element={<Statistic/>} />
                        <Route path={'contracts'} element={<ContractsPage/>} />
                    </Route>

                    {/* admins */}
                    <Route path={"admins"}>
                        <Route index element={<Navigate to="list"/>}/>
                        <Route path="list" element={<ViewAdmins/>}/>
                        <Route path="add" element={<AddAdmins/>}/>
                        <Route path="roles" element={<RolesPage/>}/>
                        <Route path="list/view/:id" element={<OneAdmin/>}/>
                        <Route path={"info"}>
                            <Route path={"logs"} element={<Logs/>} />
                            <Route path={"logins"} element={<AuthLogs/>} />
                        </Route>
                    </Route>

                    {/* info */}


                    <Route
                        index
                        element={<Navigate to={getDefaultRoute(user)} replace />}
                    />

                    <Route path={'profile'} element={<ProfilePage/>}/>

                </Route>

                <Route path="*" element={<Navigate to="/login" replace/>}/>
            </Routes>

            <ToastContainer position="top-left"/>
        </>
    );
}

export default App;
