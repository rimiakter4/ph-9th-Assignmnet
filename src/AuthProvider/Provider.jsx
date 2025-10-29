import React, { useEffect } from 'react';
import { useState } from 'react';
import { createContext } from 'react';
import app from '../Firebase/Firebase.config';
export const AuthContext = createContext();
import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";

const auth = getAuth(app);
const Provider = ({children}) => {
    const [user,setUser]=useState(null);
    const [loading,setLoading]=useState(true)
    const provider = new GoogleAuthProvider();
    console.log(setUser)

    const googleLogin=()=>{
     return signInWithPopup(auth,provider)
    }
    const createUser=(email,password)=>{

        return createUserWithEmailAndPassword(auth,email,password)
    }

const logout=()=>{
    return signOut(auth);
}

const resetPaword=(email)=>{
    return sendPasswordResetEmail(auth,email)
}
const signin=(email,password)=>{
    return signInWithEmailAndPassword(auth,email,password)
}
const updateUser=(updateDta)=>{
    return updateProfile(auth.currentUser,updateDta);

}
    useEffect(()=>{
        
const unsubcribe=onAuthStateChanged(auth,(currentuser)=>{
    setUser(currentuser);
    setLoading(false)
});
return()=>{
unsubcribe()
}
    },[])
    const authData={user,setUser,createUser,logout, signin,loading,setLoading,updateUser,googleLogin,resetPaword}
    return <AuthContext.Provider value={authData}>{children}
 </AuthContext.Provider>;
};

export default Provider;