import React, { useState } from 'react';
import Navbar from '../Components/header/Navbar';
import { Link, useLoaderData, useParams } from 'react-router';
import TipsCare from './TipsCare';
import CearExpert from './CearExpert';
import Footer from '../Components/Footer';
import { toast } from 'react-toastify';

const PlantDetails = () => {
    const {plantId}=useParams();
    const data=useLoaderData();

    const plantdata=data.find(p=>p.plantId==plantId)
    console.log(plantdata)
    const {image,plantName,description,availableStock,price,rating}=plantdata;

     const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });
  
const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData({ ...formData, [name]: value });
};

 
  const handelbook = (e) => {
    e.preventDefault(); 
    const { name, email, phone } = formData;

    if (!name || !email || !phone) {
      toast.error("Please fill all fields!");
      return;
    }
    else {
 toast.success("Consultation booked successfully!");
    setFormData({ name: "", email: "", phone: "" }); 
    }

   
  };

  


    return (
        <div>
            <Navbar></Navbar>
        <div className='w-10/12 mx-auto'>
        <h1 className='text-4xl font-bold text-center my-5 text-lime-800'>Plant Details</h1>
            <div>
                <div className="card my-10 lg:card-side bg-base-100 shadow-sm">
  <figure>
    <img className='lg:h-[500px] lg:w-[700px]'
      src={image}
      alt="Album" />
  </figure>
  <div className="card-body text-xl flex justify-center items-center bg-green-100 text-lime-900 font-semibold">
    <div> 
    <h2 className='text-2xl font-bold' > {plantName} </h2>
    <p>{description}</p>
    <p>Price : $ {price}</p>
    <p>Stock :{availableStock}</p>
    <p>Rating :{rating}</p>
 
    <div className="card-actions justify-end">
  
    </div></div>
  </div>
</div>

  <div>
            <div className="card bg-lime-800 hover:shadow-2xl p-3 shadow-md text-white hover:shadow-lime-400/50  transition-shadow duration-300  lg:w-[450px]  lg:h-[460px] mx-auto  my-20 shrink-0 ">
            <h1 className='text-center lg:text-4xl text-2xl font-bold mt-4'>Book Consultation form</h1>
      <div className="card-body  ">
        <fieldset className="fieldset">
            <label className="label">Name</label>
          <input type="text"   name="name" onChange={handleChange }    value={formData.name}  required className="input w-full  text-black" placeholder="Your Name" />
          <label className="label">Email</label>
          <input type="email"    name="email" onChange={handleChange }   value={formData.email}   className="input w-full text-black" placeholder="Email" />
           <label >Phone Number</label>
          <input required type="text"   name="phone" onChange={handleChange }  value={formData.phone}     className="input w-full  text-black" placeholder="Your Number" />
        
          <button onClick={handelbook} type='submit' className="btn  mt-4">Book Now</button>
      <Link to='/'> <button className='btn w-full my-3'>Back to Home</button></Link>
        </fieldset>
      </div>
    </div>
        </div>

            </div>
           
         
          
        </div>
        <Footer></Footer>
        </div>
    );
};

export default PlantDetails;