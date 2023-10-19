import React from "react";
import { Link } from "react-router-dom";
import { ReactComponent as LogoutIcon } from "../assets/icons/logout.svg";

export default function Sidebar ( props ) {
    const { children, open } = props; 
    return <div className={`w-[340px] max-md:w-full z-10 h-screen fixed top-0 left-0 transition-transform max-md:-translate-x-full ${ open ? 'max-md:translate-x-0' : '' } sidNavbar border-r border-gray-200 translate-x-0 lg:translate-x-0 shadow-md `}>
        <div className={ `pt-16 h-full flex flex-col justify-between` }>
            <div className={ `overflow-y-auto h-[calc(100vh-128px)] ` }>
                { children }
            </div>
            <Link className={ `text-white flex gap-6 items-center cursor-pointer px-6 py-4 hover:bg-white hover:bg-opacity-10` } to={'/login'}>
                <LogoutIcon/> <span className="text-2xl">Logout</span> 
            </Link>
        </div>
    </div>
}

