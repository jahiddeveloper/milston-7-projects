import React from 'react';
import navImg from "../../assets/logo.png"
import dolarImg from "../../assets/dolar.png"

const Navbar = () => {
    return (
        <div className="navbar max-w-[1600px] mx-auto">
          <div className="flex-1">
            <a className="text-xl">
              <img className='w-[60px] h-[60px]' src={navImg} alt="" />
            </a>
          </div>
          <div className="flex items-center">
        
            <a className='mr-12 text-[#131313b3] hover:transform transition duration-300 hover:scale-105' href="">Home</a>
        
            <a className='mr-12 text-[#131313b3] hover:transform transition duration-300 hover:scale-105' href="">Fixture</a>
        
            <a className='mr-12 text-[#131313b3] hover:transform transition duration-300 hover:scale-105' href="">Teams</a>
        
            <a className=' mr-12 text-[#131313b3] hover:transform transition duration-300 hover:scale-105' href="">Schedules</a>
        
              <span className='mr-1 font-bold'>6000000000</span>
              <span className='font-bold'>Coin</span>
              <img className='w-[24px] h-[24px] mr-12' src={dolarImg} alt="" />
          </div>
        </div>
    );
};

export default Navbar;