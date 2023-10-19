import React from "react";
import { Dashbord_Content } from "../../pages/dashboard/DashbordContent";

export default function MembersSection() {
  return (
    <>
      <div className="pl-[13px] pb-10 h-screen overflow-y-auto bg-white w-[300px] md:w-auto">
        {Dashbord_Content.friends.map((item, index) => (
          <div className="flex gap-5 mt-[22px]" key={index}>
            <img src={item.image} alt="avatar" />
            {item.name}
          </div>
        ))}
      </div>
    </>
  );
}
