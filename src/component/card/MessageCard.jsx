import { ReactComponent as ReplyArrowIcon } from "../../assets/icons/replyarrow.svg";
import { ReactComponent as MessageIcon } from "../../assets/icons/messageIcon.svg";

export default function MessageCard({ name, time, description }) {
  return (
    <div className="bg-white rounded-[3.13px]  pl-[25px] pr-[10px] py-[6px]">
      {/* header */}
      <div className="flex items-center justify-between">
        <div className="flex gap-[6px] text-[6.2px] font-medium font-rubik">
          <img
            src="/images/profile/maxblagun.png"
            className="w-3 h-3"
            alt="profile-pic"
          />
          <span className="text-gray_c-300 font-rubik">{name}</span>
          <span className="text-gray_c-400 font-rubik">{time}</span>
        </div>
        <span className="font-rubik flex items-center gap-1 text-[#01A0CC] font-medium text-[6.2px]">
          <ReplyArrowIcon />
          Reply
        </span>
      </div>
      {/* body */}
      <div className="mt-[5px] text-[8px] leading-[10px] text-[#67727E] font-rubik">
        {description}
      </div>
      {/* footer */}
      <div className="mt-[3.6px] text-[5.18px] text-black flex gap-[2px]">
        <MessageIcon />
        21
      </div>
    </div>
  );
}
