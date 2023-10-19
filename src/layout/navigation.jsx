import React, { useEffect } from "react";
import { useSelector } from 'react-redux';
import { NavLink } from "react-router-dom";
export default function Navigation( props ) {
    const paths = useSelector(d => d.global?.paths);
    return <div className={`border-b-4 border-b-paste_c-500 px-10 max-sm:px-4 py-4 flex justify-between items-center flex-nowrap overflow-x-auto`}> 
        {/* bread crumb */}
        <div className={ `flex justify-start items-center gap-8 max-sm:gap-6` }>
            {
                paths?.map((d, index) => 
                    <span key={index}  className={ `flex items-center gap-4 max-sm:gap-2 text-xl max-sm:text-sm` }>
                        <img src="/icons/angle-right.png" className={ ``}/> 
                        <NavLink className={ `${({isActive}) => isActive ? 'text-cyan-500' : 'text-black'} whitespace-nowrap before:hidden after:hidden` } to={ d.link } end={ true }>{ d.label || "" }</NavLink>
                    </span>
                )
            }
        </div>

        <div className={ `w-[250px] flex rounded-3xl bg-gray-300 justify-between max-sm:hidden` }>
            <input className={ `flex-grow bg-transparent rounded-3xl px-3 w-[calc(100%-35px)]` } placeholder="Search"/>
            <button className="flex justify-between items-center rounded-full w-[35px] flex-shrink-0 h-[35px] bg-cyan-400 bg-opacity-70 p-2">
                <img src="/icons/search.png"/>
            </button>
        </div>

    </div>
} 