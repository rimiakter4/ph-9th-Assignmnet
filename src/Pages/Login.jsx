import React from 'react';
import { Link } from 'react-router';

const Login = () => {
 
    return (
        <div>
            <div className="card bg-lime-800 hover:shadow-2xl shadow-md text-white hover:shadow-lime-400/50  transition-shadow duration-300  w-[450px] h-[350px] mx-auto  my-20 shrink-0 ">
            <h1 className='text-center text-4xl font-bold mt-4'>Login your account</h1>
      <form className="card-body  ">
        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input name='email' type="email" className="input w-full text-black" placeholder="Email" />
          <label className="label">Password</label>
          <input  type="password" className="input text-black w-full" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button type='submit' className="btn  mt-4">Login</button>
          <p className='text-center font-semibold text-white '>Dont’t Have An Account ? <Link to='/auth/register' className='text-red-500'>Register</Link></p>
        </fieldset>
      </form>
    </div>
        </div>
    );
};

export default Login;