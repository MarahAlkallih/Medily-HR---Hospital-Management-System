import * as React from 'react'
import './App.css'
import SplashScreen from "./scenes/splash/SplashScreen.jsx"
import Layout from "./layout/Layout.jsx";
function App() {

  const [splash, setSplash] = React.useState(true);

  return splash?(<SplashScreen onFinish={()=>setSplash(false)} />): ( <Layout/>)
}

export default App
