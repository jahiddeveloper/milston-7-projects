import './App.css';
import navImg from "./assets/logo.png"
import dolarImg from "./assets/dolar.png"
import bannerImg from "./assets/banner-main.png"

function App() {

  return (
    <>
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

    <a className='mr-12 text-[#131313b3] hover:transform transition duration-300 hover:scale-105' href="">Schedules</a>
    <span className='mr-1 font-bold'>6000000000</span>
    <span className='font-bold'>Coin</span>
    <img className='w-[24px] h-[24px] mr-12' src={dolarImg} alt="" />
  </div>
</div>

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
    </>
  )
}

export default App
