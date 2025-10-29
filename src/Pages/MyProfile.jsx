

import React, { useState, useContext } from 'react';
import Navbar from '../Components/header/Navbar';
import Footer from '../Components/Footer';
import { AuthContext } from '../AuthProvider/Provider';
import { getAuth, updateProfile } from "firebase/auth";
import { toast } from 'react-toastify';

const MyProfile = () => {
  const { user } = useContext(AuthContext);
  const auth = getAuth();

  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");
  const [editing, setEditing] = useState(false);

  const handleUpdate = async () => {
    try {
      if (user) {
        await updateProfile(auth.currentUser, {
          displayName: name,
          photoURL: photo || user.photoURL 
        });
        toast.success("Profile updated successfully!");
        setEditing(false);
      }
    } catch (error) {
      toast.error("Error updating profile: " + error.message);
    }
  };

  return (
    <div>
      <Navbar />
      <div className='w-10/12 mx-auto my-20 flex justify-center items-center'>
        <div className="card w-[400px] bg-base-100 shadow-sm p-6 flex flex-col items-center">
          <img 
            className='rounded-full w-[150px] h-[150px] mb-4'
            src={photo || user?.photoURL} 
            alt="Profile" 
          />
          <h1 className="text-2xl font-semibold mb-2">My Profile</h1>
          {!editing ? (
            <>
              <p className='text-lg'><strong>Name:</strong> {user?.displayName}</p>
              <p className='text-lg'><strong>Email:</strong> {user?.email}</p>
              <button 
                className='btn btn-primary mt-4 w-full'
                onClick={() => setEditing(true)}
              >
                Update Profile
              </button>
            </>
          ) : (
            <>
              <input 
                type="text" 
                className='input input-bordered w-full mb-4'
                placeholder='Full Name' 
                value={name} 
                onChange={(e)=>setName(e.target.value)}
              />
              <input 
                type="text" 
                className='input input-bordered w-full mb-4'
                placeholder='Photo URL' 
                value={photo} 
                onChange={(e)=>setPhoto(e.target.value)}
              />
              <div className='flex gap-2 w-full'>
                <button className='btn btn-success w-1/2' onClick={handleUpdate}>Save</button>
                <button className='btn btn-error w-1/2' onClick={()=>setEditing(false)}>Cancel</button>
              </div>
            </>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default MyProfile;

