
import { Link } from 'react-router';
import { AuthContext } from '../AuthProvider/Provider';
import { use } from 'react';
import { toast } from 'react-toastify';


const Register = () => {
      const {createUser,setUser}=use(AuthContext);
   const handlelogin=(e)=>{


e.preventDefault();
console.log(e.target);
const form=e.target;
const name=form.name.value;
const photo =form.photo.value;
const email=form.email.value;
const password=form.password.value
console.log(name,photo,email,password)
createUser(email, password)
    .then((result) => {
      const user = result.user;
      // console.log(user);
      setUser(user)

 
      toast.success('Registration Successful!');
        form.reset();
    })
   .catch((error) => {
        console.error(error);
        alert(error.message);
   
})


  }
    return (
        <div>
         <div>
            <div className="card bg-lime-800 hover:shadow-2xl shadow-md text-white hover:shadow-lime-400/50  transition-shadow duration-300  w-[450px] h-fit mx-auto  my-20 shrink-0 ">
            <h1 className='text-center text-4xl font-bold mt-4'>Register your account</h1>
      <form onSubmit={ handlelogin} className="card-body  ">
        <fieldset className="fieldset">
            <label className='name' >Your Name</label>
        
             <input type="text" name='name' className="input w-full text-black" placeholder="Your Name" required  />
             <label >Photo URL</label>
             
             
             <input type="text" name='photo' className="input w-full text-black" placeholder="Choose photo" required  />
          <label className="label">Email</label>
          <input type="email" name='email' className="input w-full text-black" placeholder="Email" required  />
          <label className="label">Password</label>
          <input name='password' type="password" className="input text-black w-full" placeholder="Password" required  />
        
          <button type='submit' className="btn  mt-4">Register</button>
          <p className='text-center font-semibold text-white '>Already Have An Account ? <Link to='/auth/login' className='text-red-500'>Login</Link></p>
        </fieldset>
      </form>
    </div>
        </div>
        </div>
    );
};

export default Register;