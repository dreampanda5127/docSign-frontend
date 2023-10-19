import React from "react";
import FileItem from "../../component/FileItem/FileItem";
import fileIcon from "../../assets/icons/SideBar/folder.svg";
import { ReactComponent as DashbordIcon } from "../../assets/icons/SideBar/dashbord.svg";
import { ReactComponent as HomeIcon } from "../../assets/icons/SideBar/home.svg";
import { ReactComponent as DocumentIcon } from "../../assets/icons/SideBar/document.svg";
import { ReactComponent as BellIcon } from "../../assets/icons/SideBar/notifyBell.svg";
import { ReactComponent as FolderIcon } from "../../assets/icons/SideBar/folder.svg";
import { ReactComponent as ProfileIcon } from "../../assets/icons/SideBar/profile.svg";
import { ReactComponent as GearIcon } from "../../assets/icons/SideBar/gear.svg";

import { ReactComponent as LogoutIcon } from "../../assets/icons/logout.svg";
import SideBarItem from "./SideBarItem";
export default function AdminSideBar() {
  return (
    <aside
      id="logo-sidebar"
      className=" w-[340px] h-screen  transition-transform -translate-x-full sidNavbar border-r border-gray-200 sm:translate-x-0 overflow-y-auto "
      aria-label="Sidebar"
    >
      <div className="px-6 pb-4 pt-[70px] ">
        <ul className="space-y-2 ">
          <SideBarItem title={"Dashbord"} Icon={DashbordIcon} />
          <SideBarItem title={"Home"} Icon={HomeIcon} />
          <SideBarItem title={"Documents"} Icon={DocumentIcon} />
          <SideBarItem title={"Notification"} Icon={BellIcon} />
          <SideBarItem title={"Folders"} Icon={FolderIcon} />
          <SideBarItem title={"Profile"} Icon={ProfileIcon} />
          <SideBarItem title={"Settings"} Icon={GearIcon} />

          <li className=" pt-10 font-semibold text-white text-xl flex gap-2 items-center cursor-pointer">
            <LogoutIcon />
            Logout
          </li>
        </ul>
      </div>
    </aside>
  );
}
