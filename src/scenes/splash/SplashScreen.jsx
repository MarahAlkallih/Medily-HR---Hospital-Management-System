import React, { useEffect, useState } from "react";
import "./splash.css";
import logo from "../../assets/sidebar/medly.svg";

const SplashScreen = ({ onFinish }) => {
    const [showNetworkMessage, setShowNetworkMessage] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            onFinish();
        }, 3000);

        const delayMessage = setTimeout(() => {
            setShowNetworkMessage(true);
        }, 5000);

        return () => {
            clearTimeout(timer);
            clearTimeout(delayMessage);
        };
    }, [onFinish]);

    const handleRetry = () => {
        window.location.reload();
    };

    return (
        <div className="splash-container">
            <div className="splash-content">
                <img src={logo} alt="logo" className="splash-logo" />
                <div className="splash-text">جاري تحميل النظام...</div>
                <div className="dots-loader">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                {showNetworkMessage && (
                    <div className="splash-warning">
                        <div>قد يكون هناك مشكلة في الاتصال... تحقق من الشبكة</div>
                        <button className="retry-button" onClick={handleRetry}>إعادة المحاولة</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SplashScreen;
