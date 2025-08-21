import image0 from "../../public/welimage2.jpg";
import image1 from "../../public/welimage3.jpg";
import image2 from "../../public/welimage4.jpg";
import { useNavigate } from "react-router";
import useWindowSize from "../utils/useWindowsSize";


function About(){
    const images = [image0, image1, image2];
    const navigate = useNavigate();
    const {width} = useWindowSize();
    
    return(
        <div className={width < 800 ? `mobile-about` :"about"}>
            <div className={width < 800? `mobile-about-images` :"about-images"}>
                <img src={images[0]} className={width < 800 ? `mobile-about-images-image` :"about-images__image"} />
                <img  src={images[1]} className={width < 800 ? `mobile-about-images-image` :"about-images__image"} />
                <img src={images[2]} className={width < 800 ? `mobile-about-images-image` :"about-images__image"} />
                {width < 800 ? "" : <img src={images[0]} className={width < 800 ? `mobile-about-images-image` :"about-images__image"} />}
            </div>
            <div className={ width < 800 ? `mobile-about-content` :"about-content"}>
                <span className={width < 800 ? `mobile-about-content__title` :"about-content__title"}>Welcome to <span className="about-content__title--span">Elkhatib Restaurant</span></span>
                <p className={width < 800 ? `mobile-about-content__description` : "about-content__description"}>Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos erat ipsum et lorem et sit, sed stet lorem sit.Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet</p>
                <button className="about-content__btn" onClick={() => navigate("/contact")}>Contact Us</button>
            </div>
        </div>
    )
}
export default About;