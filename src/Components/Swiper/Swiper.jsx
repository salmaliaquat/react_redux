import React from 'react'
import {Swiper, SwiperSlide} from "swiper/react"
import {Navigation ,Pagination , Autoplay } from "swiper/modules"
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import "./swiper.css"


const SwiperSection = () => {
  return (
    <div>

        <Swiper navigation={true} pagination={true} autoplay={{delay : 3000}} modules={[Navigation,Pagination,Autoplay]}>

            <SwiperSlide>
                <div className='h-screen w-[25%] bg-green-600'>
                    <h1>Slide 01</h1>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className='h-screen w-[25%] bg-red-600'>
                    <h1>Slide 02</h1>
                </div>
            </SwiperSlide>
            <SwiperSlide>
                <div className='h-screen w-full bg-orange-600'>
                    <h1>Slide 03</h1>
                </div>
            </SwiperSlide>


        </Swiper>
        

    </div>
  )
}

export default SwiperSection