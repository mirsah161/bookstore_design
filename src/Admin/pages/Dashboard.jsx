import React from 'react'
import Header from '../../Admin/Components/AdminHead'
import Sidebar from '../../Admin/Components/AdminSidebar'
import { FaBook, FaUsers, FaUserTie } from 'react-icons/fa'
import { BarChart, Legend, XAxis, YAxis, CartesianGrid, Tooltip, Bar } from 'recharts';
import { Pie, PieChart } from 'recharts';



function Dashboard() {

  const data = [
    {
      name: 'Page A',
      uv: 4000,
      pv: 2400,
    },
    {
      name: 'Page B',
      uv: 3000,
      pv: 1398,
    },
    {
      name: 'Page C',
      uv: 2000,
      pv: 9800,
    },
    {
      name: 'Page D',
      uv: 2780,
      pv: 3908,
    },
    {
      name: 'Page E',
      uv: 1890,
      pv: 4800,
    },
    {
      name: 'Page F',
      uv: 2390,
      pv: 3800,
    },
    {
      name: 'Page G',
      uv: 3490,
      pv: 4300,
    },
  ];

  const data01 = [
    { name: 'Group A', value: 400 },
    { name: 'Group B', value: 300 },
    { name: 'Group C', value: 300 },
    { name: 'Group D', value: 200 },
  ];
  const data02 = [
    { name: 'A1', value: 100 },
    { name: 'A2', value: 300 },
    { name: 'B1', value: 100 },
    { name: 'B2', value: 80 },
    { name: 'B3', value: 40 },
    { name: 'B4', value: 30 },
    { name: 'B5', value: 50 },
    { name: 'C1', value: 100 },
    { name: 'C2', value: 200 },
    { name: 'D1', value: 150 },
    { name: 'D2', value: 50 },
  ];
  return (
    <div className="min-h-screen">


      <Header />


      <div className="flex">

        <Sidebar />

        <div className="flex-1 ml-0 md:ml-64 pt-20 p-6 mt-16">


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            <div className="bg-gradient-to-r from-[#1E293B] to-[#0F172A] border border-gray-800 rounded-2xl p-6 flex items-center gap-5 shadow-lg hover:-translate-y-1 transition-all duration-300">


              <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 flex items-center justify-center text-indigo-400 text-3xl">
                <FaBook />
              </div>

              <div>

                <p className="text-gray-400 text-sm">
                  Books
                </p>

                <h2 className="text-3xl font-bold text-white mt-1">
                  100+
                </h2>

              </div>

            </div>

            <div className="bg-gradient-to-r from-[#1E293B] to-[#0F172A] border border-gray-800 rounded-2xl p-6 flex items-center gap-5 shadow-lg hover:-translate-y-1 transition-all duration-300">

              {/* ICON */}
              <div className="w-16 h-16 rounded-2xl bg-pink-600/20 flex items-center justify-center text-pink-400 text-3xl">
                <FaUsers />
              </div>

              {/* DETAILS */}
              <div>

                <p className="text-gray-400 text-sm">
                  Users
                </p>

                <h2 className="text-3xl font-bold text-white mt-1">
                  100+
                </h2>

              </div>

            </div>

            <div className="bg-gradient-to-r from-[#1E293B] to-[#0F172A] border border-gray-800 rounded-2xl p-6 flex items-center gap-5 shadow-lg hover:-translate-y-1 transition-all duration-300">

              {/* ICON */}
              <div className="w-16 h-16 rounded-2xl bg-yellow-500/20 flex items-center justify-center text-yellow-400 text-3xl">
                <FaUserTie />
              </div>

              {/* DETAILS */}
              <div>

                <p className="text-gray-400 text-sm">
                  Employees
                </p>

                <h2 className="text-3xl font-bold text-white mt-1">
                  100+
                </h2>

              </div>

            </div>

          </div>

          <div className='md:grid grid-cols-2 mt-8' >
            <div>
              <BarChart style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }} responsive data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis width="auto" />
                <Tooltip />
                <Legend />
                <Bar dataKey="pv" fill="#8884d8" />
                <Bar dataKey="uv" fill="#82ca9d" />

              </BarChart>
            </div>

            <div>
              <PieChart
                style={{ width: '100%', height: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }}
                responsive
              >
                <Pie
                  data={data01}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  outerRadius="50%"
                  fill="#8884d8"
                  
                />
                <Pie
                  data={data02}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius="60%"
                  outerRadius="80%"
                  fill="#82ca9d"
                  label
                  
                />
                <Tooltip  />
                
              </PieChart>
            </div>

          </div>

        </div>

      </div>
    </div>
  )
}

export default Dashboard