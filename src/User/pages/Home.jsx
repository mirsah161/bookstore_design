import React, { useContext, useEffect, useState } from 'react'
import Header from '../Components/UserHeader'

import { FaSearch } from "react-icons/fa";
import { getRecentBookAPI } from '../../services/allAPI';
import { useNavigate } from 'react-router-dom';
import { searchKeyContext } from '../../../context/Contextshare';
import { toast, ToastContainer } from 'react-toastify';





function Home() {

  const navigate = useNavigate();
  const { searchKey, setSearchKey } = useContext(searchKeyContext)

  const [newBooks, setNewBooks] = useState([]);

  useEffect(() => {

    getRecentBooks();

  }, [])

  const getRecentBooks = async () => {
    try {
      const result = await getRecentBookAPI()
      if (result.status == 200) {

        setNewBooks(result.data)
      }
    } catch (err) {
      console.log(err)
    }
  }

  const handleSearch = () => {
    const token = sessionStorage.getItem('token');
    if (!token) {
      toast.warning("please login")
      setTimeout(() => {
        navigate('/login')
      }, 3000);
    } else {
      if (!searchKey) {
        toast.info("please enter a bookname to search")
      }
      else {
        navigate('/all-books')
      }
    }
  }

  return (


    <>
      <Header />
      <div className="bg-[#020817] text-white overflow-hidden">

        {/* ========================================================= */}
        {/* 🔹 HERO SECTION */}
        {/* ========================================================= */}

        <section
          className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-12"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2070&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/85"></div>

          {/* Glow Effects */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-600/20 blur-3xl rounded-full"></div>

          <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-600/20 blur-3xl rounded-full"></div>

          {/* Content */}
          <div className="relative z-10 max-w-5xl text-center">

            <p className="uppercase tracking-[0.3em] text-blue-400 text-sm font-semibold mb-5">
              Welcome To BookNest
            </p>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black leading-tight">

              Discover Your Next

              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mt-2">
                Favorite Book
              </span>

            </h1>

            <p className="mt-8 text-gray-300 text-base sm:text-lg md:text-xl leading-relaxed max-w-3xl mx-auto">

              Buy, sell and explore books that inspire imagination,
              expand knowledge and transform your reading journey.

            </p>

            {/* Search */}
            <div className="mt-12 max-w-2xl mx-auto">

              <div className="flex items-center bg-[#111827]/90 border border-gray-800 rounded-2xl px-5 py-4 shadow-2xl">

                <FaSearch className="text-gray-400 text-lg mr-3" onClick={handleSearch} />

                <input
                  onChange={(e) => setSearchKey(e.target.value)}
                  type="text"
                  placeholder="Search books, authors or categories..."
                  className="w-full bg-transparent outline-none text-sm sm:text-base placeholder-gray-500"
                />

              </div>

            </div>



          </div>

        </section>

        {/* ========================================================= */}
        {/* 🔹 POPULAR BOOKS */}
        {/* ========================================================= */}

        <section className="px-4 sm:px-6 lg:px-12 py-20 bg-[#0B1120]">

          {/* Heading */}
          <div className="text-center mb-16">

            <p className="uppercase tracking-[0.3em] text-blue-400 text-sm font-semibold">
              Collection
            </p>

            <h2 className="text-4xl sm:text-5xl font-bold mt-3">
              Popular Books
            </h2>

            <p className="text-gray-400 mt-4">
              Explore trending books loved by readers worldwide
            </p>

          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {
              newBooks.length > 0 ?
                newBooks.map(item => (
                  <div
                    key={item}
                    className="group bg-[#111827] border border-gray-800 rounded-[2rem] p-5 hover:-translate-y-3 hover:border-blue-500/40 transition duration-300 shadow-xl"
                  >

                    {/* Image */}
                    <div className="bg-[#020817] rounded-2xl overflow-hidden h-[320px] flex items-center justify-center">

                      <img
                        src={item.img}
                        alt=""
                        className="h-full object-contain group-hover:scale-105 transition duration-300"
                      />

                    </div>

                    {/* Content */}
                    <div className="mt-5 text-center">

                      <h3 className="text-xl font-semibold">
                        {item.title}
                      </h3>

                      <p className="text-gray-400 text-sm mt-1">
                        {item.author}
                      </p>

                      <div className="flex items-center justify-between mt-5">

                        <span className="text-2xl font-bold text-green-400">
                          ₹{item.price}
                        </span>

                        <button className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 transition text-sm">
                          View
                        </button>

                      </div>

                    </div>

                  </div>
                )) :

                [1, 2, 3, 4].map((item) => (

                  <div
                    key={item}
                    className="group bg-[#111827] border border-gray-800 rounded-[2rem] p-5 hover:-translate-y-3 hover:border-blue-500/40 transition duration-300 shadow-xl"
                  >

                    {/* Image */}
                    <div className="bg-[#020817] rounded-2xl overflow-hidden h-[320px] flex items-center justify-center">

                      <img
                        src="https://m.media-amazon.com/images/I/81FPzmB5fgL._AC_UF1000,1000_QL80_.jpg"
                        alt=""
                        className="h-full object-contain group-hover:scale-105 transition duration-300"
                      />

                    </div>

                    {/* Content */}
                    <div className="mt-5 text-center">

                      <h3 className="text-xl font-semibold">
                        The Alchemist
                      </h3>

                      <p className="text-gray-400 text-sm mt-1">
                        Paulo Coelho
                      </p>

                      <div className="flex items-center justify-between mt-5">

                        <span className="text-2xl font-bold text-green-400">
                          $90
                        </span>

                        <button className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 transition text-sm">
                          View
                        </button>

                      </div>

                    </div>

                  </div>

                ))}

          </div>

          {/* Explore Button */}
          <div className="flex justify-center mt-16">

            <button
              onClick={() => navigate('/all-books')}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 font-semibold hover:scale-105 transition duration-300 shadow-2xl">
              Explore More
            </button>

          </div>

        </section>

        {/* ========================================================= */}
        {/* 🔹 FEATURED AUTHORS */}
        {/* ========================================================= */}

        <section className="px-4 sm:px-6 lg:px-12 py-24 bg-[#020817]">

          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

            {/* Image */}
            <div className="relative">

              <div className="absolute inset-0 bg-purple-600/20 blur-3xl rounded-full"></div>

              <img
                src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da"
                alt=""
                className="relative rounded-[2rem] border border-gray-800 shadow-2xl w-full"
              />

            </div>

            {/* Content */}
            <div className="text-center lg:text-left">

              <p className="uppercase tracking-[0.3em] text-purple-400 text-sm font-semibold">
                Featured Authors
              </p>

              <h2 className="text-4xl sm:text-5xl font-bold leading-tight mt-4">

                Captivating Readers
                <span className="block text-gray-300">
                  With Every Word
                </span>

              </h2>

              <p className="mt-7 text-gray-400 text-lg leading-relaxed">

                Discover the brilliant minds behind unforgettable stories.
                Our featured authors shape imagination through meaningful
                storytelling, emotions and timeless narratives.

              </p>

              <p className="mt-5 text-gray-400 text-lg leading-relaxed">

                From classics to modern masterpieces, explore books
                that inspire readers across generations.

              </p>

            </div>

          </div>

        </section>

        {/* ========================================================= */}
        {/* 🔹 TESTIMONIALS */}
        {/* ========================================================= */}

        <section className="px-4 sm:px-6 lg:px-12 py-24 bg-[#0B1120]">

          {/* Heading */}
          <div className="text-center mb-16">

            <p className="uppercase tracking-[0.3em] text-blue-400 text-sm font-semibold">
              Testimonials
            </p>

            <h2 className="text-4xl sm:text-5xl font-bold mt-3">
              What Our Users Say
            </h2>

            <p className="text-gray-400 mt-4">
              Real experiences from readers and sellers
            </p>

          </div>

          {/* Cards */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {[
              {
                name: "Rahul Nair",
                role: "Book Enthusiast",
                img: "https://randomuser.me/api/portraits/men/32.jpg",
                text:
                  "This platform completely changed the way I discover books. Selling books became effortless and enjoyable.",
              },
              {
                name: "Anjali Menon",
                role: "Avid Reader",
                img: "https://randomuser.me/api/portraits/women/44.jpg",
                text:
                  "Beautiful interface and smooth experience. I found rare books at amazing prices.",
              },
              {
                name: "Arjun Das",
                role: "Seller",
                img: "https://randomuser.me/api/portraits/men/75.jpg",
                text:
                  "Listing and selling books feels modern, simple and professional. Highly recommended.",
              },
            ].map((user, index) => (

              <div
                key={index}
                className="bg-[#111827] border border-gray-800 rounded-[2rem] p-8 hover:-translate-y-2 hover:border-purple-500/40 transition duration-300 shadow-xl"
              >

                <p className="text-gray-300 leading-relaxed text-base">
                  “{user.text}”
                </p>

                {/* User */}
                <div className="flex items-center gap-4 mt-8">

                  <img
                    src={user.img}
                    alt=""
                    className="w-14 h-14 rounded-full object-cover border-2 border-gray-700"
                  />

                  <div>

                    <h4 className="font-semibold text-lg">
                      {user.name}
                    </h4>

                    <p className="text-sm text-gray-400">
                      {user.role}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </section>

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


    </>
  )
}

export default Home