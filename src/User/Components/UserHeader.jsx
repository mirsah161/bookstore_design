import { faUserCircle } from "@fortawesome/free-regular-svg-icons";
import { faSignOutAlt } from "@fortawesome/free-solid-svg-icons";
import React, { useContext, useEffect, useState } from "react";
import {
  FaInstagram,
  FaTwitter,
  FaFacebookSquare,
  FaUser,
  FaBars,
  FaTimes,
  FaUserCircle,
  FaSignOutAlt,
} from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import SERVER_URL from "../../services/baseURL";
import { userAuthContext } from "../../../context/AuthContext";



function Header() {

  const [token, setToken] = useState();
  const [profilePic, setProfilePic] = useState("");
  const [open, setOpen] = useState(false);
  const { setIsAuthorised } = useContext(userAuthContext)


  useEffect(() => {

    const token = sessionStorage.getItem('token');
    const user = JSON.parse(sessionStorage.getItem('user'));
    if (token) {
      setToken(token)
      setProfilePic(user.profile)
    }

  }, [])

  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    sessionStorage.clear();
    setToken("");
    setProfilePic("");
    setOpen(false)
    setIsAuthorised(false)
    navigate("/");
    
  }


  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-[#0B1120]/95 backdrop-blur-xl border-b border-gray-800">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* ========================================================= */}
        {/* 🔹 LEFT */}
        {/* ========================================================= */}

        <div className="flex items-center gap-3">

          <img
            src="/icon.jpg"
            alt="logo"
            className="w-10 h-10 rounded-xl object-cover"
          />

          <h2 className="text-xl font-bold text-white tracking-wide">
            BookNest
          </h2>

        </div>

        {/* ========================================================= */}
        {/* 🔹 CENTER NAV */}
        {/* ========================================================= */}

        <div className="hidden md:flex items-center gap-10">

          <a
            href="/"
            className="relative text-gray-300 hover:text-white transition text-sm font-medium group"
          >
            Home

            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
          </a>

          <button
            onClick={() => navigate('/all-books')}
            className="relative text-gray-300 hover:text-white transition text-sm font-medium group"
          >
            Books

            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
          </button>

          <button
            onClick={() => navigate('/user-careers')}
            className="relative text-gray-300 hover:text-white transition text-sm font-medium group"
          >
            Careers

            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
          </button>

          <button
            onClick={() => navigate('/contact')}
            className="relative text-gray-300 hover:text-white transition text-sm font-medium group"
          >
            Contact

            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
          </button>

        </div>

        {/* ========================================================= */}
        {/* 🔹 RIGHT */}
        {/* ========================================================= */}

        <div className="flex items-center gap-4">

          {/* 🔹 MOBILE MENU */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

          {!token ? (

            <button
              onClick={() => navigate('/login')}
              className="hidden sm:flex px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition text-white text-sm font-medium"
            >
              Login
            </button>

          ) : (

            <div className="relative z-[999]">

              {/* 🔹 PROFILE */}
              <div
                onClick={() => setOpen(!open)}
                className="w-10 h-10 rounded-full overflow-hidden cursor-pointer border-2 border-gray-700 hover:border-indigo-500 transition"
              >
                <img
                  src={`${SERVER_URL}/uploads/${profilePic}`}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>

              {/* ========================================================= */}
              {/* 🔹 DROPDOWN */}
              {/* ========================================================= */}

              {open && (

                <div className="absolute right-0 top-14 w-48 bg-[#111827] border border-gray-700 rounded-2xl shadow-2xl overflow-hidden">

                  <button
                    onClick={() => navigate('/profile')}
                    className="w-full flex items-center gap-3 px-5 py-4 text-sm text-gray-300 hover:bg-[#1E293B] transition"
                  >
                    <FaUserCircle className="text-indigo-400 text-lg" />
                    Profile
                  </button>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-5 py-4 text-sm text-red-400 hover:bg-red-500/10 transition"
                  >
                    <FaSignOutAlt />
                    Logout
                  </button>

                </div>

              )}

            </div>

          )}

        </div>

      </div>

      {/* ========================================================= */}
      {/* 🔹 MOBILE NAV */}
      {/* ========================================================= */}

      {menuOpen && (

        <div className="md:hidden bg-[#111827] border-t border-gray-800 px-6 py-5 flex flex-col gap-5">

          <a
            href="/"
            className="text-gray-300 hover:text-white transition"
          >
            Home
          </a>

          <button
            onClick={() => navigate('/all-books')}
            className="text-left text-gray-300 hover:text-white transition"
          >
            Books
          </button>

          <button
            onClick={() => navigate('/user-careers')}
            className="text-left text-gray-300 hover:text-white transition"
          >
            Careers
          </button>

          <button
            onClick={() => navigate('/contact')}
            className="text-left text-gray-300 hover:text-white transition"
          >
            Contact
          </button>

        </div>

      )}

    </div>
  );
}

export default Header;