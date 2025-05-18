import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import "./login.css"
import React, { useState } from "react";
import logo from "../../assets/sidebar/medly.png";
import company from "../../assets/sidebar/Company-pana 1.svg"

const Login = () => {
    const [form, setForm] = useState({
        username: "",
        password: "",
    });

    const handleChange =(e)=>{
        setForm({...form, [e.target.name]: e.target.value});
    }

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
                        <input onChange={handleChange} value={form.username} name="username" autoComplete="username"/>
                    </div>
                </div>


                <div className="login-button">
                    <button className={"submit"}>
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
