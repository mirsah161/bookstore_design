import React, { useEffect, useState } from 'react'
import Header from '../Components/AdminHead'
import Sidebar from '../Components/AdminSidebar'
import { getJobAppAPI, updateProfileAPI } from '../../services/allAPI';
import { FaCamera, FaEye, FaEyeSlash } from 'react-icons/fa';
import SERVER_URL from '../../services/baseURL';
import { ToastContainer, toast } from 'react-toastify';

function Settings() {

  const [adminData, setAdminData] = useState({
    name: "",
    cpswd: "",
    npswd: "",
    profile: ""
  })

  const [preview, setPreview] = useState("");
  const [showPassword, setShowPassword] = useState(false);


  const [existingDp, setExistingDp] = useState("")

  useEffect(() => {
    const user = JSON.parse(sessionStorage.getItem('user'));
    setAdminData({
      name: user.name,
      cpswd: user.password,
      npswd: "",
      profile: ""
    })
    setExistingDp(user.profile)
  }, [])

  const handleProfileUdate = async () => {
    const token = sessionStorage.getItem('token')
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const { name, cpswd, npswd } = adminData;
    if (name && cpswd && npswd) {
      try {
        const reqBody = new FormData();
        reqBody.append("name", adminData.name);
        reqBody.append("password", adminData.npswd);

        if (adminData.profile) {
          reqBody.append("profile", adminData.profile);
        }

        const result = await updateProfileAPI(reqBody, reqHeader)
        if (result.status == 200) {
          sessionStorage.setItem("user", JSON.stringify(result.data));
          toast.success("profile updated successfully")
          window.dispatchEvent(new Event("profileUpdated"));
          reset();
        }
      }
      catch (err) {
        console.log(err)
      }
    } else {
      toast.warning("please fill all the fields")
    }
  }

  const reset = () => {
    const user = JSON.parse(sessionStorage.getItem('user'));
    setAdminData({
      name: user.name,
      cpswd: user.password,
      npswd: "",
      profile: ""
    })
  }

  const handleImgUpload = (e) => {

    setPreview(URL.createObjectURL(e.target.files[0]))

    setAdminData({
      ...adminData,
      profile: e.target.files[0],
    })
  }
  return (
    <div className="min-h-screen">


      <Header />


      <div className="flex">

        <Sidebar />

        <div className="flex-1 ml-0 md:ml-64 pt-20 p-6">
          <div className="pt-16 px-8 md:px-12 bg-gray-50 min-h-screen">


            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

              {/* 🔹 LEFT SIDE */}
              <div className="max-w-lg">
                <h2 className="text-3xl font-bold mb-10 text-gray-800">
                  Settings
                </h2>

                <p className="text-gray-600 leading-relaxed">
                  Manage your account settings, update your personal information,
                  and keep your profile secure. A well-maintained profile helps
                  ensure a seamless experience across the platform.
                </p>

                <p className="text-gray-600 mt-4 leading-relaxed">
                  Use a strong password and update it regularly. You can edit your
                  profile details or reset your password anytime from this panel.
                </p>
              </div>

              {/* 🔹 RIGHT SIDE CARD */}
              <div className="bg-white/90 backdrop-blur rounded-2xl shadow-lg p-8 border border-gray-200">

                {/* ========================================================= */}
                {/* 🔸 PROFILE */}
                {/* ========================================================= */}

                <div className="flex items-center gap-5 mb-8">

                  {/* IMAGE CONTAINER */}
                  <div className="relative group">

                    <img
                      src={preview
                        ? preview
                        : existingDp
                          ? `${SERVER_URL}/uploads/${existingDp}`
                          : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDYFn7ATXmLJseMw9gJz4GD9RvL9ARZpDZRw&s"
                      }
                      alt="profile"
                      className="w-20 h-20 rounded-full object-cover ring-4 ring-gray-200"
                    />

                    {/* HOVER EDIT */}
                    <label className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition cursor-pointer">

                      <FaCamera className="text-white text-lg" />

                      <input
                        type="file"
                        hidden
                        accept="image/*"
                        onChange={(e) => handleImgUpload(e)}
                      />

                    </label>

                  </div>

                  {/* USER DETAILS */}
                  <div>
                    <h4 className="font-semibold text-gray-800 text-lg">
                      {`${adminData.name.charAt(0).toUpperCase()}${adminData.name.slice(1)}`}
                    </h4>

                    <p className="text-sm text-gray-500">
                      Administrator
                    </p>
                  </div>

                  {/* EDIT BUTTON */}
                  <button className="ml-auto text-sm px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-100 transition">
                    Edit
                  </button>

                </div>

                {/* ========================================================= */}
                {/* 🔸 FORM */}
                {/* ========================================================= */}

                <div className="flex flex-col gap-5">

                  <input
                    onChange={(e) =>
                      setAdminData({ ...adminData, name: e.target.value })
                    }
                    value={adminData.name}
                    type="text"
                    placeholder="Username"
                    className="bg-gray-100 px-4 py-3 rounded-xl outline-none focus:ring-2 focus:ring-black transition"
                  />


                  <div className="relative mb-4">

                    <input
                      value={adminData.cpswd}
                      onChange={(e) =>
                        setAdminData({ ...adminData, cpswd: e.target.value })
                      }
                      type={showPassword ? "text" : "password"}
                      placeholder="Current Password"
                      className="w-full bg-gray-100 px-4 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-black transition"
                    />

                    <button
                      type="button"
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-500 transition"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <FaEyeSlash size={18} />
                      ) : (
                        <FaEye size={18} />
                      )}
                    </button>

                  </div>

                  <div className="relative mb-4">

                    <input
                      value={adminData.npswd}
                      onChange={(e) =>
                        setAdminData({ ...adminData, npswd: e.target.value })
                      }
                      type={showPassword ? "text" : "password"}
                      placeholder="New Password"
                      className="w-full bg-gray-100 px-4 py-3 rounded-xl border border-gray-300 outline-none focus:ring-2 focus:ring-black transition"
                    />

                    <button
                      type="button"
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-500 transition"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <FaEyeSlash size={18} />
                      ) : (
                        <FaEye size={18} />
                      )}
                    </button>

                  </div>


                  {/* BUTTONS */}
                  <div className="flex gap-4 mt-6">

                    <button
                      onClick={reset}
                      className="flex-1 py-3 rounded-xl border border-gray-300 hover:bg-gray-100 transition"
                    >
                      Reset
                    </button>

                    <button
                      onClick={handleProfileUdate}
                      className="flex-1 py-3 rounded-xl bg-gradient-to-r from-black to-gray-800 text-white shadow-md hover:opacity-90 transition">
                      Update
                    </button>

                  </div>

                </div>

              </div>

            </div>
          </div>
        </div>

      </div>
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

  )
}

export default Settings