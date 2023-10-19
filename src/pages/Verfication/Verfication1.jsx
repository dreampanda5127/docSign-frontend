import React from 'react'
import { Carousel } from '@material-tailwind/react'

const Verfication1 = () => {
  const theme = {
    carousel: {
      defaultProps: {
        prevArrow: () => {},
        nextArrow: () => {},
        navigation: ({ setActiveIndex, activeIndex, length }) => (
          <div className="absolute bottom-4 left-2/4 z-50 flex -translate-x-2/4 gap-2">
            {new Array(length).fill("").map((_, i) => (
              <span
                key={i}
                className={`block h-3 w-3 cursor-pointer rounded-full transition-colors content-[''] ${
                  i == 1 ? "bg-white" : "bg-cyan-700"
                }`}
                onClick={() => setActiveIndex(i)}
              />
            ))}
          </div>
        ),
        autoplay: false,
        autoplayDelay: 5000,
        transition: {
          type: "tween",
          duration: 0.5,
        },
        loop: true,
        className: "",
      },
      styles: {
        base: {
          carousel: {
            position: "relative",
            width: "w-3/4",
            height: "h-full",
            // overflowX: "overflow-x-hidden",
            display: "flex",
          },
    
          slide: {
            width: "w-full",
            height: "h-full",
            display: "inline-block",
            flex: "flex-none",
          },
        },
      },
    },
  }
  return (
    <div className='flex flex-col justify-center items-center h-screen'>
      <div className='-z-10 background  fixed top-0 left-0 w-full h-full'></div>
      <div className="flex bg-white bg-opacity-10 text-white border rounded-xl w-full max-w-sm xl:max-w-[1000px] lg:max-w-[800px] md:max-w-[700px] py-8 xl:py-16 lg:py-16 md:py-8 flex-col justify-center overflow-x-hidden">
        <div className="">
          <h2 className="text-3xl xl:text-5xl lg:text-5xl md:text-4xl text-center mb-2">
          Verification
          </h2>
          <h2 className="text-center text-lg xl:text-xl lg:text-xl font-thin">
            Select a Verification Method
          </h2>
        </div>

        <div className='hidden mt-4 xl:mt-8 lg:mt-8 px-4 xl:px-8 lg:px-8 xl:flex lg:flex md:flex gap-4'>
          <div className='w-1/3 text-black rounded-xl bg-white shadow-md p-4 xl:p-6 lg:p-6 h-[350px]'>
            <h1 className='text-4xl xl:text-6xl lg:text-6xl font-bold'>01</h1>
            <div className='text-2xl xl:text-3xl lg:text-3xl font-bold mt-4'>
              <h2>Draw Your</h2>
              <h2>Signature</h2>
            </div>
            <div className={ `mt-4` }>
              Lorem Ipsum is simply dummy
              text of the printing and
              typesetting industry. Lorem
              Ipsum has been the.
            </div>
          </div>

          <div className='w-1/3 text-white rounded-xl bg-cyan-600 p-4 xl:p-6 lg:p-6 h-[350px]'>
            <h1 className='text-4xl xl:text-6xl lg:text-6xl font-bold'>02</h1>
            <div className='text-2xl xl:text-3xl lg:text-3xl font-bold mt-4'>
              <h2>Type Your</h2>
              <h2>Signature</h2>
            </div>
            <div className={ `mt-4` }>
              Lorem Ipsum is simply dummy
              text of the printing and
              typesetting industry. Lorem
              Ipsum has been the.
            </div>
          </div>


          <div className='w-1/3 text-black rounded-xl bg-white shadow-md p-4 xl:p-6 lg:p-6 h-[350px]'>
            <h1 className='text-4xl xl:text-6xl lg:text-6xl font-bold'>01</h1>
            <div className='text-2xl xl:text-3xl lg:text-3xl font-bold mt-4'>
              <h2>Take Picture</h2>
            </div>
            <div className={ `mt-4` }>
              Lorem Ipsum is simply dummy
              text of the printing and
              typesetting industry. Lorem
              Ipsum has been the.
            </div>
          </div>
        </div>

        <div className='block mt-4 xl:mt-8 lg:mt-8 px-4 xl:px-8 lg:px-8 xl:hidden lg:hidden md:hidden'>
          <Carousel

          >
            <div className='text-black rounded-xl bg-white shadow-md p-6 h-[320px] max-w-[280px] mx-auto'>
              <h1 className='text-3xl xl:text-6xl lg:text-6xl font-bold'>03</h1>
              <div className='text-xl xl:text-3xl lg:text-3xl font-bold mt-4'>
                <h2>Draw Your</h2>
                <h2>Signature</h2>
              </div>
              <div className={ `mt-4` }>
                Lorem Ipsum is simply dummy
                text of the printing and
                typesetting industry. Lorem
                Ipsum has been the.
              </div>
            </div>

            <div className='text-white rounded-xl bg-cyan-600 shadow-md p-6 h-[320px] max-w-[280px] mx-auto'>
              <h1 className='text-3xl xl:text-6xl lg:text-6xl font-bold'>02</h1>
              <div className='text-xl xl:text-3xl lg:text-3xl font-bold mt-4'>
                <h2>Type Your</h2>
                <h2>Signature</h2>
              </div>
              <div className={ `mt-4` }>
                Lorem Ipsum is simply dummy
                text of the printing and
                typesetting industry. Lorem
                Ipsum has been the.
              </div>
            </div>


            <div className='text-black rounded-xl bg-white shadow-md p-6 h-[320px] max-w-[280px] mx-auto'>
              <h1 className='text-3xl xl:text-6xl lg:text-6xl font-bold'>03</h1>
              <div className='text-xl xl:text-3xl lg:text-3xl font-bold mt-4'>
                <h2>Take Picture</h2>
              </div>
              <div className={ `mt-4` }>
                Lorem Ipsum is simply dummy
                text of the printing and
                typesetting industry. Lorem
                Ipsum has been the.
              </div>
            </div>
          </Carousel>
        </div>



      </div>
    </div>
  )
}

export default Verfication1
