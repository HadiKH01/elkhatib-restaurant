

import { useState, useEffect } from "react";
import MneuCard from "../components/menu-card/menu-card";
import { database } from "../utils/firebase";
import { addDoc, collection, doc, setDoc } from 'firebase/firestore';
import Shop from "./shop";

function Menu(){
    const [menuItems, setMenuItems] = useState([]);
    useEffect(() =>{
        const storeData = async () =>{
            try{
                const res = await fetch('/api/Restaurant/items');
                const data = await res.json();
                console.log(data);
                setMenuItems(data);
            }
            catch (error){
                console.error("error", error);
            }
        }
        storeData();
    },[]);

        
   const addItem = async (clickedItem) =>{
    try{
        const docRef = await addDoc(collection(database, "database"),{
            ...clickedItem,
        })
        handleDeleteItem();
    }
    catch(error){
        console.error("Error Found!!");
    }
   }
    const handleDeleteItem = (index) =>{
        const newItem = [...menuItems];
        newItem.splice(index, 1);
        setMenuItems(newItem);
    }

    return(
        <div>
           {menuItems && menuItems.length > 0 ? <div className="menu">
                <div className="menu-main-card">
                    {menuItems.slice(0, 42).map((menuItem, index) =>{
                        return(
                            <MneuCard delte={addItem} item={menuItem} key={index} image={menuItem.imageUrl} name={menuItem.itemName} description={menuItem.itemDescription} price={menuItem.itemPrice} />
                        )
                    })}
                </div>
            </div> : <div className="loading__data">data is loading...</div>}
        </div>
    )
}
export default Menu;