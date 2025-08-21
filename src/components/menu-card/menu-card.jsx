import { useNavigate } from "react-router";;
import useWindowSize from "../../utils/useWindowsSize";
import { useEffect, useState, useRef } from "react";
import { useContext } from "react";
import { MainContext } from "../../utils/context";


function MneuCard({image, name, description, price, delte, item, index}){
    const navigate = useNavigate();
    const {width} = useWindowSize();
    const {user} = useContext(MainContext);
    return(
        <div className={width < 800 ? `mobile-menu-card` :"menu-card"}>
            <div className="menu-card-content">
                <div className="image-center">
                    <img src={image} alt="Food Photo" className="menu-card-contnet__image" />
                </div>
                <div className="menu-card-contnet--sentences">
                    <h1 className="menu-card-contnet__title">{name}  <span className="menu-card-contnet__title--price">${price}</span></h1>
                    <p className="menu-card-contnet__description">{description}</p>
                    <div className="menu-card-content-btn--div">
                        {user ? <button className="menu-card-content-btn" onClick={() => delte(item, index)} >Order It</button> : <button className="menu-card-content-btn" onClick={() => navigate("/loginForm")} >Order It</button>}
                        
                    </div>
                </div>
            </div>
        </div>
    )
}
export default MneuCard;