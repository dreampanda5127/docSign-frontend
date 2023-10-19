import React from "react";
import { useNavigate } from "react-router-dom";
export default function Notfound ( ) {
    const navigate = useNavigate();
    function handleBack() {
        navigate(-1);
    }
    return <div className="">
        <div className="text-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <h1 className="text-5xl max-sm:text-2xl">404</h1>
            <div className="text-xl">Page Not Found</div>
            <button className="underline text-cyan-300" onClick={handleBack}>Back</button>
        </div>
    </div>
}