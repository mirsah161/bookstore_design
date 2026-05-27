import React, { useEffect, useState } from "react";
import {
  FaTachometerAlt,
  FaBook,
  FaUsers,
  FaShoppingCart,
  FaBars,
} from "react-icons/fa";
import { IoMdHome, IoMdSettings } from "react-icons/io";
import { useNavigate, useLocation } from "react-router-dom";
import SERVER_URL from "../../services/baseURL";

function AdminSideBar() {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const [adminData, setAdminData] = useState({
    name: "",
    profile: "",
  })

  useEffect(() => {

    const loadUser = () => {
      const admin = JSON.parse(sessionStorage.getItem('user'));

      if (admin) {
        setAdminData({
          name: admin.name,
          profile: admin.profile
        });
      }
    }

    loadUser();

    window.addEventListener("profileUpdated", loadUser);

    return () => {
      window.removeEventListener("profileUpdated", loadUser);
    }

  }, []);


  const menu = [
    { name: "Home", icon: <IoMdHome />, path: "/dashboard" },
    { name: "Books", icon: <FaBook />, path: "/resources" },
    { name: "Careers", icon: <FaUsers />, path: "/admin-careers" },
    { name: "Settings", icon: <IoMdSettings />, path: "/settings" },
  ];

  return (
    <>
      {/* 🔹 Mobile Toggle Button */}
      <div className="md:hidden fixed top-24 left-4 z-50">
        <FaBars
          className="text-2xl cursor-pointer text-black"
          onClick={() => setOpen(!open)}
        />
      </div>

      {/* 🔹 Sidebar */}
      <div
        className={`bg-gray-700 text-white fixed left-0 top-[88px] 
        h-[calc(100vh-88px)] transition-all duration-300 z-40
        ${open ? "w-64" : "w-0 md:w-64"} overflow-hidden pt-10`}
      >

        {/* 🔹 Admin Profile */}
        <div className="flex items-center gap-3 p-6 border-b border-gray-700">
          <img
            src={`${SERVER_URL}/uploads/${adminData.profile}`}
            alt="admin"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="text-sm font-semibold">{adminData.name}</h3>
            <p className="text-xs text-gray-400">Administrator</p>
          </div>
        </div>

        {/* 🔹 Menu */}
        <div className="flex flex-col mt-4">
          {menu.map((item, index) => {
            const isActive = location.pathname === item.path;

            return (
              <div
                key={index}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-4 px-6 py-3 cursor-pointer transition
                  ${isActive ? "bg-gray-700" : "hover:bg-gray-800"}
                `}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-sm font-medium">{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export default AdminSideBar;