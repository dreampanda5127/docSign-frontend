import React from "react";
import icon1 from "../../assets/icons/managed.png";

const VoipCard = ({ imgUrl, title, subTitle }) => {
  return (
    <div className="bg-[#fff]  py-9 flex flex-col items-start space-y-8 rounded-md ">
      <div>
        <img src={imgUrl} alt="icon" />
      </div>
      <h1 className="text-2xl text-[#09133f]">{title}</h1>
      <h1 className="text-whitespace-nowrap">{subTitle}</h1>
    </div>
  );
};

export default VoipCard;
