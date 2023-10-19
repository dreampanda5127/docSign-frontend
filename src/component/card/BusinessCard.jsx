import React from "react";

const BusinessCard = ({imgUrl, title, subTitle }) => {
  return (
    <div className="bg-white p-8 py-9 flex flex-col items-center space-y-3 md:space-y-8 rounded-md shadow-md border">
      <div>
        <img src={imgUrl} alt="icon" />
      </div>
      <h1 className="text-xl md:text-2xl font-medium text-center text-black_c-600 md:text-[22px] text-[20px]">
        {title}
      </h1>
      <h1 className="text-center text-slate_c-500">{subTitle}</h1>
    </div>
  );
};

export default BusinessCard;
