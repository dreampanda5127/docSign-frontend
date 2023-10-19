import React from "react";
import ProgressBar from "../ProgressBar/ProgressBar";

export default function DashbordCard({
  Icon,
  varient,
  title,
  totalAmount,
  currentAmount,
  subTitle,
}) {
  return varient === "file" ? (
    <DocumentCard
      Icon={Icon}
      title={title}
      totalAmount={totalAmount}
      currentAmount={currentAmount}
    />
  ) : (
    <PrimaryCard Icon={Icon} title={title} amount={subTitle} />
  );
}

function DocumentCard({ Icon, title, totalAmount, currentAmount }) {
  return (
    <div className="bg-paste_c-100 space-y-[10px] w-[184px] h-[150px] p-[15px] rounded-[10px]">
      <div className="h-10 w-10 bg-blue_c-500 rounded-[10px] relative">
        <Icon className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
      </div>

      <h1 className="text-lg font-medium">{title}</h1>
      {/*  <div className="h-1 w-full bg-blue_c-500/10 rounded-[10px]">
        <div className="h-1 progress_gradient w-1/2"></div>
      </div> */}
      <ProgressBar progressClass={"w-[60%]"} />
      <div className="flex items-center justify-between">
        <p className="text-[12px]">{currentAmount}</p>
        <p className="text-[12px]">{totalAmount}</p>
      </div>
    </div>
  );
}
function PrimaryCard({ Icon, title, amount }) {
  return (
    <div className="bg-paste_c-100 space-y-[10px] w-[184px] h-[150px] p-[15px] rounded-[10px]">
      <div className="h-10 w-10 bg-blue_c-500 rounded-[10px] relative">
        <Icon className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]" />
      </div>
      <div>
        <h1 className="text-lg font-medium">{title}</h1>

        <p className="text-[12px] text-black/70 mt-1">{amount} </p>
      </div>
    </div>
  );
}
