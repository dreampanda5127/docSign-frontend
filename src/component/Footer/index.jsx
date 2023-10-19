import React from "react";

const Footer = () => {
    return <div className="absolute bottom-0 left-0 w-full">
        <div className="px-10 py-6 flex justify-between items-end">
            <span className="text-grey-300">20 items</span>
            <button className={`rounded-md px-10 py-2 bg-gradient-to-r from-blue-500 to-blue-300 text-white`}>Add items</button>
         </div>
    </div>
}

export default Footer;