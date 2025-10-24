import React from 'react';
import Hero from './Hero';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';




const Home = () => {
    return (
  
  <div className="flex rounded-5xl flex-col min-h-screen">
      
      {/* Slider */}
      <div className="flex-1 rounded-4xl p-6">
        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 2500 }}
          pagination={{ clickable: true }}
          className="w-full rounded-2xl h-[400px] md:h-[500px] lg:h-[600px]"
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="relative w-full rounded-2xl h-full">
              <img
                src="https://i.ibb.co/C5NHCS0w/istockphoto-1408371748-2048x2048.jpg"
                alt="Plant 1"
                className="w-full h-full object-cover "
              />
              <div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-white text-center bg-black/40"
              >
                <h2 className="text-4xl font-bold">Bring Nature Home 🌿</h2>
                <p className="mt-2 text-lg">Let your space breathe green.</p>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className="relative w-fulll h-full">
              <img
                src="https://i.ibb.co/spXJvHT7/istockphoto-2174438794-2048x2048.jpg"
                alt="Plant 2"
                className="w-full h-full object-cover"
              />
              <div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-white text-center bg-black/40"
              >
                <h2 className="text-4xl font-bold">Breathe Fresh Air 🍃</h2>
                <p className="mt-2 text-lg">Healthy plants for a healthy life.</p>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide>
            <div className="relative rounded-2xl w-full h-full">
              <img
                src="https://i.ibb.co/JFcLdtgH/istockphoto-2153239958-2048x2048.jpg"
                alt="Plant 3"
                className="w-full h-full object-cover "
              />
              <div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-white text-center bg-black/40"
              >
                <h2 className="text-4xl font-bold">Style Your Space 🌸</h2>
                <p className="mt-2 text-lg">Decorate your home naturally.</p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>


    </div>
  );
};



export default Home;