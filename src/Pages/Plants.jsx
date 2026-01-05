import React, { Suspense } from 'react';
import Navbar from '../Components/header/Navbar';
import Footer from '../Components/Footer';

import TopIndoorPlant from './TopIndoorPlant';

const Plants = () => {


    return (
        <div className='mb-7'>
           <Suspense fallback= {<span className="loading loading-dots loading-xl"></span>
}> <TopIndoorPlant></TopIndoorPlant> </Suspense>
       
        </div>   
        
    );
};

export default Plants;