import{
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,

} from "firebase/auth";
import {
    doc,
    setDoc,
    query,
    collection,
    where,
    getDocs,
    updateDoc,
    arrayUnion,
    onSnapshot,
    arrayRemove,
  } from 'firebase/firestore';
import { database } from "./firebase";

const auth = getAuth();


export const registerUser = async (user, email, password) =>{
    try{
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        
        await setDoc(doc(database, "users", user.uid),{
            username: username
        });
    }
    catch(error){
        console.error("Error Found!!");
    }
}

export const signUser = async (email, password) =>{
    try{
        await signInWithEmailAndPassword(auth, email, password)
    }
    catch(error){
        console.error("Error Found!!");
    }
}

export const signOutUser = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error Found!!!");
    }
  };
export const fetchUserData = async (user) => {
    try {
      const q = query(
        collection(database, 'users'),
        where('__name__', '==', user?.uid)
      );
      const doc = await getDocs(q);
  
      const data = doc.docs[0].data();
  
    } catch (error) {
        console.error("Error Found!!");
    }
  };
export const userData = async () =>{
  const user = auth.currentUser;
}