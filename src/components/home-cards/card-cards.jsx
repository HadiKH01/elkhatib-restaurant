

function CardCards({title, description}){
    return(
        <div>
             <div className="cards">
                <div className="cards-card">
                    <h1 className="cards-card__title">{title}</h1>
                    <p className="cards-card__description">{description}</p>
                </div>
            </div>
        </div>
       
    )
}
export default CardCards;