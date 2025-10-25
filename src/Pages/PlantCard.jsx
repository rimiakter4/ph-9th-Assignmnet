import React from 'react';
import { NavLink } from 'react-router';


const PlantCard = ({plant}) => {
const {plantName,availableStock,description,price,rating,image,plantId}=plant;

    return ( 
  
        <div>
            
       <div className="card shadow-md hover:shadow-2xl hover:shadow-lime-400/50 transition-shadow duration-300 rounded-xl p-4    overflow-hidden w-80">
  <figure className="h-48 overflow-hidden">
    <img
      src={image}
      alt="Snake Plant"
      className="w-full h-full object-cover"
    />
  </figure>

  <div className="card-body p-4 text-lime-800 ">
    <h3 className="card-title text-lg">{plantName}</h3>

    <div className="flex items-center justify-between mt-1">
      <div className="text-sm">
        <p className="font-medium">${price} </p>
        <p className="text-xs text-muted">{availableStock}</p>
      </div>

      <div className="flex items-center gap-1 text-yellow-500">
      
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4"
            viewBox="0 0 20 20"
            fill={i < 4 ? 'currentColor' : 'none'}
            stroke="currentColor"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.97a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.374 2.455a1 1 0 00-.364 1.118l1.287 3.97c.3.921-.755 1.688-1.538 1.118l-3.374-2.455a1 1 0 00-1.176 0L5.21 18.96c-.783.57-1.838-.197-1.538-1.118l1.287-3.97a1 1 0 00-.364-1.118L1.221 9.3c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.97z" />
          </svg>
        ))}
        <span className="ml-1 text-sm text-neutral">{rating} </span>
      </div>
    </div>
    <div>
        <p>{description}</p>
    </div>

    <div className="card-actions mt-4">
     
      <NavLink
  to={`/plant/${plantId}`}
  className="btn bg-lime-600 btn-sm text-white gap-2 flex items-center"
>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-4 w-4"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path d="M10 2C6.686 2 4 4.686 4 8c0 3.314 2.686 6 6 6s6-2.686 6-6c0-3.314-2.686-6-6-6zM6 14a4 4 0 018 0v2H6v-2z" />
  </svg>
  View Details
</NavLink>


    
    </div> 
  </div>
</div> 

        </div> 
    )
    

    
   
}
 export default PlantCard;
