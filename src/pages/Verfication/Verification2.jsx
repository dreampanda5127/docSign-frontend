import React from 'react'

const Verification2 = () => {
  return (
    <div className='flex flex-col justify-center items-center h-screen text-white'>
      <div className='-z-10 background  fixed top-0 left-0 w-full h-full'></div>
      <div className="flex bg-white bg-opacity-10 xl:bg-transparent xl:border-0 lg:bg-transparent lg:border-0 md:bg-transparent md:border-0 text-white border rounded-xl w-full max-w-sm xl:max-w-[800px] lg:max-w-[800px] md:max-w-[700px] py-8 xl:py-16 lg:py-16 md:py-8 flex-col justify-center overflow-x-hidden">
        <div className="">
          <h2 className="text-3xl xl:text-5xl lg:text-5xl md:text-4xl text-center mb-2">
            Draw Your Signature Here
          </h2>
        </div>

        <div className='mt-4 xl:mt-8 lg:mt-8 px-4 xl:px-8 lg:px-8'>
          <textarea className='w-full h-[200px] rounded-xl bg-white text-black' readOnly ></textarea>
          <div className='mt-4 flex justify-between items-center gap-3 text-black bg-white xl:bg-transparent lg:bg-transparent md:bg-transparent rounded-xl'>
            <input className={` p-4 flex-grow rounded-xl `}/>
            <button className={` p-4 px-4 xl:px-16 lg:px-16 md:px-6 rounded-xl bg-cyan-800 text-white font-bold`}>Generate</button>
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

export default Verification2
