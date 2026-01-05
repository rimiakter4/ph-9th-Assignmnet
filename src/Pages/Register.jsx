
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../AuthProvider/Provider';
import { useState, useContext } from 'react';
import { toast } from 'react-toastify';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Register = () => {
  const { createUser, setUser,updateUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false); 

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;


    if (password.length < 6) {
      setPasswordError("Length must be at least 6 characters");
      return;
    } else if (!/[A-Z]/.test(password)) {
      setPasswordError("Must contain at least one uppercase letter");
      return;
    } else if (!/[a-z]/.test(password)) {
      setPasswordError("Must contain at least one lowercase letter");
      return;
    } else {
      setPasswordError("");
    }

    createUser(email, password)
      .then((result) => {
        const user = result.user;

        updateUser({
          displayName: name, 
          photoURL: photo
        })
          .then(() => {
            setUser({ ...user, displayName: name, photoURL: photo });
          })
          .catch((error) => {
            console.log(error);
            setUser(user);
          });

        toast.success(" Registration Successful!");
        form.reset();
        navigate('/');
        console.log(result)
      })
      .catch((error) => {
        console.error(error);
        toast(error.message);
      });
  };

  return (
    <div>
      <div className="card bg-lime-800 hover:shadow-2xl shadow-md text-white hover:shadow-lime-400/50 transition-shadow duration-300 w-[340px] lg:w-[450px] h-fit mx-auto my-20 shrink-0">
        <h1 className='text-center text-4xl font-bold mt-4'>Register your account</h1>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">
            <label>Your Name</label>
            <input type="text" name='name' className="input w-full text-black" placeholder="Your Name" required />

            <label>Photo URL</label>
            <input type="text" name='photo' className="input w-full text-black" placeholder="Choose photo" required />

            <label>Email</label>
            <input type="email" name='email' className="input w-full text-black" placeholder="Email" required />

            <label>Password</label>
            <div className="relative">
              <input
                name='password'
                type={showPassword ? "text" : "password"}
                className="input text-black w-full pr-10"
                placeholder="Password"
                required
              />
              <span
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>
            {passwordError && <p className="text-red-600">{passwordError}</p>}

            <button type='submit' className="btn mt-4 w-full">Register</button>
            <p className='text-center font-semibold text-white mt-2'>
              Already Have An Account? <Link to='/auth/login' className='text-red-500'>Login</Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default Register;

