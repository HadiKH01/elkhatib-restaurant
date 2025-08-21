import homeImage from "../../public/homeimage1.png";
import useWindowSize from "../utils/useWindowsSize";
import { useNavigate } from "react-router";
import CardCards from "../components/home-cards/card-cards";
import ItemCard from "../components/home-cards/item-card"; // Add this import
import { useState, useEffect } from "react";

function Home(){
    const {width} = useWindowSize();
    const navigate = useNavigate();
    const [items, setItems] = useState([]);

    useEffect(() => {
        const getData = async () => {
            try {
                const res = await fetch('/api/Restaurant/items');
                const data = await res.json();
                console.log(data); // Add this line
                setItems(data);
            } catch (error) {
                console.error('Error:', error);
            }
        }
        getData();
    }, [])

    return(
        <>
            <div className={ width < 800  ? `mobile-home`:"home"}>
                <div className="home-left-side">
                    <span className={width < 800 ? `mobile-home-left-side__title`:"home-left-side__title"}>Enjoy Our <span className="home-left-side__title--span">Delicious Meal</span></span>
                    <p className={width < 800 ? `mobile-home-left-side__description` :"home-left-side__description"}>Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet</p>
                    <button className={width < 800 ? `mobile-home-left-side__btn` : "home-left-side__btn"} onClick={() => navigate("/menu")}>Book an Order</button>
                </div>
                <div className="home-right-side">
                    <img src={homeImage} className={width < 800 ? `mobile-home-right-side__image` :"home-right-side__image"} />
                </div>
            </div>
            <div className="home-cards">
                <h1 className="cards-title">Our Services</h1>
                <div className={width < 800 ? `mobile-card-cards` :"card-cards"}>
                    <CardCards title="Master Chefs" description="Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam" />
                    <CardCards title="Quality Food" description="Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam" />
                    <CardCards title="Online Order" description="Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam" />
                    <CardCards title="24/7 Service" description="Diam elitr kasd sed at elitr sed ipsum justo dolor sed clita amet diam" />
                </div>
                <div><h1 className="item-card-title">Popular Items</h1></div>
                {items && items.length > 0 ? 
                    <div className="home-cards-popular-items">
                        {items.slice(0, 8).map((item, index) => {
                            return(
                                        <ItemCard 
                                        key={index} 
                                        image={item.imageUrl} 
                                        name={item.itemName} 
                                        description={item.itemDescription} 
                                        price={item.itemPrice} 
                                        />
                                    
                            )
                        })}
                    </div> 
                    : <p>Data is loading....</p>
                }
            </div>
        </>
    ) 
}
export default Home;