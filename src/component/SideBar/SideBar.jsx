import React from "react";
import FileItem from "../../component/FileItem/FileItem";
import { ReactComponent as LogoutIcon } from "../../assets/icons/logout.svg";
export default function SideBar() {
  return (
    <aside
      id="logo-sidebar"
      className=" w-[340px] h-screen fixed top-0 left-0 transition-transform -translate-x-full sidNavbar border-r border-gray-200 sm:translate-x-0 shadow-md"
      aria-label="Sidebar"
    >
      <div className="pt-16 pb-4 h-full flex flex-col justify-between">
        <div className={`px-6 pb-6 overflow-y-auto h-[calc(100vh-128px)] `}>
          <ul className="space-y-0 ">
            <FileItem
              fileName={"Android"}
              timeStamp={"14 sep 2020 7:37 am"}
              link={"#"}
            />
            <FileItem
              fileName={"AudioBooks"}
              timeStamp={"14 sep 2020 7:37 am"}
              link={"#"}
            />
            <FileItem
              fileName={"DCIM"}
              timeStamp={"14 sep 2020 7:37 am"}
              link={"#"}
            />
            <FileItem
              fileName={"Documents"}
              timeStamp={"14 sep 2020 7:37 am"}
              link={"#"}
            />
            <FileItem
              fileName={"Downloads"}
              timeStamp={"14 sep 2020 7:37 am"}
              link={"#"}
            />
            <FileItem
              fileName={"Movies"}
              timeStamp={"14 sep 2020 7:37 am"}
              link={"#"}
            />
            <FileItem
              fileName={"Notifications"}
              timeStamp={"14 sep 2020 7:37 am"}
              link={"#"}
            />
            <FileItem
              fileName={"Pictures"}
              timeStamp={"14 sep 2020 7:37 am"}
              link={"#"}
            />
            <FileItem
              fileName={"Podcasts"}
              timeStamp={"14 sep 2020 7:37 am"}
              link={"#"}
            />

          </ul>
        </div>
        <div className="px-6">
          <ul>
            <li className="font-semibold text-white text-xl flex gap-2 items-center cursor-pointer">
                <LogoutIcon />
                Logout
            </li>
          </ul>
        </div>
      </div>
    </aside>
  );
}
