import { useContext, useState } from "react";
import { FaUser, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { googleLoginAPI, loginAPI, registerAPI } from "../services/allAPI";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode"
import { userAuthContext } from "../../context/AuthContext";


function Auth({ isLogin }) {
  const { setIsAuthorised } = useContext(userAuthContext)
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate()
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: ""
  })
  console.log(userData)

  const handleRegister = async () => {
    const { name, email, password } = userData;
    if (name && email && password) {

      try {

        const result = await registerAPI(userData);
        console.log(result);

        if (result.status == 200) {
          toast.success("Register Successfully!! please login");
          navigate("/login")
          setUserData({
            name: "",
            email: "",
            password: ""
          })
        }
        else if (result.status == 409) {
          toast.warning(result.response.data);
          navigate('/login');
          setUserData({
            name: "",
            email: "",
            password: ""
          })
        }

      } catch (err) {
        console.log(err);

      }

    } else {
      toast.warning("Fill the form completely")
    }

  }

  const handleLogin = async () => {
    const { email, password } = userData;

    if (email && password) {
      try {
        const result = await loginAPI(userData);
        if (result.status == 200) {

          toast.success("Login Successfull");
          sessionStorage.setItem("user", JSON.stringify(result.data.user));
          sessionStorage.setItem("token", result.data.token)
          setIsAuthorised(true)
          setTimeout(() => {
            result.data.user.role == 'User' ? navigate('/') : navigate('/dashboard')
          }, 3000);
        }
        else if (result.status == 404) {
          toast.warning(result.response.data);
          setUserData({
            name: "",
            email: "",
            password: ""
          })
        } else {
          console.log("something went wrong");
          setUserData({
            name: "",
            email: "",
            password: ""
          })
        }

      } catch (err) {
        console.log(err);

      }

    } else {
      toast.warning("Enter Email and Password")
    }
  }

  const handleGoogleLogin = async (credentialResponse) => {
    const details = jwtDecode(credentialResponse.credential);
    const result = await googleLoginAPI({ name: details.name, email: details.email, password: 'googlepswd', profile: details.picture });
    console.log(result);
    if (result.status == 200) {
      toast.success("Login Successfull");
      sessionStorage.setItem("user", JSON.stringify(result.data.user));
      sessionStorage.setItem("token", result.data.token)
      setIsAuthorised(true)
      setTimeout(() => {
        result.data.user.role == 'User' ? navigate('/') : navigate('/dashboard')
      }, 3000);
    } else {
      toast.warning("Login Error")
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center relative px-4"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2070&auto=format&fit=crop')",
      }}
    >

      {/* 🔹 Dark Overlay */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-[2px]"></div>

      {/* 🔹 Auth Container */}
      <div className="relative z-10 w-full max-w-md bg-[#111827]/95 border border-gray-800 shadow-2xl rounded-3xl p-8 text-white">

        {/* 🔹 Top Glow */}
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-600/20 rounded-full blur-3xl"></div>

        {/* 🔹 Header */}
        <div className="relative text-center mb-8">

          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg mb-4">
            <FaUser className="text-2xl text-white" />
          </div>

          <h2 className="text-3xl font-bold tracking-wide">
            {isLogin ? "Welcome Back" : "Join BookNest"}
          </h2>

          <p className="text-sm text-gray-400 mt-2 leading-relaxed">
            {isLogin
              ? "Login to explore, buy and sell books effortlessly."
              : "Create your account and start your reading journey today."}
          </p>

        </div>

        {/* 🔹 Form */}
        <div className="relative">

          {/* Username */}
          {!isLogin && (
            <input
              value={userData.name}
              onChange={(e) =>
                setUserData({ ...userData, name: e.target.value })
              }
              type="text"
              placeholder="User Name"
              className="w-full mb-4 px-4 py-3 rounded-xl bg-[#1F2937] border border-gray-700 placeholder-gray-500 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
            />
          )}

          {/* Email */}
          <input
            value={userData.email}
            onChange={(e) =>
              setUserData({ ...userData, email: e.target.value })
            }
            type="email"
            placeholder="Email Address"
            className="w-full mb-4 px-4 py-3 rounded-xl bg-[#1F2937] border border-gray-700 placeholder-gray-500 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
          />

          {/* Password */}
          <div className="relative mb-4">

            <input
              value={userData.password}
              onChange={(e) =>
                setUserData({ ...userData, password: e.target.value })
              }
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="w-full px-4 py-3 pr-12 rounded-xl bg-[#1F2937] border border-gray-700 placeholder-gray-500 text-white outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
            />

            <button
              type="button"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <FaEyeSlash size={18} />
              ) : (
                <FaEye size={18} />
              )}
            </button>

          </div>

          {/* 🔹 Main Button */}
          <button
            onClick={isLogin ? handleLogin : handleRegister}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 font-semibold hover:scale-[1.02] transition duration-300 shadow-lg"
          >
            {isLogin ? "Login" : "Create Account"}
          </button>

          {/* 🔹 Google Login */}
          {!isLogin && (
            <div className="mt-4 flex justify-center">
              <GoogleLogin
                onSuccess={(credentialResponse) => {
                  console.log(credentialResponse);
                  handleGoogleLogin(credentialResponse);
                }}
                onError={() => {
                  console.log("Login Failed");
                }}
              />
            </div>
          )}

          {/* 🔹 Bottom Text */}
          <p className="text-sm mt-6 text-center text-gray-400">

            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <span
              onClick={() =>
                navigate(isLogin ? "/register" : "/login")
              }
              className="ml-2 text-blue-400 hover:text-blue-300 font-semibold cursor-pointer transition"
            >
              {isLogin ? "Register" : "Login"}
            </span>

          </p>

        </div>

      </div>

      {/* 🔹 Toast */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        theme="dark"
      />

    </div>
  );
}

export default Auth