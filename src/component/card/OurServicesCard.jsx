import React from "react";
import icon1 from "../../assets/icons/managed.png";
const OurServicesCard = ({ imgUrl , title, subTitle }) => {
  return (
    <div className="bg-[#fff] px-4 md:px-8 py-5 md:py-9 flex flex-col justify-center md:justify-start items-center md:items-start text-center md:text-start space-y-8 rounded-md shadow-md">
      <div>
        <img src={imgUrl} alt="icon" />
      </div>
      <h1 className="text-lg font-medium md:text-2xl text-[#09133f] md:text-[22px] text-[20px]">
      
        {title}
      </h1>
      <h1 className="text-slate_c-500 md:text-[16px] text-[15px]">{subTitle}</h1>
      <a href="/readmore" className="underline text-[#0099da]">
        Read More
      </a>
    </div>
  );
};

export default OurServicesCard;
