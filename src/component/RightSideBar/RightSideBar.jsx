import MessageCard from "../card/MessageCard";
import { ReactComponent as CrossIcon } from "../../assets/icons/cross.svg";
import { ReactComponent as DropDownIcon } from "../../assets/icons/dropdownarrow.svg";
import { useState } from "react";
import DisscussionSection from "./DisscussionsSection";
import MembersSection from "./MembersSection";

export default function RightSIdeBar({}) {
  const [isMembers, setIsMembers] = useState(false);
  const [isShow, setIsShow] = useState(true);
  return (
    <div
      className={`w-full md:w-1/3 font-light bg-white absolute z-20 md:z-0  md:relative ${
        !isShow ? "hidden" : "block"
      }`}
    >
      <ul className="flex items-center justify-between p-3 bg-slate_c-300">
        <div className="flex gap-[27px]">
          <li
            className={`relative cursor-pointer  ${isMembers ? "" : "active"}`}
            onClick={() => setIsMembers(false)}
          >
            Discussions
          </li>
          <li
            className={`relative cursor-pointer  ${isMembers ? "active" : ""}`}
            onClick={() => setIsMembers(true)}
          >
            Members
          </li>
        </div>
        <li className="cursor-pointer" onClick={() => setIsShow(false)}>
          <CrossIcon className="w-[15px]" />
        </li>
      </ul>
      {isMembers ? <MembersSection /> : <DisscussionSection />}
    </div>
  );
}
