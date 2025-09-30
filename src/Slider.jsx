import React from "react";
import "./css/slider.css"; // Your custom styles
import "swiper/css"; // Core Swiper styles
import "swiper/css/navigation"; // Navigation styles
import "swiper/css/pagination"; // Pagination styles
import glassCabinetS from './assets/glassCabinetS.png'
import glassRailingS from './assets/glassRailingS.png'
import gymMirrorS from './assets/gymMirrorS.png'
import insulatedGlassS from './assets/insulatedGlassS.png'
import temperedGlassS from './assets/temperedGlassS.png'
import plexiGlassS from './assets/plexiGlassS.png'

// Import specific modules from Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

const Slider = () => {
  return (
    <div style={{ marginTop: '20px', marginBottom: '20px', marginLeft: '32px'}}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={4}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 8000 }}
        loop
        breakpoints={{
          0: { slidesPerView: 1 },
          600: { slidesPerView: 2 },
          1000: { slidesPerView: 4 },
        }}
      >
        
            <SwiperSlide>
                    <a href="#" target="_blank">
                        <img 
                        src={glassCabinetS} 
                        alt="glass logo" 
                        />
                    </a>
        </SwiperSlide>
        <SwiperSlide>
                    <a href="#" target="_blank">
                        <img 
                        src={temperedGlassS} 
                        alt="glass logo" 
                        />
                    </a>
        </SwiperSlide>
        <SwiperSlide>
                    <a href="#" target="_blank">
                        <img 
                        src={gymMirrorS} 
                        alt="glass logo" 
                        />
                    </a>
        </SwiperSlide>
        <SwiperSlide>
                    <a href="#" target="_blank">
                        <img 
                        src={plexiGlassS} 
                        alt="glass logo" 
                        />
                    </a>
        </SwiperSlide>
        <SwiperSlide>
                    <a href="#" target="_blank">
                        <img 
                        src={glassRailingS} 
                        alt="glass logo" 
                        />
                    </a>
        </SwiperSlide>
        <SwiperSlide>
                    <a href="#" target="_blank">
                        <img 
                        src={insulatedGlassS} 
                        alt="glass logo" 
                        />
                    </a>
        </SwiperSlide>
        
      </Swiper>
    </div>
  );
};

export default Slider;
