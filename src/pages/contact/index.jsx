import React from "react";
import { ButtonPrimary } from "../../component/Button/Button";
import { AiFillPhone, AiOutlineMail } from "react-icons/ai";
import { IoLocationSharp } from "react-icons/io5";
const Contact = () => {
  const mapIframe = '<iframe src="https://www.google.com/maps/embed?pb=..." width="1150" height="0" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>';
  return (
    <section className="">
      <div className="contact_hero"></div>
      <h1 className="section-padding2  py-10 text-4xl font-[600] text-start text-black">
        Contact
      </h1>
      <div className="px-5 py-10 flex gap-8 flex-col md:flex-row  section-padding2">
        <div className="lg:w-3/4 md:w-2/3 bg-[#f3f3f3] py-5 rounded-xl p-4">
          <div className="flex flex-wrap -m-2">
            <div className="p-2 md:w-1/2 w-full">
              <div className="relative">
                <label
                  htmlFor="name"
                  className="leading-7 text-sm text-gray-600"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                />
              </div>
            </div>
            <div className="p-2  lg:w-1/2 w-full">
              <div className="relative">
                <label
                  htmlFor="email"
                  className="leading-7 text-sm text-gray-600"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                />
              </div>
            </div>

            <div className="p-2 py-3 w-full">
              <div className=" ">
                <div className="relative">
                  <label
                    htmlFor="name"
                    className="leading-7 text-sm text-gray-600"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    className="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                  />
                </div>
              </div>
              <div className="relative">
                <label
                  htmlFor="message"
                  className="leading-7 text-sm text-gray-600"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  className="w-full bg-gray-100 bg-opacity-50 rounded border border-gray-300 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-200 h-32 text-base outline-none text-gray-700 py-1 px-3 resize-none leading-6 transition-colors duration-200 ease-in-out"
                ></textarea>
              </div>
            </div>
            <div className="p-2 w-full">
              <ButtonPrimary text="SUMBIT" />
            </div>
          </div>
        </div>

        <div>
          <div className="p-2   mt-8">
            <h1 className="text-xl font-[500] mb-4">Additional Information</h1>
            <div className="flex items-center mb-4 gap-4">
              <IoLocationSharp />
              <span>
                4476 W. Van Giesen St., Suite B West Richland, WA 99352
              </span>
            </div>

            <div className="flex items-center gap-4 mb-4">
              <AiFillPhone />
              <span>509-578-5424</span>
            </div>

            <div className="flex items-center gap-4">
              <AiOutlineMail />{" "}
              <span className="underline">salesbusiness.com</span>
            </div>
          </div>

          <div className="p-2  pt-8 mt-8 space-y-3 ">
            <h1 className="text-xl font-[500]">Business Hours</h1>

            <h1>
              {" "}
              <span className="font-[500]">Monday-Friday:</span> 8am to 5pm
            </h1>
            <h1>
              {" "}
              <span className="font-[500]">Saturday:</span> Closed
            </h1>
            <h1>
              {" "}
              <span className="font-[500]">Sunday</span> Closed
            </h1>
          </div>
        </div>
      </div>
      {/* <div className="flex justify-center  google-maps">
      <div dangerouslySetInnerHTML={{ __html: mapIframe }} />

      </div> */}
    </section>
  );
};

export default Contact;
