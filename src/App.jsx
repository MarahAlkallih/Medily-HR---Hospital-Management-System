import * as React from 'react'
import './App.css'
import SplashScreen from "./scenes/splash/SplashScreen.jsx"
import Layout from "./layout/Layout.jsx";
import Login from "./scenes/login/Login.jsx"
import {useDispatch, useSelector} from "react-redux";
import {useEffect} from "react";
import {checkAuth} from "./features/auth/AuthSlice.js";
function App() {
    const [splash, setSplash] = React.useState(true);
    const [showConnectionMessage, setShowConnectionMessage] = React.useState(false);

    const dispatch = useDispatch();
    const { isAuthenticated, loading } = useSelector((state) => state.auth);

    useEffect(() => {
        dispatch(checkAuth());

        const timer = setTimeout(() => {
            setShowConnectionMessage(true);
        }, 3000);

        return () => clearTimeout(timer);
    }, [dispatch]);

    if (loading) {
        return (
            <SplashScreen onFinish={() => setSplash(false)}>
                {showConnectionMessage && (
                    <div style={{ color: "white", marginTop: "20px", fontSize: "1.2rem" }}>
                        جارٍ التحقق من الاتصال...
                    </div>
                )}
            </SplashScreen>
        );
    }

    return isAuthenticated ? <Layout /> : <Login />;
}



export default App
