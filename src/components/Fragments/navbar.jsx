import React from "react";
import { Link, Navigate } from "react-router-dom";
import Nav from "../Elements/input/link";
import NavbarLayout from "../Layouts/NavbarLayout";
import { useNavigate } from "react-router-dom";
import Bu from "../Elements/Button/Btn";

const email = localStorage.getItem("email");

const Navbar = () => {

  const navigate = useNavigate();

  const RemovePw = () => {
    localStorage.removeItem(`email`);
    localStorage.removeItem(`Password`);
    navigate("/login");
  }

  return (
      <>
    <ul className="flex gap-6">
        {email}
    </ul>
    <Bu variant= "bg-gray-600 p-8 rounded" text="Logout" onClick={RemovePw}></Bu>

       </>
    
    );
};

export default Navbar;

