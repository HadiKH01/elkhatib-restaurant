import {useNavigate} from "react-router";
import { useState } from "react";
import { auth } from "../../utils/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import "./register.scss";

function RegisterForm(){
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);

    const handleRegister = async (e) =>{
        e.preventDefault()
        const newUser = await createUserWithEmailAndPassword(auth, email, password);
        console.log(newUser);
        if(newUser.success){
            navigate("/");
        }
        else{
            setError(getFrontendErrorMessage(newUser.error));
        }
    
    }
    return(
        <div className="register-form">
            <div className="register-from-content">
                <form onSubmit={handleRegister} className="register-form-content__input">
                    <h1 className="register-form__title">Create an account</h1>
                    <div className="username-form">
                        <span className="register-form__title">Username</span>
                        <input className="register-form__input" type="text" placeholder="Enter Your Username"></input>
                    </div>
                    <div className="email-form">
                        <span className="email-form__title">Email</span>
                        <input value={email} onChange={(e) => setEmail(e.target.value)} className="email-form__input" type="text" placeholder="Enter Your Email"></input>
                    </div>
                    <div className="password-form">
                        <span className="password-form__title">Password</span>
                        <input value={password} onChange={(e) => setPassword(e.target.value)} className="password-form__input" type="password" placeholder="Enter Your Password" />
                    </div>
                    <button className="register-form-content__btn" onClick={() => navigate("/")}>Register</button>
                </form>
            </div>
            <span className="register-form__bottom" onClick={() => navigate("/loginForm")}>Already have an account? Login</span>
        </div>
    )
}
export default RegisterForm;