import React from "react";
import fileIcon from "../../assets/icons/file.svg";
export default function FileItem({ fileName, timeStamp, link }) {
  return (
    <li className="border-b border-white py-0">
      <a
        href={link}
        className="flex items-center p-2 text-[#FFF] rounded-lg group"
      >
        <img src={fileIcon} alt="icon" className="" />

        <div className="flex flex-col ml-6 items-start">
          <span className="leading-[24px]">{fileName}</span>
          <span className="text-[8px] leading-[16px]">{timeStamp}</span>
        </div>
      </a>
    </li>
  );
}
