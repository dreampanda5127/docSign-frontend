import React from 'react';

const Card = ({noTitle , title , desc , customBgColor , customTextColor , customTextColorHeading }) => {
    const cardStyle = {
        backgroundColor: customBgColor || '#FFF', 
      };
      const textStyle = {
        color: customTextColor || '#4B4B4B'
      }
      const textStyleHeading = {
        color: customTextColorHeading || '#091106'
      }
  return (
    <a
      href="#"
      className="w-[382px] h-[425px] bg-white rounded-[18.48px] p-6"
      style={cardStyle}
    >
      <h5 className="mb-2 text-[65px] font-bold " style={textStyleHeading}>
       {noTitle}
      </h5>
      <h5 className="mb-2 text-[40px] font-bold" style={textStyleHeading}>
       {title}
      </h5>
      <p className=" text-xl font-normal font-['Poppins'] leading-[30px]" style={textStyle}>
       {desc}
      </p>
    </a>
  );
};

export default Card;
