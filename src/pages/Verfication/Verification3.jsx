import React from 'react'
import { Link } from 'react-router-dom'
import cameraIcon from '../../assets/icons/camera.svg'


const Verification3 = () => {
  return (
    <div className='flex flex-col justify-center items-center h-screen text-white'>
      <div className='-z-10 background  fixed top-0 left-0 w-full h-full'></div>
      <div className="flex bg-white bg-opacity-10 xl:bg-transparent xl:border-0 lg:bg-transparent lg:border-0 md:bg-transparent md:border-0 text-white border rounded-xl w-full max-w-sm xl:max-w-[800px] lg:max-w-[800px] md:max-w-[700px] py-8 xl:py-16 lg:py-16 md:py-8 flex-col justify-center overflow-x-hidden">
        <div className="">
          <h2 className="text-3xl xl:text-5xl lg:text-5xl md:text-4xl text-center mb-2">
            Take Picture
          </h2>
        </div> 

        <div className='mt-4 xl:mt-8 lg:mt-8 px-4 xl:px-8 lg:px-8'>
          <div className='w-full mx-auto block max-w-lg h-[250px] xl:h-[300px] lg:h-[300px] rounded-xl bg-gray-600 relative text-black'>
            <img src={ cameraIcon } className={ `w-[80px] h-[80px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2` } />
          </div>
          
        </div>

        <div className='mt-4 xl:mt-8 lg:mt-8 px-4 xl:px-12 lg:px-12 flex flex-col xl:flex-row lg:flex-row md:flex-row gap-4'>
          <button className={`py-2 border border-cyan-800 rounded-xl flex-grow hover:bg-white hover:bg-opacity-10 text-white`}>Try Again</button>
          <button className={`py-2 bg-cyan-800 rounded-xl flex-grow hover:bg-cyan-300 text-white`}>Try Again</button>
        </div>

      </div>
    </div>
  )
}

export default Verification3
