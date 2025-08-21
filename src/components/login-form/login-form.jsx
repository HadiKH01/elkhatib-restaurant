import {useNavigate} from "react-router";
import { useEffect, useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../utils/firebase";
import { useContext } from "react";
import { MainContext } from "../../utils/context";
import { onAuthStateChanged } from "firebase/auth";


function LoginForm(){
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [user, setUser] = useState(null);
    

    const handleLogIn = async (e) =>{
        e.preventDefault();
        
        const user = await createUserWithEmailAndPassword(auth, email, password);
        console.log(user);
        if(user.success){
            navigate("/");
        }
      
    }
    useEffect(() =>{
        const unlogined = onAuthStateChanged (auth, (currentUser)=>{
            setUser(currentUser);
        })
    })

    return(
        <div className="login-form">
            <div className="login-from-content">
                <form onSubmit={handleLogIn} className="login-form-content__input">
                    <h1 className="login-form__title">Log into your account</h1>
                    <div className="email-form">
                        <span className="email-form__title">Email</span>
                        <input value={email} onChange={(e) => setEmail(e.target.value)} className="email-form__input" type="text" placeholder="Enter Your Email"></input>
                    </div>
                    <div className="password-form">
                        <span className="password-form__title">Password</span>
                        <input value={password} onChange={(e) => setPassword(e.target.value)} className="password-form__input" type="password" placeholder="Enter Your Password" />
                    </div>
                    <button className="login-form-content__btn" onClick={() => navigate("/")}>Login</button>
                </form>
            </div>
            <span className="login-form__bottom" onClick={() => navigate("/registerForm")}>Don't have an account? Register</span>
        </div>
    )
}
export default LoginForm;