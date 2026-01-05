import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css'
// import { SwiperSlide } from 'swiper/react';
import 'swiper/css/navigation';
const TipsCare = () => {
    return (
        
        <div className="flex-1 rounded-4xl p-6">
        <Swiper
        
          modules={[Navigation]}
          navigation={true}
        //   slidesPerView={1}
        //   loop={true}
        //   autoplay={{ delay: 2000 }}
        //   pagination={{ clickable: true }}
          className="w-full rounded-2xl h-[400px] md:h-[500px] lg:h-[600px]"
        >
          {/* Slide 1 */}
          <SwiperSlide>
            <div className="relative w-full rounded-2xl h-full">
              <img
                src="https://i.ibb.co.com/V0s8FtbM/istockphoto-1282998105-2048x2048.jpg"
                alt="Plant 1"
                className="w-full h-full object-cover "
              />
              <div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-white text-center bg-black/40"
              >
                <div class="card  lg:text-2xl text-[14px] lg:font-bold font-normal text-white">
      <h2>Snake Plant</h2>
      <p class="tip watering"><span class="icon">💧</span>Water every 2–3 weeks; let soil dry completely.</p>
      <p class="tip sunlight"><span class="icon">☀️</span>Prefers indirect light, tolerates low light.</p>
      <p class="tip fertilizer"><span class="icon">🌿</span>Feed once a month during growing season.</p>
    </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 2 */}
          <SwiperSlide>
            <div className="relative w-fulll h-full">
              <img
                src="https://i.ibb.co.com/RTMPnqBx/photo-1742495175299-9650e4b55396.jpg"
                alt="Plant 2"
                className="w-full h-full object-cover"
              />
              <div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-white text-center bg-black/40"
              >
              
    <div class="card  lg:text-2xl text-[14px] lg:font-bold font-normal text-white">
      <h2>Peace Lily</h2>
      <p class="tip watering"><span class="icon">💧</span>Keep soil slightly moist; don’t overwater.</p>
      <p class="tip sunlight"><span class="icon">☀️</span>Low to medium indirect light.</p>
      <p class="tip fertilizer"><span class="icon">🌿</span>Fertilize every 6 weeks in spring & summer friendly.</p>
    </div>
              </div>
            </div>
          </SwiperSlide>

          {/* Slide 3 */}
          <SwiperSlide>
            <div className="relative rounded-2xl w-full h-full">
              <img
                src="https://i.ibb.co.com/twJ47WWx/premium-photo-1675277979716-6d47727f6355.jpg"
                alt="Plant 3"
                className="w-full h-full object-cover "
              />
              <div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-white text-center bg-black/40"
              >
               
    <div class="card  lg:text-2xl text-[14px] lg:font-bold font-normal text-white">
      <h2>Aloe Vera</h2>
      <p class="tip watering"><span class="icon">💧</span>Water deeply once every 3 weeks.</p>
      <p class="tip sunlight"><span class="icon">☀️</span>Bright indirect sunlight, can handle some direct sun.</p>
      <p class="tip fertilizer"><span class="icon">🌿</span>Fertilize once in spring with cactus fertilizer.</p>
    </div>
              </div>
            </div>
          </SwiperSlide>
           <SwiperSlide>
            <div className="relative rounded-2xl w-full h-full">
              <img
                src="https://i.ibb.co.com/dJJ8NmBY/photo-1616173976697-efef88b2e860.jpg"
                alt="Plant 3"
                className="w-full h-full object-cover "
              />
              <div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-white text-center bg-black/40"
              >
               
    <div class="card lg:text-2xl text-[14px] lg:font-bold font-normal text-white">
      <h2>Fiddle Leaf Fig</h2>
      <p class="tip watering"><span class="icon">💧</span>Water when top 2 inches of soil are dry.</p>
      <p class="tip sunlight"><span class="icon">☀️</span>Bright, filtered light near a window.</p>
      <p class="tip fertilizer"><span class="icon">🌿</span>Feed every 2–3 weeks during growth season.</p>
    </div>

              </div>
            </div>
          </SwiperSlide>
           <SwiperSlide>
            <div className="relative rounded-2xl w-full h-full">
              <img
                src="https://i.ibb.co.com/hFQP5z1Q/photo-1575032558058-683487d88fb1.jpg"
                alt="Plant 3"
                className="w-full h-full object-cover "
              />
              <div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-white text-center bg-black/40"
              >
               
    <div class="card   lg:text-2xl text-[14px] lg:font-bold font-normal text-white">
      <h2>Spider Plant</h2>
      <p class="tip watering"><span class="icon">💧</span>Water weekly; let soil dry slightly.</p>
      <p class="tip sunlight"><span class="icon">☀️</span>Bright, indirect light preferred.</p>
      <p class="tip fertilizer"><span class="icon">🌿</span>Fertilize every 2 weeks in warm months.</p>
    </div>
              </div>
            </div>
          </SwiperSlide>
           <SwiperSlide>
            <div className="relative rounded-2xl w-full h-full">
              <img
                src="https://i.ibb.co.com/4ZnKZ60Y/premium-photo-1680528165482-2b008fa8fa41.jpg"
                alt="Plant 3"
                className="w-full h-full object-cover "
              />
              <div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-white text-center bg-black/40"
              >
                
    <div class="card  lg:text-2xl text-[14px] lg:font-bold font-normal text-white">
      <h2>Rubber Plant</h2>
      <p class="tip watering"><span class="icon">💧</span>Water weekly or when soil feels dry.</p>
      <p class="tip sunlight"><span class="icon">☀️</span>Bright, indirect sunlight or low light.</p>
      <p class="tip fertilizer"><span class="icon">🌿</span>Feed monthly with general fertilizer.</p>
    </div>

              </div>
            </div>
          </SwiperSlide>
           <SwiperSlide>
            <div className="relative rounded-2xl w-full h-full">
              <img
                src="https://i.ibb.co.com/0j7YM548/photo-1526744603200-a2792eb71ed6.jpg"
                alt="Plant 3"
                className="w-full h-full object-cover "
              />
              <div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-white text-center bg-black/40"
              >
              
    <div class="card  lg:text-2xl text-[14px] lg:font-bold font-normal text-white">
      <h2>Boston Fern</h2>
      <p class="tip watering"><span class="icon">💧</span>Keep soil moist; mist leaves often.</p>
      <p class="tip sunlight"><span class="icon">☀️</span>Indirect light or partial shade.</p>
      <p class="tip fertilizer"><span class="icon">🌿</span>Fertilize every 2 weeks during growth.</p>
    </div>

              </div>
            </div>
          </SwiperSlide>
           <SwiperSlide>
            <div className="relative rounded-2xl w-full h-full">
              <img
                src="https://i.ibb.co.com/rRpd8Z4H/istockphoto-648724788-2048x2048.jpg"
                alt="Plant 3"
                className="w-full h-full object-cover "
              />
              <div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 flex flex-col items-center justify-center text-white text-center bg-black/40"
              >
    <div class="card  lg:text-2xl text-[14px] lg:font-bold font-normal text-white">
      <h2>Orchid</h2>
      <p class="tip watering"><span class="icon">💧</span>Water weekly, allow excess to drain.</p>
      <p class="tip sunlight"><span class="icon">☀️</span>Bright, indirect light; avoid direct sun.</p>
      <p class="tip fertilizer"><span class="icon">🌿</span>Fertilize every 2 weeks when growing.</p>
    </div>
  </div>
              </div>
           
          </SwiperSlide>
        </Swiper>
   
        </div>
    );
};

export default TipsCare;