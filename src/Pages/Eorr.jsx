import React from 'react';
import  eorrimg from '../assets/istockphoto-1180087417-2048x2048.jpg'
import { Link } from 'react-router';
const Eorr = () => {
    return (
        <div >
              <div className=' flex justify-center items-center p-0  bg-lime-50 h-[870px] m-0'>
        <div className='    justify-center items-center mx-auto '>
      <div className='flex justify-center items-center'>
 <img className='w-[400px] ' src={eorrimg} alt="" />
      </div>
          
        
   <h1 className='text-4xl mt-4 font-semibold text-center'>Oops, page not found!</h1>
        <p className='text-gray-500 text-center mt-4'>  The page you are looking for is not available.</p>
      <Link to='/'> 
        
          <div className='flex items-center justify-around '>   <button className="btn bg-linear-to-l w-[130px] mr-2 from-[#51db35] to-[#29a83a] p-6 my-4 ">Go Back</button></div>
       
</Link>
           </div>
         
                
          
        </div>
        </div>
    );
};

export default Eorr;