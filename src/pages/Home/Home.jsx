import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col gap-5 justify-center items-center w-full h-screen">
      <Link to="/login">Login</Link>
      <Link to="/signup">Signup</Link>
      <Link to="/verfication1">Verfication1</Link>
      <Link to="/verfication2">Verfication2</Link>
      <Link to="/verfication3">Verfication3</Link>
      <Link to="/contact-us">Contact-us</Link>

      <Link to="/files">files</Link>
      <Link to="/profile">Profile</Link>

      <Link to="/dashbord">Dashbord</Link>
    </div>
  );
}
