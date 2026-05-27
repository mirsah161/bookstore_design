import React, { useState, useEffect } from "react";
import { FaCamera, FaEdit, FaEye, FaEyeSlash, FaSignOutAlt } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import { addBookAPI, delBookAPI, getBookStatusAPI, getPurchaseAPI, makePaymentAPI, updateProfileAPI } from "../../services/allAPI";
import { useNavigate } from "react-router-dom";
import SERVER_URL from "../../services/baseURL";



function UserProfile() {

  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState("sell");
  const [preview, setPreview] = useState("")
  const [previewList, setPreviewList] = useState([])
  const navigate = useNavigate();
  const [bookStatusData, setBookStatusData] = useState([]);
  const [userData, setUserData] = useState({
    name: "",
    cpswd: "",
    npswd: "",
    profile: ""
  })

  const [dpPreview, setDpPreview] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [existingDp, setExistingDp] = useState("")
  const [history, setHistory] = useState([])


  const [user, setUser] = useState({
    name: "",
    image: ""
  });

  const [token, setToken] = useState();
  const [profilePic, setProfilePic] = useState();
  const [formData, setFormData] = useState(user);
  const [bookData, setBookData] = useState({
    title: "",
    author: "",
    noOfPages: "",
    language: "",
    publisher: "",
    category: "",
    isbn: "",
    price: "",
    disPrice: "",
    img: "",
    uploadImg: [],
    abstract: ""
  })


  useEffect(() => {
    const token = sessionStorage.getItem('token');
    const user = JSON.parse(sessionStorage.getItem('user'));
    setUserData({
      name: user.name,
      cpswd: user.password,
      npswd: "",
      profile: ""
    })
    setExistingDp(user.profile)

    if (activeTab == 'history') {
      getPurchaseHistory();
    } else if (activeTab == 'status') {
      getBookStatus();
    }




    document.body.style.overflow = showModal ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [showModal, activeTab]);

  const getBookStatus = async () => {
    const token = sessionStorage.getItem('token');
    const reqHeader = {
      "Authorization": `bearer ${token}`
    }
    try {
      const result = await getBookStatusAPI(reqHeader)
      if (result.status == 200) {

        setBookStatusData(result.data)
      }
    } catch (err) {
      console.log(err)
    }
  }

 

  const getPurchaseHistory = async () => {
    const token = sessionStorage.getItem('token');
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await getPurchaseAPI(reqHeader)
      if (result.status == 200) {

        setHistory(result.data)
      }
    } catch (err) {
      console.log(err)
    }
  }

  const handleProfileUpdate = async () => {
    const token = sessionStorage.getItem('token')
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    const { name, cpswd, npswd } = userData;
    if (name && cpswd && npswd) {
      try {
        const reqBody = new FormData();
        reqBody.append("name", userData.name);
        reqBody.append("password", userData.npswd);

        if (userData.profile) {
          reqBody.append("profile", userData.profile);
        }

        const result = await updateProfileAPI(reqBody, reqHeader)
        if (result.status == 200) {
          sessionStorage.setItem("user", JSON.stringify(result.data));
          setShowModal(false)
        }
      }
      catch (err) {
        console.log(err)
      }
    } else {
      toast.warning("please fill all the fields")
    }
  }

  const handleLogout = () => {
    sessionStorage.clear();
    setToken("");
    setProfilePic("");
    navigate("/");
  }



  const handleUploadImage = (e) => {
    setBookData({ ...bookData, uploadImg: [...bookData.uploadImg, e.target.files[0]] })
    const url = URL.createObjectURL(e.target.files[0]);
    setPreview(url);
    setPreviewList([...previewList, url])
  }

  const handleChange = (e) => {

    const { name, value } = e.target



    setBookData({
      ...bookData,
      [name]: value
    })

  }



  const handleReset = () => {
    setBookData({
      title: "",
      author: "",
      noOfPages: "",
      language: "",
      publisher: "",
      category: "",
      isbn: "",
      price: "",
      disPrice: "",
      img: "",
      uploadImg: [],
      abstract: ""
    })
  }

  const handleImgUpload = (e) => {

    setPreview(URL.createObjectURL(e.target.files[0]))

    setUserData({
      ...userData,
      profile: e.target.files[0],
    })
  }

  const handleFormSubmit = async () => {


    const { title, author, noOfPages, language, publisher, category, isbn, price, disPrice, img, uploadImg, abstract } = bookData;
    console.log(bookData)


    if (title && author && noOfPages && language && publisher && category && isbn && price && disPrice && img && abstract && uploadImg.length > 0) {

      const token = sessionStorage.getItem('token');
      console.log(token)
      const reqHeader = {
        "Authorization": `bearer ${token}`
      }

      const reqBody = new FormData();
      for (let key in bookData) {
        if (key != 'uploadImg') {
          reqBody.append(key, bookData[key])
        } else {
          bookData.uploadImg.forEach(img => {
            reqBody.append("uploadImg", img);
          })
        }
      }

      try {
        const result = await addBookAPI(reqBody, reqHeader);
        if (result.status == 200) {
          toast.success("Book added Successfully");
          handleFormSubmit();
        }
        if (result.status == 409) {
          toast.error(result.data)
          handleReset();
        }
      } catch (err) {
        console.log(err)
      }
    } else {
      toast.warning("Please fill all fields")

    }
  }

  const reset = () => {
    const user = JSON.parse(sessionStorage.getItem('user'));
    setUserData({
      name: user.name,
      cpswd: user.password,
      npswd: "",
      profile: ""
    })
  }


  const delBook = async (id) => {

    let token = sessionStorage.getItem('token')
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await delBookAPI(reqHeader, id);

      if (result.status === 200) {
        toast.success(result.data);
        getBookStatus();
      }
    } catch (err) {
      console.log(err);
    }
  };



  return (
    <div className="pt-20 bg-gray-900 min-h-screen text-gray-200">

      <div className="max-w-5xl mx-auto px-6">

        {/* 🔹 PROFILE HEADER */}
        <div className="flex items-center justify-between bg-gray-800 p-6 rounded-xl shadow border border-gray-700">

          {/* 🔹 LEFT */}
          <div className="flex items-center gap-5">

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

            <div>
              <h2 className="text-2xl font-semibold text-white">
                {userData.name}
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                Book Lover 📚
              </p>
            </div>

          </div>

          {/* 🔹 RIGHT ACTIONS */}
          <div className="flex items-center gap-3">

            {/* EDIT PROFILE */}
            <button
              onClick={() => setShowModal(true)}
              className="w-11 h-11 rounded-full bg-gray-700 hover:bg-indigo-600 transition flex items-center justify-center"
            >
              <FaEdit className="text-white" />
            </button>

            {/* LOGOUT */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 transition text-sm font-medium shadow-lg shadow-red-500/20"
            >
              <FaSignOutAlt />
              Logout
            </button>

          </div>

        </div>

        {/* 🔹 TABS */}
        <div className="mt-8 bg-gray-800 rounded-xl shadow border border-gray-700 p-2">

          <div className="flex gap-2">

            {[
              { key: "sell", label: "Sell Books" },
              { key: "status", label: "Book Status" },
              { key: "history", label: "Purchase History" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 py-3 rounded-lg text-sm font-medium transition
          
          ${activeTab === tab.key
                    ? "bg-blue-600 text-white shadow"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }
        
        `}
              >
                {tab.label}
              </button>
            ))}

          </div>

        </div>

        {/* 🔹 CONTENT */}
        <div className="mt-6 bg-gray-800 border border-gray-700 rounded-xl shadow p-8">

          {activeTab === "sell" && (
            <div className="max-w-4xl mx-auto">

              <h3 className="text-xl font-semibold mb-6 text-white">
                Add Book Details
              </h3>

              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">


                {[
                  { placeholder: "Title", name: "title" },
                  { placeholder: "Author", name: "author" },
                  { placeholder: "No. of Pages", name: "noOfPages" },
                  { placeholder: "Language", name: "language" },
                  { placeholder: "Publisher", name: "publisher" },
                  { placeholder: "Category", name: "category" },
                  { placeholder: "ISBN", name: "isbn" },
                  { placeholder: "Price ($)", name: "price" },
                  { placeholder: "Discount Price ($)", name: "disPrice" },
                  { placeholder: "Image URL", name: "img" }
                ].map((item, i) => (
                  <input
                    key={i}
                    type={
                      item.placeholder.includes("Price") ||
                        item.placeholder.includes("Pages")
                        ? "number"
                        : "text"
                    }
                    placeholder={item.placeholder}
                    name={item.name}
                    value={bookData[item.name]}
                    onChange={handleChange}
                    className="bg-gray-900 border border-gray-600 px-4 py-3 rounded-lg 
                    text-white placeholder-gray-400 
                    focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                ))}

                <div className="md:col-span-2">

                  {/* Hidden File Input */}
                  <input
                    type="file"
                    name="uploadImg"
                    multiple
                    onChange={handleUploadImage}
                    id="bookImage"
                    className="hidden"
                  />

                  {
                    bookData.uploadImg.length > 0 ? (

                      /* IMAGE PREVIEW SECTION */
                      <div className="border-2 border-dashed border-gray-600 rounded-xl p-4 bg-gray-900">

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

                          {
                            bookData.uploadImg.map((file, index) => (

                              <div
                                key={index}
                                className="relative rounded-lg overflow-hidden border border-gray-700"
                              >

                                <img
                                  src={URL.createObjectURL(file)}
                                  alt="preview"
                                  className="w-full h-40 object-cover"
                                />

                                <p className="text-xs text-gray-300 p-2 truncate">
                                  {file.name}
                                </p>

                              </div>

                            ))
                          }

                        </div>

                        {/* ADD MORE BUTTON */}
                        {bookData.uploadImg.length != 3 && <label
                          htmlFor="bookImage"
                          className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 
          text-white px-4 py-2 rounded-lg cursor-pointer transition"
                        >
                          + Add More Images
                        </label>}

                      </div>

                    ) : (

                      /* DEFAULT UPLOAD UI */
                      <label htmlFor="bookImage" className="block w-full cursor-pointer">

                        <div
                          className="flex flex-col items-center justify-center 
          h-40 border-2 border-dashed border-gray-600 rounded-xl 
          bg-gray-900 hover:bg-gray-800 transition"
                        >

                          <img
                            src="https://cdn-icons-png.flaticon.com/512/1829/1829586.png"
                            alt="upload"
                            className="w-12 h-12 mb-3 opacity-80"
                          />

                          <p className="text-gray-300 text-sm">
                            Click to upload book image
                          </p>

                          <p className="text-gray-500 text-xs mt-1">
                            PNG, JPG up to 5MB
                          </p>

                        </div>

                      </label>

                    )
                  }

                </div>

                {/* Abstract */}
                <textarea
                  value={bookData.abstract}
                  name="abstract"
                  onChange={handleChange}
                  rows="3"
                  placeholder="Abstract / Description"
                  className="md:col-span-2 bg-gray-900 border border-gray-600 px-4 py-3 rounded-lg 
          text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                />

                {/* BUTTONS */}
                <div className="md:col-span-2 flex justify-end gap-4 mt-4">

                  <button
                    type="reset"
                    onClick={handleReset}
                    className="px-5 py-2 rounded-lg border border-gray-500 text-gray-300 hover:bg-gray-700 transition"
                  >
                    Reset
                  </button>

                  <button
                    type="button"
                    onClick={handleFormSubmit}
                    className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition shadow-md"
                  >
                    Submit
                  </button>

                </div>

              </form>
            </div>
          )}

          {activeTab === "status" && (
            <div className="mt-6 max-w-5xl mx-auto px-4">

              <div className="flex flex-col gap-6">

                {bookStatusData.map(book => (
                  <div className="flex gap-6 p-5 rounded-2xl 
    bg-gradient-to-br from-gray-800 to-gray-900 
    border border-gray-700 shadow-lg">

                    {/* 🔹 IMAGE BLOCK */}
                    <div className="relative w-36 h-48 bg-gray-700 rounded-xl flex items-center justify-center p-2">



                      <img
                        src={book.img}
                        alt="book"
                        className="h-full object-contain rounded-md"
                      />

                    </div>

                    {/* 🔹 DETAILS */}
                    <div className="flex-1 flex flex-col justify-between">

                      <div>

                        {/* 🔹 Title */}
                        <h3 className="text-2xl font-bold text-white leading-tight tracking-wide">
                          {book.title}
                        </h3>

                        {/* 🔹 Author */}
                        <p className="text-sm text-gray-400 mt-1">
                          by <span className="text-gray-200 font-medium">{book.author}</span>
                        </p>

                        {/* 🔹 Divider */}
                        <div className="w-12 h-[2px] bg-blue-500 mt-3 mb-3 rounded"></div>

                        {/* 🔹 Description */}
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {book.abstract}
                        </p>

                      </div>

                      {/* 🔹 Bottom Section */}
                      <div className="flex items-center justify-between mt-6">

                        {/* Price Block */}
                        <div>
                          <p className="text-xs text-gray-500">Selling Price</p>
                          <p className="text-2xl font-bold text-green-400">
                            {book.price}
                          </p>
                        </div>

                        {/* Delete Button */}
                        <button
                          onClick={() => delBook(book._id)}
                          className="px-4 py-1.5 bg-red-600 text-white text-sm rounded-lg hover:bg-red-500 transition shadow">
                          Delete
                        </button>

                      </div>

                    </div>

                  </div>
                ))
                }

              </div>

            </div>
          )}

          {activeTab === "history" && (
            <div className="mt-6 max-w-5xl mx-auto px-4">

              <div className="flex flex-col gap-6">

                {history.map(book => (
                  <div className="flex gap-6 p-5 rounded-2xl 
    bg-gradient-to-br from-gray-800 to-gray-900 
    border border-gray-700 shadow-lg">

                    {/* 🔹 IMAGE BLOCK */}
                    <div className="relative w-36 h-48 bg-gray-700 rounded-xl flex items-center justify-center p-2">



                      <img
                        src="https://m.media-amazon.com/images/I/81FPzmB5fgL._AC_UF1000,1000_QL80_.jpg"
                        alt="book"
                        className="h-full object-contain rounded-md"
                      />

                    </div>

                    {/* 🔹 DETAILS */}
                    <div className="flex-1 flex flex-col justify-between">

                      <div>

                        {/* 🔹 Title */}
                        <h3 className="text-2xl font-bold text-white leading-tight tracking-wide">
                          {book.title}
                        </h3>

                        {/* 🔹 Author */}
                        <p className="text-sm text-gray-400 mt-1">
                          by <span className="text-gray-200 font-medium">{book.author}</span>
                        </p>

                        {/* 🔹 Divider */}
                        <div className="w-12 h-[2px] bg-blue-500 mt-3 mb-3 rounded"></div>

                        {/* 🔹 Description */}
                        <p className="text-gray-300 text-sm leading-relaxed">
                          {book.abstract}
                        </p>

                      </div>

                      {/* 🔹 Bottom Section */}
                      <div className="flex items-center justify-between mt-6">

                        {/* Price Block */}
                        <div>
                          <p className="text-xs text-gray-500">Selling Price</p>
                          <p className="text-2xl font-bold text-green-400">
                            ${book.price}
                          </p>
                        </div>

                      </div>

                    </div>

                  </div>
                ))}

              </div>

            </div>
          )}

        </div>

      </div>

      {/* 🔹 MODAL (DARK FIX) */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

          <div className="w-full max-w-2xl bg-gray-800 text-gray-200 rounded-2xl shadow-xl p-8 relative">

            {/* Close */}
            <button onClick={() => setShowModal(false)}
              className="absolute top-4 right-5 text-gray-400 text-lg hover:text-gray-500">
              ✕
            </button>

            {/* Title */}
            <h2 className="text-2xl font-semibold mb-6">
              Edit Profile
            </h2>

            {/* Profile Section */}
            <div className="flex items-center gap-6 mb-8">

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



            </div>

            {/* Form */}
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Name */}


              <input
                onChange={(e) =>
                  setUserData({ ...userData, name: e.target.value })
                }
                value={userData.name}
                type="text"
                placeholder="Name"
                className="bg-gray-900 border border-gray-600 px-4 py-3 rounded-lg 
        text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              {/* Password */}
              <div className="relative mb-4">

                <input
                  type={showPassword ? "text" : "password"}
                  value={userData.cpswd}
                  onChange={(e) =>
                    setAdminData({ ...userData, cpswd: e.target.value })
                  }
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="w-full md:col-span-2 bg-gray-900 border border-gray-600 px-4 py-3 rounded-lg 
        text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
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
                  value={userData.npswd}
                  onChange={(e) =>
                    setUserData({ ...userData, npswd: e.target.value })
                  }
                  type={showPassword ? "text" : "password"}
                  placeholder="New Password"
                  className="w-full md:col-span-2 bg-gray-900 border border-gray-600 px-4 py-3 rounded-lg 
        text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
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


              {/* Buttons */}
              <div className="md:col-span-2 flex justify-end gap-4 mt-4">

                <button
                  onClick={reset}
                  type="reset"
                  className="px-5 py-2 border border-gray-500 text-gray-300 rounded-lg hover:bg-gray-700 transition"
                >
                  Reset
                </button>

                <button
                  onClick={handleProfileUpdate}
                  type="button"
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 transition shadow"
                >
                  Update
                </button>

              </div>

            </form>

          </div>

        </div>
      )}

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

export default UserProfile;