import React, { useEffect, useState } from 'react'
import Sidebar from '../Components/AdminSidebar'
import Header from '../Components/AdminHead'
import { adminGetAllBookAPI, approveBookAPI, getUserAPI } from '../../services/allAPI'
import { FaCheck } from 'react-icons/fa'


function Resources() {
  
  const token = sessionStorage.getItem('token')
  const [activeTab, setActiveTab] = useState("books")

  useEffect(() => {
    if (activeTab == "books") {
      adminGetBooks(token);
    } else {
      adminGetUsers(token)
    }

  }, [activeTab])


  const [bookList, setBookList] = useState([])
  const [userLIst, setUserList] = useState([]);
  


  const adminGetBooks = async (token) => {

    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await adminGetAllBookAPI(reqHeader)
      if (result.status == 200) {

        setBookList(result.data)
      }
    } catch (err) {
      console.log(err)
    }
  }

  const adminGetUsers = async (token) => {

    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await getUserAPI(reqHeader)
      if (result.status == 200) {

        setUserList(result.data)
      }
    } catch (err) {
      console.log(err)
    }
  }

  const handleApprove = async (id) => {
    const token = sessionStorage.getItem('token');
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await approveBookAPI(reqHeader, id)
      if (result.status == 200) {

        adminGetBooks(token)
      }
    } catch (err) {
      console.log(err)
    }
  }


  return (
    <div className="min-h-screen">


      <Header />


      <div className="flex">

        <Sidebar />

        <div className="flex-1 ml-0 md:ml-64 pt-20 p-6">

          <div className="pt-20 bg-gray-900 min-h-screen text-white">

            <div className="max-w-6xl mx-auto px-6">

              {/* 🔹 HEADER */}
              <div className="mb-8">
                <h2 className="text-3xl font-bold">Resources</h2>
                <p className="text-gray-400 text-sm mt-1">
                  Manage books and users
                </p>
              </div>

              {/* 🔹 TABS (SEPARATE BOX) */}
              <div className="bg-gray-800 rounded-xl border border-gray-700 p-2 mb-6">

                <div className="flex gap-2">

                  <button
                    onClick={() => setActiveTab("books")}
                    className={`flex-1 py-3 rounded-lg text-sm font-medium transition ${activeTab === "books"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                      }`}
                  >
                    Book List
                  </button>

                  <button
                    onClick={() => setActiveTab("users")}
                    className={`flex-1 py-3 rounded-lg text-sm font-medium transition ${activeTab === "users"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                      }`}
                  >
                    User List
                  </button>

                </div>

              </div>

              {/* 🔹 CONTENT (SEPARATE BOX) */}
              <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">

                {/* ================= BOOKS ================= */}
                {activeTab === "books" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                    {bookList.map(book => (
                      <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 hover:shadow-lg transition">

                        <div className="h-40 bg-gray-800 rounded-lg flex items-center justify-center mb-4">
                          <img
                            src={book.img}
                            alt="book"
                            className="h-full object-contain"
                          />
                        </div>

                        <h3 className="font-semibold text-lg">
                          {book.title}
                        </h3>

                        <p className="text-gray-400 text-sm">
                          {book.author}
                        </p>

                        <p className="text-green-400 font-bold mt-2">
                          ₹{book.price}
                        </p>

                        <div className="flex justify-center mt-4 text-sm">

                          {
                            book.status == "Pending" ?
                              <button
                                onClick={() => handleApprove(book._id)}
                                className="px-3 py-1 bg-green-800 rounded hover:bg-green-700">
                                Approve
                              </button>
                              :
                              <div className="p-2 bg-green-600 rounded-full hover:bg-green-500 transition">
                                <FaCheck className="text-white text-xs" />
                              </div>

                          }




                        </div>

                      </div>
                    ))}

                  </div>
                )}

                {/* ================= USERS ================= */}
                {activeTab === "users" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                    {userLIst.map(user => (

                      <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 text-center hover:shadow-lg transition">

                        <img
                          src={user.profile}
                          alt=""
                          className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                        />

                        <h3 className="font-semibold">
                          {user.name}
                        </h3>

                        <p className="text-gray-400 text-sm">
                          {user.email}
                        </p>

                        <span className="inline-block mt-2 text-xs bg-green-600 px-3 py-1 rounded-full">
                          Active
                        </span>

                        <div className="flex justify-center gap-3 mt-4 text-sm">
                          <button className="px-3 py-1 bg-gray-800 rounded hover:bg-gray-700">
                            View
                          </button>

                          <button className="px-3 py-1 bg-red-600 rounded hover:bg-red-500">
                            Remove
                          </button>
                        </div>

                      </div>
                    ))}

                  </div>
                )}

              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Resources