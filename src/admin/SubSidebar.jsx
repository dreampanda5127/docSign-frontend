import React from "react";
import Arrow from "../assets/icons/arrow.svg";

const SubSidebar = ({ items }) => {
  return (
    <ol className="flex  gap-5 w-full h-14 py-4 border-b-4 border-b-paste_c-500 p-3 space-x-2 text-sm font-medium  text-gray-500 bg-white  sm:text-base  sm:p-4 sm:space-x-4">
      {items &&
        items.map((item, index) => (
          <li className="flex" key={index}>
            <div className="w-3">
              <img src={Arrow} alt="icon" className="mt-1 mr-2" />
            </div>

            <div className="text-neutral-600 text-opacity-90 text-base font-medium font-['Poppins'] leading-normal">
              {item}
            </div>
          </li>
        ))}
    </ol>
  );
};

export default SubSidebar;
