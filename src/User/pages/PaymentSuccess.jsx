import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { verifyPaymentAPI } from '../../services/allAPI';

function PaymentSuccess() {

    useEffect(() => {
        verifyPayment();
    }, [])

    const verifyPayment = async () => {

        const sessionId = new URLSearchParams(window.location.search).get('session_id');
        try {
            const reqBody = {
                sessionId
            }
            const result = await verifyPaymentAPI(reqBody);
            console.log(result);

        } catch (err) {
            console.log(err)
        }

    }

    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#020617] flex items-center justify-center px-4 py-10">

            {/* ========================================================= */}
            {/* 🔹 SUCCESS CARD */}
            {/* ========================================================= */}

            <div className="w-full max-w-xl bg-[#0F172A] border border-gray-800 rounded-[32px] shadow-2xl overflow-hidden">

                {/* TOP GLOW */}
                <div className="relative h-36 bg-gradient-to-r from-emerald-500/20 via-green-500/10 to-emerald-500/20 flex items-center justify-center">

                    <div className="absolute w-40 h-40 bg-emerald-500/20 blur-3xl rounded-full"></div>

                    {/* SUCCESS ICON */}
                    <div className="relative z-10 w-24 h-24 rounded-full bg-emerald-500 flex items-center justify-center shadow-2xl shadow-emerald-500/30">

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
                                d="M5 13l4 4L19 7"
                            />
                        </svg>

                    </div>

                </div>

                {/* ========================================================= */}
                {/* 🔹 CONTENT */}
                {/* ========================================================= */}

                <div className="px-8 py-10 text-center">

                    <h1 className="text-3xl sm:text-4xl font-bold text-white">
                        Payment Successful
                    </h1>

                    <p className="text-gray-400 mt-4 leading-relaxed max-w-md mx-auto">
                        Your payment has been completed successfully.
                        Thank you for purchasing from our bookstore.
                    </p>

                    {/* ORDER INFO */}
                    <div className="mt-8 bg-[#111827] border border-gray-800 rounded-2xl p-5 text-left space-y-4">

                        <div className="flex justify-between">
                            <span className="text-gray-500">Order ID</span>
                            <span className="text-white font-medium">
                                #BK10254
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-500">Payment Method</span>
                            <span className="text-white font-medium">
                                UPI
                            </span>
                        </div>

                        <div className="flex justify-between">
                            <span className="text-gray-500">Amount Paid</span>
                            <span className="text-emerald-400 font-bold text-lg">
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
                            onClick={() => navigate("/all-books")}
                            className="flex-1 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black font-semibold transition shadow-lg shadow-emerald-500/20"
                        >
                            Continue Shopping
                        </button>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default PaymentSuccess