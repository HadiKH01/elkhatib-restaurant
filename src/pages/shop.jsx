import { useState, useEffect } from "react";
import { database } from "../utils/firebase";
import { collection, deleteDoc, getDocs, doc } from "firebase/firestore";
import MenuShop from "../components/menu-card-shop/menu-card-shop";


function Shop(){
    const [items, setItems] = useState([]);
    const getData = async () =>{
        try{
            const snapshot = await getDocs(collection(database, "database"));
            const itemArray = [];

            snapshot.forEach((doc) =>{
                itemArray.push({
                    id: doc.id,
                    ...doc.data()
                })
            })
            setItems(itemArray);

        }
        catch(error){
            console.error("Error Found!!");
        }
    }
    useEffect(()=>{
        getData();
    },[])


    const handleDeleteShopItem = async (itemId, index) =>{
        try{
            await deleteDoc(doc(database, "database", itemId))
            const shopItem = [...items];
            shopItem.splice(index, 1)
            setItems(shopItem);
        }
        catch(error){
            console.error("Error Found!!!!");
        }
        
    }
    return(
        <div>
            <div className="shop">
                {items.length === 0 ? (<p className="shop-not-found">No Items Found!!!</p>) : (<div className="shop-content">
                    {items.map((item, index) =>{
                        return(
                            <MenuShop key={index} deleteFn={() => handleDeleteShopItem(item.id, index)} image={item.imageUrl} name={item.itemName} description={item.itemDescription} price={item.itemPrice} />
                        )
                        

                    })}
                </div>)}
            </div>
        </div>
    )
  
}
export default Shop;