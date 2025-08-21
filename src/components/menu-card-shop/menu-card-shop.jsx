import useWindowSize from "../../utils/useWindowsSize";


function MenuShop({image, name, description, price, delte, item, index, deleteFn}){
    const {width} = useWindowSize();


    return(
        <div className={width < 800 ? `mobile-menu-card-shop` :"menu-card-shop"}>
            <div className="menu-card-shop-content">
                <div className="image-center">
                    <img src={image} alt="Food Photo" className="menu-card-shop-contnet__image" />
                </div>
                <div className="menu-card-shop-contnet--sentences">
                    <h1 className="menu-card-shop-contnet__title">{name}  <span className="menu-card-shop-contnet__title--price">${price}</span></h1>
                    <p className="menu-card-shop-contnet__description">{description}</p>
                    <div className="menu-card-shop-content-btn--div"><button className="menu-card-shop-content-btn" onClick={deleteFn} >Delete Order</button></div>
                </div>
            </div>
        </div>
    )
}
export default MenuShop;