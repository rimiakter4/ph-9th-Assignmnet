import React, { use } from 'react';
import { AuthContext } from './Provider';
import { Navigate } from 'react-router';
import { useLocation } from 'react-router';

const PrivateProfile = ({children}) => {
const {user,loading} =use(AuthContext);
const location=useLocation();

        if(loading){
            return <span className="loading loading-dots loading-xl"></span>

        }
        if (user&&user?.email){
            return children
        }
    return <Navigate state={location.pathname} to='/auth/login'></Navigate>
   
};

export default PrivateProfile;