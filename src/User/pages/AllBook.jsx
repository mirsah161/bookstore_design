import React, { useContext, useEffect, useState } from "react";
import Header from "../Components/UserHeader";
import { FaSearch } from "react-icons/fa";
import { getAllBookAPI } from "../../services/allAPI";
import { useNavigate } from "react-router-dom";
import { searchKeyContext } from "../../../context/Contextshare";


function AllBook() {

  const navigate = useNavigate();
  const [token, setToken] = useState();
  const [selectedFilter, setSelectedFilter] = useState("");
  const [allBooks, setAllBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const { searchKey, setSearchKey } = useContext(searchKeyContext)


  useEffect(() => {
    let token = sessionStorage.getItem("token");
    setToken(token);
    getAllBooks(token);

  }, [searchKey]);

  const getAllBooks = async (token) => {

    const reqHeader = {
      "Authorization": `bearer ${token}`
    }
    try {
      const result = await getAllBookAPI(reqHeader, searchKey);

      if (result.status === 200) {
        setAllBooks(result.data);

        setFilteredBooks(
          selectedFilter
            ? result.data.filter(book =>
              book.category.toLowerCase().includes(selectedFilter)
            )
            : result.data
        );
      }
    } catch (err) {
      console.log(err);
    }
  };

  const filters = [
    "Literary Fiction",
    "Philosophy",
    "Romance",
    "Mystery/Thriller",
    "Politics",
    "Self-Help",
    "Auto/Biography",
    "Horror",
    "Adventure"
  ];

  return (
    <>
      <Header />

      {
        token ?
          <div className="min-h-screen bg-[#020617] pt-24 px-4 sm:px-6 pb-12 text-white">

            {/* ========================================================= */}
            {/* 🔹 HEADER */}
            {/* ========================================================= */}

            <div className="max-w-7xl mx-auto mb-10">

              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">

                {/* LEFT */}
                <div>

                  <p className="text-indigo-400 uppercase tracking-[4px] text-sm mb-2">
                    Digital Library
                  </p>

                  <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
                    Find Your Next
                    <span className="text-indigo-400"> Favorite Book</span>
                  </h1>

                  <p className="text-gray-400 mt-4 max-w-2xl">
                    Explore books from multiple genres, discover trending titles,
                    and enjoy a modern reading marketplace experience.
                  </p>

                </div>

                {/* SEARCH */}
                <div className="w-full lg:w-[380px]">

                  <div className="h-14 bg-[#0F172A] border border-gray-800 rounded-2xl px-5 flex items-center">

                    <FaSearch className="text-gray-500" />

                    <input
                      onChange={(e) => setSearchKey(e.target.value)}
                      type="text"
                      placeholder="Search books..."
                      className="bg-transparent w-full px-4 outline-none text-sm placeholder:text-gray-500"
                    />

                  </div>

                </div>

              </div>

            </div>

            {/* ========================================================= */}
            {/* 🔹 FILTERS */}
            {/* ========================================================= */}

            <div className="max-w-7xl mx-auto mb-10 overflow-x-auto scrollbar-hide">

              <div className="flex gap-4 min-w-max">

                {filters.map((item, i) => (

                  <button
                    key={i}
                    onClick={() =>
                      setSelectedFilter(selectedFilter === item.toLocaleLowerCase() ? "" : item.toLocaleLowerCase())
                    }
                    className={`px-5 py-2.5 rounded-2xl text-sm transition-all duration-300 border
            
            ${selectedFilter === item.toLocaleLowerCase()
                        ? "bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-500/20"
                        : "bg-[#0F172A] border-gray-800 text-gray-300 hover:bg-[#172033]"
                      }`}
                  >
                    {item}
                  </button>

                ))}

              </div>

            </div>

            {/* ========================================================= */}
            {/* 🔹 BOOK GRID */}
            {/* ========================================================= */}

            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

              {/* ========================================================= */}
              {/* 🔹 BOOK CARD */}
              {/* ========================================================= */}

              {
                filteredBooks.length > 0 ?
                  filteredBooks.map(book => (
                    <div
                      hidden= {book.status == "Pending" || book.status == "Sold"}
                      onClick={() => navigate(`/view/book/${book._id}`)}
                      className="group relative bg-[#0B1220] border border-gray-800 rounded-[28px] overflow-hidden hover:border-indigo-500/50 transition-all duration-300 hover:-translate-y-2">

                      {/* IMAGE AREA */}
                      <div className="relative h-[320px] bg-gradient-to-b from-[#111827] to-[#0B1220] flex items-center justify-center overflow-hidden">

                        {/* GLOW */}
                        <div className="absolute w-40 h-40 bg-indigo-500/20 blur-3xl rounded-full"></div>

                        <img
                          src={book.img}
                          alt="The Alchemist"
                          className="h-[250px] object-contain relative z-10 group-hover:scale-105 transition duration-500 drop-shadow-2xl"
                        />

                        {/* CATEGORY */}
                        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-xs text-indigo-300">
                          {book.category}
                        </div>

                        {/* PRICE FLOAT */}
                        <div className="absolute top-4 right-4 bg-indigo-600 text-white text-sm px-3 py-1 rounded-xl shadow-lg">
                          ₹{book.price}
                        </div>

                      </div>

                      {/* DETAILS */}
                      <div className="p-5">

                        {/* AUTHOR */}
                        <p className="text-sm text-indigo-400 mb-2">
                          {book.author}
                        </p>

                        {/* TITLE */}
                        <h3 className="text-xl font-semibold leading-snug text-white">
                          {book.title}
                        </h3>

                        {/* DESCRIPTION */}
                        <p className="text-sm text-gray-400 mt-3 leading-relaxed line-clamp-3">
                          book.abstract
                        </p>

                        {/* FOOTER */}
                        <div className="flex items-center justify-between mt-6">

                          {/* RATING */}
                          <div className="flex items-center gap-1 text-yellow-400 text-sm">

                            ⭐ ⭐ ⭐ ⭐ ⭐

                          </div>


                        </div>

                      </div>

                    </div>
                  )) :
                  <p>No Books to display</p>
              }

            </div>

          </div> :
          <div className="min-h-screen bg-[#020617] pt-24 px-4 sm:px-6 pb-12 text-white">
            <p>please login</p>
          </div>
      }
    </>
  );
}

export default AllBook;