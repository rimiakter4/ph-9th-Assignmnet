import React, { useEffect } from 'react';
import { useState } from 'react';
import { createContext } from 'react';
import app from '../Firebase/Firebase.config';
export const AuthContext = createContext();
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
const auth = getAuth(app);
const Provider = ({children}) => {
    const [user,setUser]=useState(null);
    console.log(setUser)
    const createUser=(email,password)=>{

        return createUserWithEmailAndPassword(auth,email,password)
    }

const logout=()=>{
    return signOut(auth);
}

const signin=(email,password)=>{
    return signInWithEmailAndPassword(auth,email,password)
}


    useEffect(()=>{
        
const unsubcribe=onAuthStateChanged(auth,(currentuser)=>{
    setUser(currentuser)
});
return()=>{
unsubcribe()
}
    },[])
    const authData={user,setUser,createUser,logout, signin}
    return <AuthContext.Provider value={authData}>{children}
 </AuthContext.Provider>;
};

export default Provider;