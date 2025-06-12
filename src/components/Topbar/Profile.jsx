import React, {useEffect, useRef, useState} from 'react';
import profile from '../../assets/topbar/Male User.svg';
import { IoChevronDown, IoChevronUp } from "react-icons/io5";
import './Profile.css';

const Profile = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isAnimating, setIsAnimating] = useState(false);
    const menuRef = useRef(null);


    const toggleMenu = () => {
        if (isVisible) {
            setIsAnimating(true);

            setTimeout(() => {
                setIsVisible(false);
                setIsAnimating(false);
            }, 300);
        } else {

            setIsVisible(true);
        }
    };

    useEffect(() => {
        const handleClickOutside =(event)=>{
            if (menuRef.current && !menuRef.current.contains(event.target)){
                if (isVisible) {
                    setIsAnimating(true);

                    setTimeout(() => {
                        setIsVisible(false);
                        setIsAnimating(false);
                    }, 300);
                }
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        }
    },[isVisible])

    return (
        <div className="profile-wrapper" ref={menuRef}>
            <div className="profile-container" onClick={toggleMenu}>
                <div className="profile-img">
                    <img src={profile} alt="profile" />
                </div>
                <div className="profile-info">
                    <span>اسم المستخدم</span>
                    <span className="arrow-icon">    {isVisible ?
                        <IoChevronUp style={{
                        color:"white",
                        width:"25px",
                        height:"25px"
                    }} className="icon" /> :
                        <IoChevronDown style={{
                            color:"white",
                            width:"25px",
                            height:"25px"
                        }} className="icon" />}</span>
                </div>
            </div>

            {(isVisible || isAnimating) && (
                <div className={`dropdown-menu ${isVisible ? 'open' : 'closed'}`}>
                    <button>الإعدادات</button>
                    <button>تسجيل الخروج</button>
                </div>
            )}
        </div>
    );
};

export default Profile;
