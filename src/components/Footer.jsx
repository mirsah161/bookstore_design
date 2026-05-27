import React from 'react'

function Footer() {
    return (
        <>
            {/* 🔹 FOOTER */}
            <footer className="bg-gray-900 text-gray-300 pt-14 pb-8">

                <div className="max-w-7xl mx-auto px-6 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Brand */}
                    <div>
                        <h2 className="text-2xl font-bold text-white">BookStore</h2>
                        <p className="mt-4 text-sm text-gray-400 leading-relaxed">
                            Discover, buy, and sell your favorite books. A simple platform for book lovers.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm">
                            <li className="hover:text-white cursor-pointer">Home</li>
                            <li className="hover:text-white cursor-pointer">Books</li>
                            <li className="hover:text-white cursor-pointer">Sell Book</li>
                            <li className="hover:text-white cursor-pointer">About Us</li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Categories</h3>
                        <ul className="space-y-2 text-sm">
                            <li className="hover:text-white cursor-pointer">Fiction</li>
                            <li className="hover:text-white cursor-pointer">Non-Fiction</li>
                            <li className="hover:text-white cursor-pointer">Educational</li>
                            <li className="hover:text-white cursor-pointer">Comics</li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Contact</h3>
                        <p className="text-sm">Email: support@bookstore.com</p>
                        <p className="text-sm mt-1">Phone: +91 98765 43210</p>

                        {/* Social */}
                        <div className="flex gap-4 mt-4 text-lg">
                            <span className="hover:text-white cursor-pointer">🌐</span>
                            <span className="hover:text-white cursor-pointer">📘</span>
                            <span className="hover:text-white cursor-pointer">📸</span>
                            <span className="hover:text-white cursor-pointer">🐦</span>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="mt-10 border-t border-gray-700 pt-6 text-center text-sm text-gray-500">
                    © {new Date().getFullYear()} BookNest. All rights reserved.
                </div>

            </footer>
        </>
    )
}

export default Footer