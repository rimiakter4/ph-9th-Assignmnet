import React from 'react';
import { AuthContext } from '../AuthProvider/Provider';

const AuthProvider = ({children}) => {
    const authinfo={

    }
    return (
        <AuthContext value={authinfo}></AuthContext>
    );
};

export default AuthProvider;