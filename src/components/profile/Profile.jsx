import React, { useState, useEffect, useRef } from 'react';
import { IoChevronDown, IoLogOutOutline } from "react-icons/io5";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import './Profile.css';
import profile from '../../assets/topbar/Male User.svg';
import ConfirmModal from '../global/ConfirmModal.jsx';
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../../features/auth/AuthSlice.js";
import { setToken } from "../../app/Api.js";
import AdminDetailsPopup from "./AdminDetailsPopup.jsx";
import { createPortal } from "react-dom";

const Profile = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const [showDetails, setShowDetails] = useState(false);
    const anchorRef = useRef(null);
    const wrapperRef = useRef(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { username } = useSelector((state) => state.auth);

    const [menuPosition, setMenuPosition] = useState({ top: 0, left: 0 });

    const toggleMenu = () => {
        if (anchorRef.current) {
            const rect = anchorRef.current.getBoundingClientRect();
            setMenuPosition({
                top: rect.bottom + window.scrollY,
                left: rect.left + window.scrollX
            });
        }
        setMenuOpen(prev => !prev);
    };

    const handleLogoutClick = () => {
        setShowConfirm(true);
        setMenuOpen(false);
    };

    const handleAccountClick = () => {
        setShowDetails(true);
        setMenuOpen(false);
    };

    const confirmLogout = () => {
        setShowConfirm(false);
        dispatch(logout());
        setToken(null);
        navigate('/login');
    };

    const cancelLogout = () => setShowConfirm(false);

    useEffect(() => {
        const handleClickOutside = (e) => {
            const clickedInsideWrapper = wrapperRef.current?.contains(e.target);
            const clickedInsideMenu = document.querySelector(".dropdown-menu")?.contains(e.target);
            const clickedInsidePopup = document.querySelector(".admin-modal-overlay")?.contains(e.target);

            if (!clickedInsideWrapper && !clickedInsideMenu && !clickedInsidePopup) {
                setMenuOpen(false);
                setShowDetails(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);


    return (
        <div className="profile-wrapper" ref={wrapperRef}>
            <div className="profile-container" onClick={toggleMenu} ref={anchorRef}>
                <img src={profile} alt="profile" className="profile-img" />
                <div className="profile-details">
                    <span className="username">{username}</span>
                    <span className={`arrow-icon ${menuOpen ? 'rotate' : ''}`}>
                        <IoChevronDown />
                    </span>
                </div>
            </div>

            {/* القائمة المنبثقة باستخدام Portal */}
            {menuOpen && createPortal(
                <div
                    className="dropdown-menu"
                    style={{
                        position: 'absolute',
                        top: `${menuPosition.top}px`,
                        left: `${menuPosition.left}px`,
                        zIndex: 2000
                    }}
                >
                    <button className="menu-item" onClick={handleAccountClick}>
                        <AccountCircleIcon className="icon" />
                        الملف الشخصي
                    </button>
                    <button className="menu-item logout" onClick={handleLogoutClick}>
                        <IoLogOutOutline className="icon" />
                        تسجيل الخروج
                    </button>
                </div>,
                document.body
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
