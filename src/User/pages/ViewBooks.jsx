import React, { useEffect, useState } from "react";
import { FaEye } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { getBookDetailsAPI, makePaymentAPI } from "../../services/allAPI";
import Header from "../Components/UserHeader";
import SERVER_URL from "../../services/baseURL";
import { loadStripe } from "@stripe/stripe-js";




function ViewBooks() {

  const [showImages, setShowImages] = useState(false)
  const [activeImg, setActiveImg] = useState(0);
  const { id } = useParams();
  const [bookDetails, setBookDetails] = useState({});

 
  useEffect(() => {
    getBookDetails();
  }, [])

  const navigate = useNavigate();

  const getBookDetails = async () => {
    const token = sessionStorage.getItem('token');
    const reqHeader = {
      "Authorization": `bearer ${token}`
    }
    try {
      const result = await getBookDetailsAPI(id, reqHeader)
      if (result.status == 200) {
        console.log(result.data)
        setBookDetails(result.data)
      }
    } catch (err) {
      console.log(err)
    }
  }


   const makePayment = async () => {
  
        let token = sessionStorage.getItem('token');
  
        const reqHeader = {
          'Authorization': `Bearer ${token}` 
        }
  
        const result = await makePaymentAPI( reqHeader,id);
        

        if(result.status == 200) {
          const {checkoutURL} = result.data;
          window.location.href= checkoutURL
        }
        
    }

  
  

  return (
    <>
      <Header />
      <div className="min-h-screen bg-[#020617] pt-20 px-4 sm:px-6 lg:px-8 pb-8 text-white">

        {/* ========================================================= */}
        {/* 🔹 MAIN CONTAINER */}
        {/* ========================================================= */}

        <div className="max-w-6xl mx-auto">

          <div className="bg-[#0B1220] border border-gray-800 rounded-[28px] overflow-hidden shadow-2xl">

            <div className="grid grid-cols-1 lg:grid-cols-2">

              {/* ========================================================= */}
              {/* 🔹 LEFT IMAGE SECTION */}
              {/* ========================================================= */}

              <div className="relative bg-gradient-to-b from-[#111827] to-[#0B1220] flex items-center justify-center p-6 lg:p-8 overflow-hidden min-h-[420px]">

                {/* GLOW */}
                <div className="absolute w-60 h-60 bg-indigo-500/20 blur-3xl rounded-full"></div>

                {/* VIEW BUTTON */}
                <button
                  onClick={() => setShowImages(true)}
                  className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-indigo-600 transition"
                >
                  <FaEye />
                </button>

                {/* BOOK IMAGE */}
                <img
                  src={bookDetails.img}
                  alt={bookDetails.title}
                  className="relative z-10 h-[300px] sm:h-[360px] object-contain drop-shadow-2xl hover:scale-105 transition duration-500"
                />

              </div>

              {/* ========================================================= */}
              {/* 🔹 RIGHT DETAILS */}
              {/* ========================================================= */}

              <div className="p-6 lg:p-7 flex flex-col justify-center">

                {/* TOP */}
                <div className="flex items-start justify-between gap-4 mb-3">

                  <div className="px-3 py-1 rounded-full bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 text-xs">
                    {bookDetails.category}
                  </div>

                  <div className="text-right">

                    <p className="text-gray-500 text-xs">
                      Price
                    </p>

                    <h2 className="text-2xl font-bold text-indigo-400">
                      {bookDetails.price}
                    </h2>

                  </div>

                </div>

                {/* TITLE */}
                <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
                  {bookDetails.title}
                </h1>

                {/* AUTHOR */}
                <p className="text-gray-400 mt-1 text-sm">
                  by {bookDetails.author}
                </p>

                {/* DESCRIPTION */}
                <p className="text-gray-400 leading-relaxed mt-4 text-sm line-clamp-4">
                  {bookDetails.abstract}
                </p>

                {/* ========================================================= */}
                {/* 🔹 DETAILS GRID */}
                {/* ========================================================= */}

                <div className="grid grid-cols-2 gap-3 mt-6 text-sm">

                  <div className="bg-[#111827] border border-gray-800 rounded-xl p-3">
                    <p className="text-gray-500 text-xs mb-1">Publisher</p>
                    <h4 className="font-medium">{bookDetails.publisher}</h4>
                  </div>

                  <div className="bg-[#111827] border border-gray-800 rounded-xl p-3">
                    <p className="text-gray-500 text-xs mb-1">Language</p>
                    <h4 className="font-medium">{bookDetails.language}</h4>
                  </div>

                  <div className="bg-[#111827] border border-gray-800 rounded-xl p-3">
                    <p className="text-gray-500 text-xs mb-1">Pages</p>
                    <h4 className="font-medium">{bookDetails.noOfPages}</h4>
                  </div>

                  <div className="bg-[#111827] border border-gray-800 rounded-xl p-3">
                    <p className="text-gray-500 text-xs mb-1">ISBN</p>
                    <h4 className="font-medium">{bookDetails.isbn}</h4>
                  </div>

                  <div className="bg-[#111827] border border-gray-800 rounded-xl p-3 col-span-2">
                    <p className="text-gray-500 text-xs mb-1">Seller Contact</p>
                    <h4 className="font-medium">""</h4>
                  </div>

                </div>

                {/* ========================================================= */}
                {/* 🔹 BUTTONS */}
                {/* ========================================================= */}

                <div className="flex gap-3 mt-7">

                  <button
                    onClick={() => navigate(-1)}
                    className="flex-1 py-3 rounded-xl border border-gray-700 bg-[#111827] hover:bg-[#172033] transition text-sm"
                  >
                    Back
                  </button>

                  <button 
                    onClick={makePayment}
                    className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 transition shadow-lg shadow-indigo-600/20 font-medium text-sm">
                    Buy Now
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* ========================================================= */}
        {/* 🔹 IMAGE MODAL */}
        {/* ========================================================= */}

        {showImages && (

          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 px-4">

            {/* 🔹 MODAL BOX */}
            <div className="relative w-full max-w-5xl bg-[#0B1220] border border-gray-800 rounded-3xl p-5">

              {/* CLOSE BUTTON */}
              <button
                onClick={() => setShowImages(false)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#111827] hover:bg-red-600 transition flex items-center justify-center"
              >
                ✕
              </button>

              {/* ========================================================= */}
              {/* 🔹 MAIN IMAGE */}
              {/* ========================================================= */}

              <div className="h-[400px] flex items-center justify-center overflow-hidden rounded-2xl bg-[#111827] border border-gray-800">

                <img
                  src={`${SERVER_URL}/uploads/${bookDetails.uploadImg[activeImg]}`}
                  alt=""
                  className="max-h-full max-w-full object-contain"
                />

              </div>

              {/* ========================================================= */}
              {/* 🔹 IMAGE PREVIEWS */}
              {/* ========================================================= */}

              <div className="flex items-center justify-center gap-4 flex-wrap mt-5">

                {bookDetails.uploadImg.map((img, index) => (
  
                  <button
                    key={index}
                    onClick={() => setActiveImg(index)}
                    className={`rounded-xl overflow-hidden border-2 transition-all duration-300
                
                ${activeImg === index
                        ? "border-indigo-500 scale-105"
                        : "border-gray-700 opacity-70 hover:opacity-100"
                      }`}
                  >
  
                    <img
                      src={`${SERVER_URL}/uploads/${img}`}
                      alt=""
                      className="w-20 h-24 object-cover"
                    />
  
                  </button>
  
                ))}

              </div>

            </div>

          </div>

        )}

      </div>
    </>

  );
}

export default ViewBooks;