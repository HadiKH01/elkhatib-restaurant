import useWindowSize from "../../utils/useWindowsSize";


function ItemCard({image, name, description, price}){
    const {width} = useWindowSize();
    return(
        <div>
            <div className={width < 800 ? `mobile-item-card`: "item-card"}>
                <div className="item-card-content">
                    <img src={image} alt="Food Photo" className="item-card-content__image" />
                    <div className="item-card-content--sentences">
                        <h1 className="item-card-content__title">{name}    <span className="item-card-content__title--price">${price}</span></h1>
                        <p className="item-card-content__description">{description}</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default ItemCard;