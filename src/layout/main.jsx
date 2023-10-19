import React from "react";

export default function Main ( props ) {
    const { children, className } = props;
    return <div className={`ml-[340px] max-md:ml-0 pt-[65px] h-screen` }>
        <div className={`${className ? className: '' } relative overflow-clip `}>
            {
                children
            }
        </div>
    </div>
}
