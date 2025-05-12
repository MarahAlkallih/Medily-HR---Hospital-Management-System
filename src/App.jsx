import * as React from 'react'
import './App.css'
import Login from './scenes/login/Login.jsx'
import SplashScreen from "./scenes/splash/SplashScreen.jsx"
import EmployeeManagement from './scenes/employee-management/employeemanagement.jsx'
import { Route, Routes } from "react-router-dom"
import ManageEmps from './scenes/employee-management/ManageEmps.jsx'
function App() {

  const [splash, setSplash] = React.useState(true);

  return  (
    <Routes>
      <Route path='/login' element={<Login/>}/>
      <Route path='/employee' element={<EmployeeManagement/>}>
      <Route path='manageEmp' element={<ManageEmps/>}/>
      </Route>
    </Routes>
  )
  // splash?(
  //     <SplashScreen onFinish={()=>setSplash(false)} />
  // ):
 
  // ( <Login/>)
}

export default App
