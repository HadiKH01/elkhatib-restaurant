import { Link } from "react-router";
import {useNavigate} from "react-router";

function MobileMneu({closeFn}){
    const navigate = useNavigate();
    return(
        <div className="mobile-menu">
            <div className="mobile-menu-content">
                <Link to="/" onClick={closeFn} className="mobile-menu-content__link">Home</Link>
                <Link to="/about" onClick={closeFn} className="mobile-menu-content__link">About</Link>
                <Link to="/menu" onClick={closeFn} className="mobile-menu-content__link">Menu</Link>
                <Link to="/shop" onClick={closeFn} className="mobile-menu-content__link">Shop</Link>
                <Link to="/contact" onClick={closeFn} className="mobile-menu-content__link">Contact</Link>
                <div className="btn-div"><button className="mobile-menu-content--btn" onClick={closeFn} onSubmit={() => navigate("/loginForm")}>Login</button></div>
            </div>
        </div>
    )
}
export default MobileMneu;