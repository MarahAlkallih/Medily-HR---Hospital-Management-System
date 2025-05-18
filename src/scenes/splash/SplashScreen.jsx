import React, { useEffect } from "react";
import "./splash.css";
import logo from "../../assets/sidebar/medly.png";

const SplashScreen = ({ onFinish }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onFinish();
        }, 3000);
        return () => clearTimeout(timer);
    }, [onFinish]);

    return (
        <div className="splash-screen">
            <img src={logo} alt="logo" className="animated-logo"/>
            <div className="dots-loader">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    );
};

export default SplashScreen;
