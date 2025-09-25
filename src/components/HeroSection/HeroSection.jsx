import React from 'react';
import bannerImg from "../../assets/banner-main.png"

const HeroSection = () => {
    return (
        <div className='max-w-[1600px] mx-auto mt-6 py-16 rounded-2xl bg-gradient-to-r from-[#0a1124] via-[#0b1630] to-[#3b1b2c]'>
  <div className='flex justify-center items-center'>
    <img className='justify-items-center mb-6' src={bannerImg} alt="" />
  </div>
  <h1 className='text-center text-3xl font-bold mb-4 text-white'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
  <h3 className='text-center mb-6 text-[#807e7e] text-2xl'>Beyond Boundaries Beyond Limits</h3>
  <div className='text-center'>
  <button className='font-bold bg-[#e7fe29] py-3.5 px-7 cursor-pointer rounded-2xl hover:bg-[#ebf782] hover:transform transition duration-300'>Claim Free Credit</button>
  </div>
</div>
    );
};

export default HeroSection;