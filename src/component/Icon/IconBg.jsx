import React from "react";

export default function IconBg({ Icon, type }) {
  return <PrimaryIcon Icon={Icon} type={type} />;
}
function PrimaryIcon({ Icon, type }) {
  const BgClass = (() => {
    switch (type) {
      case "red":
        return "bg-red_c-500";
      case "blue":
        return "bg-paste_c-600";
      case "green":
        return "bg-green_c-500";
      default:
        return "bg-blue_c-500";
    }
  })();
  return (
    <div className={`h-[30px] w-[30px]  rounded-[5px] relative ${BgClass}`}>
      <Icon className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
    </div>
  );
}
