import { useState } from "react";
import MembersSection from "../RightSideBar/MembersSection";
import DisscussionSection from "../RightSideBar/DisscussionsSection";
import { ReactComponent as CrossIcon } from "../../assets/icons/cross.svg";
import { useLocation, useNavigate } from "react-router-dom";

export function InfoBar({}) {
  const [isMembers, setIsMembers] = useState(false);
  const [isShow, setIsShow] = useState(true);
  const [isOpen, setIsOpen] = useState(true);
  const [isSidebar, setIsSidebar] = useState(true);
  const location = useLocation();
  const navigation = useNavigate();

  const handleSidebarToggle = () => {
    setIsOpen(!isOpen);
    const currentPath = location.pathname;

    navigation(`${currentPath}?info-open=${isOpen}`);
  };
  const queryParams = new URLSearchParams(location.search);
  const openParam = queryParams.get("info-open");

  return (
    <div
      className={`fixed z-20 block md:hidden  font-light ${
        openParam !== "true" ? "hidden" : "block"
      }`}
    >
      <ul className="flex items-center justify-between p-3 bg-slate_c-300">
        <div className="flex gap-[27px]">
          <li
            className={`relative cursor-pointer  ${isMembers ? "" : "active"}`}
            onClick={() => setIsMembers(false)}
          >
            Notifications
          </li>
          <li
            className={`relative cursor-pointer  ${isMembers ? "active" : ""}`}
            onClick={() => setIsMembers(true)}
          >
            Friends
          </li>
        </div>
        <li className="cursor-pointer" onClick={() => handleSidebarToggle}>
          <CrossIcon className="w-[15px]" />
        </li>
      </ul>
      {isMembers ? (
        <MembersSection />
      ) : (
        <div className="min-h-screen bg-white space-y-4 pl-5 pt-[20px] font-inter text-sm leading-5">
          <div>
            <h6>You have a new invite from maxwell</h6>
            <small className="text-xs leading-[18px] text-[#282828]/40">
              Just Now
            </small>
          </div>
          <div>
            <h6>New user register</h6>
            <small className="text-xs leading-[18px] text-[#282828]/40">
              12 hours ago
            </small>
          </div>
          <div>
            <h6>You have a bug that needs to be fixed.</h6>
            <small className="text-xs leading-[18px] text-[#282828]/40">
              12 hours ago
            </small>
          </div>
          <div>
            <h6>You have a new invite from Michael</h6>
            <small className="text-xs leading-[18px] text-[#282828]/40">
              12 hours ago
            </small>
          </div>
        </div>
      )}
    </div>
  );
}
