import React from 'react';
import { Link } from 'react-router';

const Register = () => {
    return (
        <div>
         <div>
            <div className="card bg-lime-800 hover:shadow-2xl shadow-md text-white hover:shadow-lime-400/50  transition-shadow duration-300  w-[450px] h-fit mx-auto  my-20 shrink-0 ">
            <h1 className='text-center text-4xl font-bold mt-4'>Register your account</h1>
      <div className="card-body  ">
        <fieldset className="fieldset">
            <label className='name' >Your Name</label>
        
             <input type="text" className="input w-full text-black" placeholder="Your Name" />
             <label >Photo URL</label>
             
             
             <input type="text" className="input w-full text-black" placeholder="Choose photo" />
          <label className="label">Email</label>
          <input type="email" className="input w-full text-black" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" className="input text-black w-full" placeholder="Password" />
        
          <button className="btn  mt-4">Register</button>
          <p className='text-center font-semibold text-white '>Already Have An Account ? <Link to='/auth/login' className='text-red-500'>Login</Link></p>
        </fieldset>
      </div>
    </div>
        </div>
        </div>
    );
};

export default Register;