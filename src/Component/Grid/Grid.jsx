import React from "react";
import image1 from "../../assets/illustration-create-post.webp";
import image2 from "../../assets/illustration-five-stars.webp";
import image3 from "../../assets/illustration-schedule-posts.webp";
import image4 from "../../assets/illustration-ai-content.webp";
import image5 from "../../assets/illustration-multiple-platforms.webp";
import image6 from "../../assets/illustration-consistent-schedule.webp";
import image7 from "../../assets/illustration-audience-growth.webp";
import image8 from "../../assets/illustration-grow-followers.webp";

import { warnMethod } from "./../../../node_modules/tar/dist/esm/warn-method";

export default function () {
  return (
    <>
      <div className='container mx-auto w-[80%]   py-3'>
         <div className=' grid grid-cols-12  lg:grid-cols-12 lg:grid-rows-12 lg:gap-2  gap-5 '>
         <div className='bg-[#F7EFD9] col-span-12   lg:col-span-3 lg:row-span-50 rounded-lg  '>
            <div className='flex flex-col items-center justify-center h-full'>
                <h2 className='text-4xl w-50 font-semibold'>Create and Schedule content <span className='italic text-[#7F54B5]'>quicker</span></h2>
                <img src={image1} className='w-50 my-3' alt="" />
            </div>
        </div>
        <div className='bg-[#7652DC] col-span-12  lg:col-span-6 lg:row-span-44 rounded-lg flex flex-col items-center justify-center '>
            <h2 className='text-5xl text-white w-[65%] font-semibold text-center'>Social Medias <span className='text-[#F6C691]'>10x </span><span className='italic'>Faster</span> with Ai</h2>
            <img src={image2} className='w-50' alt="" />
            <p className='text-white'>Over 4,000 5-star reviews</p>
         </div>
        <div className='bg-[#DDD1FC] col-span-12 lg:col-span-3 lg:row-span-74 rounded-lg '>
            <div className='flex flex-col  justify-center items-center h-full mx-auto overflow-hidden'>
                <p className=' text-2xl w-40 font-semibold my-2 '>Schedule to social media</p>
                <img src={image3} className='translate-x-15'  alt="" />
                <p className='w-45 text-lg'>Optimize post timings to publish content at the prefect time for your audience</p>
            </div>
         </div>
     <div className='md:col-start-1 lg:row-start-51 bg-[#FFCD6A] col-span-12 lg:col-span-3 lg:row-span-55 rounded-lg ' >
        <div className='w-[80%] mx-auto flex flex-col justify-between h-full'>
            <h2 className='text-4xl w-50 font-semibold '>Write your content using Ai.</h2>
            <img src={image4} className='my-7' alt="" />

        </div>
     </div>
     <div className='md:col-start-4 lg:row-start-45 bg-[#FFFFFF] col-span-12 lg:col-span-3 lg:row-span-30 overflow-hidden  rounded-lg' >
        <div className=' mx-auto'>
            <div className='w-[120%] overflow-hidden '> 
                <img src={image5} className='w-400 translate-x-7' alt="" />
            </div>
            <h3 className='w-40 ml-10  text-2xl font-semibold'>Manage multiple accounts and platforms.</h3>
        </div>
     </div>
     <div className='md:col-start-7 lg:row-start-45 bg-[#FFCD6A] col-span-12 lg:col-span-3 lg:row-span-30 rounded-lg' >
        <div className='w-[80%] mx-auto overflow-hidden'>
            <h2 className='w-40 text-2xl font-semibold mt-3'>Maintain a consistent postion schedulr.</h2>
            <img src={image6} className='translate-y-20' alt="" />
        </div>
     </div>
     <div className='md:col-start-4 lg:row-start-75 bg-[#FFFFFF] col-span-12 lg:col-span-3 lg:row-span-30  rounded-lg' >
        <div className='w-80% mx-auto'>
            <p className='text-7xl font-bold ml-3'>56%</p>
            <p className='text-lg ml-3 mt-3'>faster audience growth</p>
            <img src={image7} className='w-40 mt-15 ml-5' alt="" />
        </div>
     </div>
      <div className='md:col-start-7 lg:row-start-75 bg-[#7651DD] col-span-12 lg:col-span-6 lg:row-span-30  rounded-lg flex   items-center justify-center' >
        <div className='w-[90%] flex justify-around items-center'>
            <img src={image8} className='w-59' clas alt="" />
            <h2 className='text-4xl font-bold text-white'>Grow follwers with non-stop content.</h2>
        </div>
      </div>
    

  </div>
    
    </div>








    












     
    </>
  );
}
