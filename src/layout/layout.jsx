import React, { useState, useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import Navbar from "./navbar";
import Sidebar from "./sidebar";
import Main from "./main";
import Navigation from "./navigation";

import { ReactComponent as DashbordIcon } from "../assets/icons/SideBar/dashbord.svg";
import { ReactComponent as HomeIcon } from "../assets/icons/SideBar/home.svg";
import { ReactComponent as DocumentIcon } from "../assets/icons/SideBar/document.svg";
import { ReactComponent as BellIcon } from "../assets/icons/SideBar/notifyBell.svg";
import { ReactComponent as FolderIcon } from "../assets/icons/SideBar/folder.svg";
import { ReactComponent as ProfileIcon } from "../assets/icons/SideBar/profile.svg";
import { ReactComponent as GearIcon } from "../assets/icons/SideBar/gear.svg";

export default function Layout() {
  const user = useSelector(u => u.user?.user);
  const navigate = useNavigate();
  useEffect(() => {
    if(!user) {
      navigate('/login');
    }
  }, [])

  const paths = useSelector(d => d.global?.paths);
  const [toggle, setToggle] = useState(false);
  const links = [
    { icon: <DashbordIcon/>, label: 'Dashboard', link: ''},
    { icon: <HomeIcon/>, label: 'Home', link: 'home'},
    { icon: <DocumentIcon/>, label: 'Documents', link: 'documents'},
    { icon: <BellIcon/>, label: 'Notification', link: 'notification'},
    { icon: <FolderIcon/>, label: 'Folders', link: 'folders'},
    { icon: <ProfileIcon/>, label: 'Profile', link: 'profile'},
    { icon: <GearIcon/>, label: 'Settings', link: 'settings '},
  ]
  return (<div>
      {/* navbar */}
      <Navbar onToggle={ () => setToggle(!toggle) }/>
      {/* sidebar */}
      <Sidebar open={ toggle }>
        <div className="pt-10">
          {
            links.map((d, index) => 
              <NavLink onClick={ () => setToggle(false) } key={index} className={ ({ isActive }) => isActive ? `flex justify-start items-center gap-6 text-white bg-white bg-opacity-30 hover:bg-white hover:bg-opacity-20 px-6 py-4 cursor-pointer`: `flex justify-start items-center gap-6 text-white hover:bg-white hover:bg-opacity-20 px-6 py-4 cursor-pointer` }  to={d.link}  >
                { d.icon } <span className={` text-xl `}>{ d.label }</span>
              </NavLink>
            )
          }
        </div>
      </Sidebar>
      {/* main */}
      <Main className={`h-full overflow-clip`}> 
        { paths && paths.length > 0 && <Navigation/> }
        <Outlet /> {/* This will render nested routes */}
      </Main>
    </div>
  );
}
