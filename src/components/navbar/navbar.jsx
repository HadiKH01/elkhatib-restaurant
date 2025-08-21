import useWindowSize from "../../utils/useWindowsSize";
import MobileMneu from "./mobile-menu/mobile-menu";
import DesktopMenu from "./desktop-menu/desktop-menu";
import { Link } from "react-router";
import { FaBurger } from "react-icons/fa6";
import { FiMenu } from "react-icons/fi";
import { FiX } from "react-icons/fi";
import { MdFoodBank } from "react-icons/md";
import { useState } from "react";


function Navbar(){
    const {width} = useWindowSize();
    const [isOpen, setIsOpen] = useState(false);
    const openMenu = () =>{
        setIsOpen(true);
    }
    const closeMenu = () =>{
        setIsOpen(false)
    }
    return(
        <div>
            <div className="navbar">
                <div className="navbar-left-side">
                    <Link to="/" className="navbar-left-side__logo">
                        <span className="navbar-left-side__logo"><FaBurger className="logo__icon"/> <b>Elkhatib Restaurant</b></span>
                    </Link>
                </div>
                <div className="navbar-right-side">
                    {
                        width < 800 ? isOpen ? <FiX onClick={closeMenu} className="navbar-right-side__icon"/> : <FiMenu onClick={openMenu} className="navbar-right-side__icon"/> : <DesktopMenu />
                    }
                </div>
                
            </div>
            {isOpen && <MobileMneu closeFn={closeMenu}/>}
        </div>
    )
}
export default Navbar;