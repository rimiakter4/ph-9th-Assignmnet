import React from 'react';

const CearExpert = () => {
    return (
        <div className='grid lg:grid-cols-3  grid-cols-1 gap-7  my-20 '> 
      <div className="card w-96  shadow-sm hover:scale-105 transform transition-all duration-500 ease-out hover:-translate-y-3 hover:shadow-2xl hover:scale-[1.03] ">
  
  <figure className="  p-3">
    <img
      src="https://i.ibb.co.com/21Ky20MB/gettyimages-1074450150-612x612.jpg"
      alt="Shoes"
   
        className="rounded-xl h-[300px] w-[340px]" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">Monty Don</h2>
    <p className='font-semibold'><span className='text-xl font-semibold'> specialization : </span>Garden Design & Plant Care</p>
     </div>
  </div>
    <div className="card w-96 shadow-smhover:scale-105 transform transition-all duration-500 ease-out hover:-translate-y-3 hover:shadow-2xl hover:scale-[1.03]">
  <figure className=" p-3">
    <img
      src="https://i.ibb.co.com/mVBC0BhP/95668508014d9be82bcf829dc5a46618.jpg"
      alt="Shoes"
      className="rounded-xl h-[300px] w-[340px]" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">Arit Anderson</h2>
    <p className='font-semibold'> <span className='text-xl font-semibold'> specialization : </span> Indoor & Urban Gardening</p>
    <div className="card-actions">
    
    </div>
  </div>
</div>
  <div className="card w-96  shadow-sm hover:scale-105 transform transition-all duration-500 ease-out hover:-translate-y-3 hover:shadow-2xl hover:scale-[1.03]">
  <figure className=" p-3">
    <img
      src="https://i.ibb.co.com/7xKnpkht/images.webp"
      alt="Shoes"
      className="rounded-xl  h-[300px] w-[340px]" />
  </figure>
  <div className="card-body items-center text-center">
    <h2 className="card-title">Alan Titchmarsh</h2>
    <p className='font-semibold'><span className='text-xl font-semibold'> specialization : </span>Landscaping & Tree Care</p>
    <div className="card-actions">
    
    </div>
  </div>
</div>
</div>


    );
};

export default CearExpert;