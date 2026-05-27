import React from "react";
import { FaLocationDot } from "react-icons/fa6";
import { IoCallSharp } from "react-icons/io5";
import { IoMdMail } from "react-icons/io";
import Header from "../Components/UserHeader";
function Contact() {
  return (
    <>
      <Header />
      <div className="bg-gray-50 min-h-screen px-6 py-10">
  
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-4xl font-bold text-gray-800">Contact Us</h2>
          <p className="text-gray-500 mt-3">
            Have questions about buying or selling books? We’re here to help you anytime.
          </p>
        </div>
  
        {/* Contact Info Icons */}
        <div className="flex justify-center gap-6 mb-10">
  
          <div className="flex flex-col items-center bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition">
            <FaLocationDot className="text-2xl" />
            <p className="text-sm mt-2 text-gray-600 text-center">
              Perumpavur, Kerala
            </p>
          </div>
  
          <div className="flex flex-col items-center bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition">
            <IoCallSharp className="text-2xl" />
            <p className="text-sm mt-2 text-gray-600">+91 98765 43210</p>
          </div>
  
          <div className="flex flex-col items-center bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition">
            <IoMdMail className="text-2xl" />
            <p className="text-sm mt-2 text-gray-600">support@booknest.com</p>
          </div>
  
        </div>
  
        {/* Main Section */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
  
          {/* Form */}
          <div className="bg-white p-6 rounded-2xl shadow-sm">
  
            <h2 className="text-xl font-semibold mb-4">
              Send Me a message
            </h2>
  
            <input
              type="text"
              placeholder="Name"
              className="w-full mb-3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
  
            <input
              type="email"
              placeholder="Email Id"
              className="w-full mb-3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            />
  
            <textarea
              placeholder="Message"
              rows="5"
              className="w-full mb-4 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
            ></textarea>
  
            <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              Send Message
            </button>
  
          </div>
  
          {/* Map */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
  
            <iframe
              title="map"
              className="w-full h-full min-h-[300px]"
              loading="lazy"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d62494.508872772094!2d75.4951166!3d11.7716125!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba428ab740cf983%3A0xa05c1a4478c76dc2!2sKadirur%2C%20Kerala%20670642!5e0!3m2!1sen!2sin!4v1777968860269!5m2!1sen!2sin"
            ></iframe>
  
          </div>
  
        </div>
      </div>
    </>
  );
}

export default Contact;