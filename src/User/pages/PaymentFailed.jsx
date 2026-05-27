import React from 'react'
import { useNavigate } from 'react-router-dom'

function PaymentFailed() {

    const navigate = useNavigate()

    return (
        <div className="min-h-screen bg-[#020617] flex items-center justify-center px-4 py-10">

            {/* ========================================================= */}
            {/* 🔹 FAILED CARD */}
            {/* ========================================================= */}

            <div className="w-full max-w-xl bg-[#0F172A] border border-gray-800 rounded-[32px] shadow-2xl overflow-hidden">

                {/* TOP SECTION */}
                <div className="relative h-36 bg-gradient-to-r from-red-500/20 via-rose-500/10 to-red-500/20 flex items-center justify-center">

                    <div className="absolute w-40 h-40 bg-red-500/20 blur-3xl rounded-full"></div>

                    {/* FAILED ICON */}
                    <div className="relative z-10 w-24 h-24 rounded-full bg-red-500 flex items-center justify-center shadow-2xl shadow-red-500/30">

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-12 h-12 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={3}
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>

                    </div>

                </div>

                {/* ========================================================= */}
                {/* 🔹 CONTENT */}
                {/* ========================================================= */}

                <div className="px-8 py-10 text-center">

                    <h1 className="text-3xl sm:text-4xl font-bold text-white">
                        Payment Failed
                    </h1>

                    <p className="text-gray-400 mt-4 leading-relaxed max-w-md mx-auto">
                        Something went wrong while processing your payment.
                        Please try again or use another payment method.
                    </p>

                    {/* ERROR INFO */}
                    <div className="mt-8 bg-[#111827] border border-gray-800 rounded-2xl p-5 text-left space-y-4">

                        <div className="flex justify-between">
                            <span className="text-gray-500">Transaction ID</span>
                            <span className="text-white font-medium">
                                #TXN89452
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-500">Reason</span>
                            <span className="text-red-400 font-medium">
                                Payment Declined
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-500">Attempted Amount</span>
                            <span className="text-white font-bold text-lg">
                                ₹499
                            </span>
                        </div>

                    </div>

                    {/* ========================================================= */}
                    {/* 🔹 BUTTONS */}
                    {/* ========================================================= */}

                    <div className="flex flex-col sm:flex-row gap-4 mt-10">

                        <button
                            onClick={() => navigate("/")}
                            className="flex-1 py-3 rounded-xl bg-[#111827] border border-gray-700 text-white hover:bg-[#1E293B] transition"
                        >
                            Back to Home
                        </button>

                        <button
                            onClick={() => navigate(-1)}
                            className="flex-1 py-3 rounded-xl bg-red-500 hover:bg-red-400 text-white font-semibold transition shadow-lg shadow-red-500/20"
                        >
                            Try Again
                        </button>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default PaymentFailed