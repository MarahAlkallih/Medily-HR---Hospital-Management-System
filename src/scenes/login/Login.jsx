import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import "./login.css"
import React, {useEffect, useState} from "react";
import logo from "../../assets/sidebar/medly.png";
import company from "../../assets/sidebar/Company-pana 1.svg"
import {useDispatch, useSelector} from "react-redux";
import {loginUser} from "../../features/auth/AuthSlice.js";
import {useNavigate} from "react-router-dom";

const Login = () => {
    const [form, setForm] = useState({
        username: "",
        password: "",
    });
    const {error , loading,token} = useSelector(state => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleChange =(e)=>{
        setForm({...form, [e.target.name]: e.target.value});
    }

    const handleSubmit =()=>{
        dispatch(loginUser(form));
    }

    useEffect(() => {
        if (token) {
            navigate("/");
        }
    }, [token, navigate]);


    return(
        <div className={"login-container"}>
            <div className={"form"}>
                <div className={"logo"}>
                    <img src={logo} height={"175px"} width={"275"} alt="logo"/>
                </div>
                <div className={"box"}>
                    <div className={"box-title"}>
                        <PersonOutlineIcon/>
                        <p>اسم المستخدم</p>

                    </div>
                    <div className={"box-field"}>
                        <input onChange={handleChange} value={form.username} name="username" autoComplete="username"/>
                    </div>
                </div>

                <div className={"box"}>
                    <div className={"box-title"}>
                        <LockOutlinedIcon/>
                        <p>كلمة السر</p>
                    </div>
                    <div className={"box-field"}>
                        <input onChange={handleChange} value={form.password} name="password" autoComplete="password"/>
                    </div>
                    <p className={"error-alert"} color={"red"}>{error}</p>
                </div>


                <div className="login-button">
                    <button onClick={handleSubmit} disabled={loading} className={"submit"}>
                        تسجيل الدخول
                    </button>
                </div>
                <div className={"rights"}>
                    <p>  2025  جميع حقوق النشر محفوظة </p>
                </div>


            </div>
            <div className={"view"}>
                <div>
                    <div className={"view-text"}>
                        <h2>
                            مرحبا بك
                            <br/>
                            في المنظومة الإدارية الجديدة
                        </h2>
                        <div className="view-image">
                            <img src={company} width={"500px"} height={"300px"}  alt={"photo"}/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
