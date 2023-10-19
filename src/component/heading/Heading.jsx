import React from "react";

export default function Heading({ text, text2 }) {
  return (
    <h2 className="sm:text-[40px] text-[29px] text-center text-[#FFF]">
            {text}
          </h2>
  );
}



export function HeadingHero({ text, text2 }) {
  return (
    <div className="flex">
      <h1 className="text-4xl font-bold text-[#FFFFFF]">
        {text} <span className="text-[#FF6900]"> {text2} </span>
      </h1>
      <img className="w-16 -mt-3" src="/icons/texticon.svg" alt="landing_image" />
    </div>
  );
}

export function SubHeading({ text, color, centerText }) {
  const headingStyle = {
    color: color,
    textAlign: centerText ? 'center' : 'left',
  };

  return (
    <div className="flex">
      <h1 className="text-[24px] font-normal" style={headingStyle}>
        {text}
      </h1>
    </div>
  );
}

export function SubHeading2({ text, color, centerText }) {
  const headingStyle = {
    color: color,
    textAlign: centerText ? 'center' : 'left',
  };

  return (
    <div className="flex">
      <h1 className="text-[16px] text-[#000000] font-normal" style={headingStyle}>
        {text}
      </h1>
    </div>
  );
}
