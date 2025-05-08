import * as React from 'react'
import './App.css'
import Login from './scenes/login/Login.jsx'
import SplashScreen from "./scenes/splash/SplashScreen.jsx";
function App() {

  const [splash, setSplash] = React.useState(true);

  return splash?(
      <SplashScreen onFinish={()=>setSplash(false)} />
  ):( <Login/>)
}

export default App
