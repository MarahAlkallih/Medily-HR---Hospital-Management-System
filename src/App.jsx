import * as React from 'react'
import './App.css'
import SplashScreen from "./scenes/splash/SplashScreen.jsx"
import Layout from "./layout/Layout.jsx";
import {useDispatch, useSelector} from "react-redux";
import {useEffect} from "react";
function App() {

  const [splash, setSplash] = React.useState(true);
  const dispatch= useDispatch();
  const {user} = useSelector((state) => state.auth);

  useEffect(() => {

  },[
 user
  ])

  return splash?(
      <SplashScreen onFinish={()=>setSplash(false)} />): (
      <Layout/>
  );
}

export default App
