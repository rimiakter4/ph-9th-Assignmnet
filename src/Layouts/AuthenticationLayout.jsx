import React from 'react';
import Navbar from '../Components/header/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';

const AuthenticationLayout = () => {
    return (
        <div className=' h-[870px]' >
           <header className=''>
            <Navbar></Navbar>
            <main >
                <Outlet></Outlet>
            </main>
            <footer>
              
            </footer>
           </header>
        </div>
    );
};

export default AuthenticationLayout;