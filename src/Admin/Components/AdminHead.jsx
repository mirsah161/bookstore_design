import React, { useContext, useState } from "react";
import {
  FaUser,
  FaBars,
  FaTimes,
  FaSignOutAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { userAuthContext } from "../../../context/AuthContext";



function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { setIsAuthorised } = useContext(userAuthContext)

  const handleLogout = () => {
    sessionStorage.clear();
    setIsAuthorised(false)
    navigate("/");
  }

  return (
    <div className="w-full shadow-md fixed top-0 left-0 z-50">

      {/* 🔹 TOP BAR */}
      <div className="relative flex items-center px-6 py-3 bg-gray-100">

        {/* Logo + mobile title */}
        <div className="flex items-center gap-2">
          <img
            src="/icon.jpg"
            alt="logo"
            className="w-10 h-10 object-cover rounded-md"
          />

          <h2 className="text-xl font-bold sm:hidden">
            Bookstore
          </h2>
        </div>

        {/* Center Title */}
        <h2 className="hidden sm:block absolute left-1/2 -translate-x-1/2 text-2xl font-bold tracking-wide">
          Bookstore
        </h2>

        {/* Logout button (always visible) */}
        <div className="ml-auto">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-black text-white px-4 py-1.5 rounded-lg hover:bg-gray-800">
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </div>

      {/* 🔹 SECOND BAR (ONLY MOVING TEXT) */}
      <div className="bg-gray-900 text-white py-3 overflow-hidden">

        <div className="whitespace-nowrap animate-marquee px-6">
          Welcome, Admin! You're all set to manage and monitor the system.
          Let's get to work 🚀
        </div>

      </div>

    </div>
  );
}

export default Header;