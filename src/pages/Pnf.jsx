import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { userAuthContext } from '../../context/AuthContext'


function Pnf() {
  const { role } = useContext(userAuthContext)
  const navigate = useNavigate()
  const handleBack = () => {
    if(role == 'Admin') {
      navigate('/dashboard')
    }else {
      navigate('/')
    }
      
  }
  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center px-4">

      {/* ========================================================= */}
      {/* 🔹 404 CARD */}
      {/* ========================================================= */}

      <div className="text-center">

        {/* 404 TEXT */}
        <h1 className="text-8xl sm:text-9xl font-extrabold text-white">
          404
        </h1>

        {/* MESSAGE */}
        <h2 className="mt-4 text-2xl sm:text-3xl font-semibold text-gray-200">
          Page Not Found
        </h2>

        <p className="mt-3 text-gray-400 max-w-md mx-auto">
          The page you are looking for does not exist or has been moved.
        </p>

        {/* BUTTON */}
        <button
          onClick={handleBack}
          className="mt-8 px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition shadow-lg shadow-indigo-600/20"
        >
          Back to Home
        </button>

      </div>

    </div>
  )
}

export default Pnf