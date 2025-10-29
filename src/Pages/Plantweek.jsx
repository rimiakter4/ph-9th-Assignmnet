// import React from 'react';

// const PlantWeek = () => {
//     return (
//         <div>
//             PLANT
//         </div>
//     );
// };

// export default PlantWeek;

import React from "react";
import { motion } from "framer-motion";



const PlantOfTheWeek = () => {
  const plant = {
   
    image:"https://i.ibb.co.com/twJ47WWx/premium-photo-1675277979716-6d47727f6355.jpg"
      ,
    description:
      "Aloe Vera is known for its soothing and healing properties. Perfect for both indoor and outdoor growth.",
    careTips: [
      "Keep in bright, indirect sunlight",
      "Water only when soil is dry",
      "Avoid overwatering",
    ],
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-10/12 mx-auto my-16 bg-green-50 p-8 rounded-2xl shadow-md flex flex-col lg:flex-row items-center gap-8"
    >
      <img
        src={plant.image}
        alt={plant.name}
        className="w-72 h-72 object-cover rounded-2xl shadow-lg"
      />

      <div className="text-center lg:text-left">
        <h2 className="text-3xl font-bold text-green-800 mb-3">
          🌿 Plant of the Week
        </h2>
        <h3 className="text-2xl font-semibold text-green-600 mb-2">
          {plant.name}
        </h3>
        <p className="text-gray-700 mb-4">{plant.description}</p>
        <ul className="text-left text-gray-600 list-disc ml-6 mb-4">
          {plant.careTips.map((tip, index) => (
            <li key={index}>{tip}</li>
          ))}
        </ul>
       
      </div>
    </motion.section>
  );
};

export default PlantOfTheWeek;
