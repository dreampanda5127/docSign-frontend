import React from 'react'
import profileimg from '../assets/images/profileimg.svg'

const PersonalInformation = () => {
  return (
    <div className="mx-12 py-10">
      <h1 className="text-black text-2xl font-medium py-4 border-b-4 border-[#73B7D3]">
        Personal Information
      </h1>
      <div className="flex flex-col  p-6">
        <img
          src={profileimg}
          alt=""
          className="w-[141px] h-[141px] rounded-full"
        />
        <div>
          <div className="grid grid-cols-3">
            <div className=" p-4">
              <div className="text-black text-xl font-normal p-2">Name</div>
            </div>
            <div className=" p-4">
              <div className="p-2 text-neutral-500 text-xl font-normal">
                Joseph Morgan
              </div>
            </div>
            <div className="p-4">
              <div className=" p-2 text-right text-cyan-500 text-xl font-normal">
                Edit
              </div>
            </div>

            <div className=" p-4">
              <div className="text-black text-xl font-normal p-2">Email Address</div>
            </div>
            <div className=" p-4">
              <div className="p-2 text-neutral-500 text-xl font-normal">
              xyz@email.com
              </div>
            </div>
            <div className="p-4">
              <div className=" p-2 text-right text-cyan-500 text-xl font-normal">
                Edit
              </div>
            </div>


            <div className=" p-4">
              <div className="text-black text-xl font-normal p-2">Password</div>
            </div>
            <div className=" p-4">
              <div className="p-2 text-neutral-500 text-xl font-normal">
              **************
              </div>
            </div>
            <div className="p-4">
              <div className=" p-2 text-right text-cyan-500 text-xl font-normal">
                Edit
              </div>
            </div>

            <div className=" p-4">
              <div className="text-black text-xl font-normal p-2">Contact Number</div>
            </div>
            <div className=" p-4">
              <div className="p-2 text-neutral-500 text-xl font-normal">
              123 - 4567 8910
              </div>
            </div>
            <div className="p-4">
              <div className=" p-2 text-right text-cyan-500 text-xl font-normal">
                Edit
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default PersonalInformation
