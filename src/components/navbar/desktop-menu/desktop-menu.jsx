import { Link } from "react-router";

import { useLocation } from "react-router";
import {useNavigate} from "react-router";
import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../../utils/firebase";
import { useContext } from "react";
import { MainContext } from "../../../utils/context";
import { isHomeSelected, isAboutSelected, isContactSelected, isMenuSelected, isShopSelected } from "../../../utils/path";
import { signOutUser } from "../../../utils/firebaseFunctions";


function DesktopMenu(){
    const loc = useLocation();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);

    useEffect(() =>{
        const unlogined = onAuthStateChanged (auth, (currentUser)=>{
            setUser(currentUser);
        })
    })


    return(
        <div className="navbar-right-side">
            <div className="navbar-right-side__links">
                <Link to="/" className={`navbar-right-side__links--link ${isHomeSelected(loc.pathname) && "navbar-right-side__links--link__selected"}`}>Home</Link>
                <Link to="/about" className={`navbar-right-side__links--link ${isAboutSelected(loc.pathname) && "navbar-right-side__links--link__selected"}`}>About</Link>
                <Link to="/menu" className={`navbar-right-side__links--link ${isMenuSelected(loc.pathname) && "navbar-right-side__links--link__selected"}`}>Menu</Link>
                <Link to="/shop" className={`navbar-right-side__links--link ${isShopSelected(loc.pathname) && "navbar-right-side__links--link__selected"}`}>Shop</Link>
                <Link to="/contact" className={`navbar-right-side__links--link ${isContactSelected(loc.pathname) && "navbar-right-side__links--link__selected"}`}>Contact</Link>
                {user ? <button className="navbar-right-side__links--btn" onClick={signOutUser}>SignOut</button>  : <button className="navbar-right-side__links--btn" onClick={() => navigate("/loginForm")}>Login</button>}
            </div>  
        </div>
    )
}
export default DesktopMenu;