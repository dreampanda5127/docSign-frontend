import { useState } from "react";
import { Link } from "react-router-dom";

import leftArrow from "../assets/icons/leftarrow.svg";
import rightArrow from "../assets/icons/rightArrow.svg";
import { ReactComponent as DownIcon } from "../assets/icons/downWhite.svg";
import { ReactComponent as ProfileIcon } from "../assets/icons/Dashbord/blackProfile.svg";
import { ReactComponent as DashboardIcon } from "../assets/icons/Dashbord/blackDashbord.svg";
import { ReactComponent as SettingsIcon } from "../assets/icons/Dashbord/blackGear.svg";
import { ReactComponent as LogoutIcon } from "../assets/icons/Dashbord/blackLogout.svg";

export default function Navbar (props) {
  const { onToggle } = props;
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    { icon: <ProfileIcon className="stroke-black"/>, label: 'Profile', link: '/profile' },
    { icon: <SettingsIcon className="stroke-black"/>, label: 'Setting', link: '/setting' },
    { icon: <DashboardIcon className="stroke-black"/>, label: 'Dashboard', link: '/' },
    { icon: <LogoutIcon className="stroke-black"/>, label: 'Logout', link: '/login' },
  ]

  return (
    <nav className="z-50 w-full fixed navBackground shadow-md">
      <div className="mx-auto px-3 xl:px-6 lg:px-6 md:px-6 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button
              data-drawer-target="logo-sidebar"
              data-drawer-toggle="logo-sidebar"
              aria-controls="logo-sidebar"
              type="button"
              className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-white-100 hover:bg-opacity-20 focus:outline-none focus:ring-2 focus:bg-white focus:bg-opacity-10 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
              onClick={ onToggle }
            >
              <img src="/icons/bar.png"/>
            </button>
            <div className="flex gap-10 max-sm:hidden">
              <Link to={"/"}>
                {" "}
                <img src={leftArrow} alt="icon" />
              </Link>
              <img src={rightArrow} alt="icon" />
            </div>
          </div>
          <div className="relative" tabIndex={1} onBlur={ () => {
            setTimeout(() => {
              setIsOpen(false);
            }, 200); 
          } }>
            <button
              className={`bg-paste_c-200 border border-white/10 flex items-center gap-2 text-white py-2 pr-4 pl-2 rounded-lg font-semibold text-xs cursor-pointer`}
              onClick={() => setIsOpen(!isOpen)}
            >
              <img src="/images/nav/avatar.png" alt="profile" />
              Alice Michael
              <DownIcon className="w-2 h-2" />
            </button>
            {isOpen && (
              <ul className="absolute  text-black top-[100%] left-0 bg-white w-full rounded-[5px] border-2 border-paste_c-500 ">
                {
                  links.map((d, index) => 
                    <Link to={d.link} key={index}>
                      <li className="flex items-center gap-3 border-b border-primary py-2 px-3 hover:bg-cyan-200">
                        { d.icon } <span>{ d.label } </span>
                      </li>
                    </Link>
                  )
                }
              </ul>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};


