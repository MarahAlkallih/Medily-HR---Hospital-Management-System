import React, { useState, useEffect, useRef } from 'react';
import { IoChevronDown, IoChevronUp, IoLogOutOutline } from "react-icons/io5";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';

import './Profile.css';
import profile from '../../assets/topbar/Male User.svg';
import ConfirmModal from '../global/ConfirmModal.jsx';
import {useDispatch, useSelector} from "react-redux";
import {useNavigate} from "react-router-dom";
import {logout} from "../../features/auth/AuthSlice.js";
import {setToken} from "../../app/Api.js";
import AdminDetailsPopup from "./AdminDetailsPopup.jsx";

const Profile = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const wrapperRef = useRef(null);
    const {username , name , role } = useSelector((state) => state.auth)
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const toggleMenu = () => setMenuOpen(prev => !prev);
    const [showDetails, setShowDetails] = useState(false);
    const handleLogoutClick = () => {
        setShowConfirm(true);
        setMenuOpen(false);
    };

    const handleAccountClick = () =>{
        setMenuOpen(false);
        setShowDetails(true);

    }

    const confirmLogout = () => {
        setShowConfirm(false);
        dispatch(logout());
        setToken(null);
        navigate('/login');
    };

    const cancelLogout = () => setShowConfirm(false);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className="profile-wrapper" ref={wrapperRef}>
            <div className="profile-container" onClick={toggleMenu}>
                <img src={profile} alt="profile" className="profile-img" />
                <div className="profile-details">
                    <span className="username">{username}</span>
                    <span className={`arrow-icon ${menuOpen ? 'rotate' : ''}`}>
                        <IoChevronDown />
                    </span>
                </div>
            </div>

            {menuOpen && (
                <div className="dropdown-menu">
                    <button className="menu-item" onClick={handleAccountClick}>
                        <AccountCircleIcon className="icon" />
                        الملف الشخصي
                    </button>
                    <button className="menu-item logout" onClick={handleLogoutClick}>
                        <IoLogOutOutline className="icon" />
                        تسجيل الخروج
                    </button>
                </div>
            )}

            <ConfirmModal
                isOpen={showConfirm}
                title="تأكيد تسجيل الخروج"
                message="هل أنت متأكد أنك تريد تسجيل الخروج؟"
                onCancel={cancelLogout}
                onConfirm={confirmLogout}
            />
            {showDetails && (
                <AdminDetailsPopup onClose={() => setShowDetails(false)} />
            )}
        </div>
    );
};

export default Profile;
