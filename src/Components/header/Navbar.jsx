import React, {  use } from 'react';
import navimg from '../../assets/image.png'

import { Link } from 'react-router';
import { AuthContext } from '../../AuthProvider/Provider';
import { toast } from 'react-toastify';

const Navbar = () => {
    const {user,logout}=use(AuthContext);
    console.log(user)
    const handellogout=()=>{
      logout().then(()=>toast("You Sucessfully LogOut")).catch((eorr)=>console.log(eorr))
    }


    return (
        <div>
            <div >
        <div className="navbar bg-base-100 shadow-sm p-3.5">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content z-50 bg-base-100 rounded-box text-[#49da36] font-semibold  mt-3 w-52 p-2 shadow">
       <li > <Link to='/'>Home</Link></li>
        <li>
          <Link to='/plants'>Plants </Link>
        
        </li>
          <li><Link to='/auth/auth'>My Profile</Link></li>
      
      </ul>
    </div>
    <Link>    <div className='flex justify-center items-center gap-1.5
    '>
      <img  src={navimg} className=' w-[70px] hidden lg:block ' alt="" />

         <h1 className='bg-linear-to-l from-[#33b845] to-[#36802d]  bg-clip-text text-transparent font-bold text-2xl'> GreenNest</h1> </div></Link>


  </div>
  <div className="navbar-center hidden lg:flex ">
    <ul className="menu menu-horizontal px-1 gap-6 text-[#1b830d] font-semibold text-[20px]">
     <li > <Link to='/'>Home</Link></li>
      
   
       <li> <Link to='/Plants'> Plants</Link></li>
      

      <li><Link to='/profile'>My Profile</Link></li>
    </ul>
  </div>
  <div className="navbar-end">
    {
      user? <button onClick={handellogout} className="btn bg-linear-to-l lg:w-[100px] w-[100px]   from-[#32a74b] to-[#36802d] text-white text-semibold">Log Out</button> :<Link to='/auth/login' target='_blank' href="https://github.com/rimiakter4" className="btn bg-linear-to-l lg:w-[100px] w-[100px]   from-[#32a74b] to-[#36802d] text-white text-semibold"> Login</Link>
    }
    {
      user?'':    <Link to='/auth/register'  target='_blank' href="https://github.com/rimiakter4" className="btn  bg-linear-to-l lg:w-[100px] w-[100px]   from-[#38b352] to-[#45973a] text-white text-semibold"> Register</Link>
     
    }

      {/* <div>
           {user && user.email}
        </div> */}
  </div>
  
    
</div>
        </div>
        
            
        </div>
    );
};

export default Navbar;