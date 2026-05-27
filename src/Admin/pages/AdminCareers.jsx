import React, { useContext, useEffect, useState } from 'react'
import Header from '../Components/AdminHead'
import Sidebar from '../Components/AdminSidebar'
import { FaTrash, FaPlus, FaSearch } from "react-icons/fa";
import { FaCheck, FaTimes } from "react-icons/fa";
import { toast, ToastContainer } from 'react-toastify';
import { addJobAPI, delJobAPI, getJobAppAPI, getJobsAPI } from '../../services/allAPI';
import { searchKeyContext } from "../../../context/Contextshare";
import SERVER_URL from '../../services/baseURL';



function AdminCareers() {
  const [showModal, setShowModal] = useState(false);
  const [jobList, setJobList] = useState([]);
  const { searchKey, setSearchKey } = useContext(searchKeyContext)
  const [jobData, setJobData] = useState({
    title: "",
    jType: "",
    qualification: "",
    location: "",
    salary: "",
    experience: "",
    description: ""
  })
  const [appsList, setAppsList] = useState([]);
  const [activeTab, setActiveTab] = useState("jobs");
  

  // 🔹 Prevent background scroll when modal opens
  useEffect(() => {

    if (activeTab == 'jobs') {
      getJobs()
    } else {
      getApps();
    }

    document.body.style.overflow = showModal ? "hidden" : "auto";
    return () => (document.body.style.overflow = "auto");
  }, [showModal, searchKey, activeTab]);





  const getJobs = async () => {
    const token = sessionStorage.getItem('token')
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await getJobsAPI(reqHeader, searchKey);

      if (result.status === 200) {
        setJobList(result.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const getApps = async () => {
    const token = sessionStorage.getItem('token')
    const reqHeader = {
      "Authorization": `Bearer ${token}`
    }
    try {
      const result = await getJobAppAPI(reqHeader)
      if (result.status == 200) {

        setAppsList(result.data)
      }
    } catch (err) {
      console.log(err)
    }
  }

  const delJob = async (id) => {
    console.log(id)
    let token = sessionStorage.getItem('token')
    const reqHeader = {
      "Authorization": `bearer ${token}`
    }
    try {
      const result = await delJobAPI(reqHeader, id);

      if (result.status === 200) {
        toast.success(result.data);
        getJobs();
      }
    } catch (err) {
      console.log(err);
    }
  };

  const addJob = async () => {
    const token = sessionStorage.getItem('token');
    const reqHeader = {
      "Authorization": `bearer ${token}`
    }

    const { title, jType, qualification, salary, description, location, experience } = jobData;

    if (title && jType && qualification && salary && description && location && experience) {



      try {
        const result = await addJobAPI(jobData, reqHeader);
        if (result.status == 200) {
          toast.success("Job Post added Successfully");
          handleReset();
          setShowModal(false)
          return;
        }
        if (result.status == 409) {
          toast.warning(result.data)
          handleReset();
        }
        else {
          toast.info("something wentwrong")
        }
      } catch (err) {
        console.log(err)
      }
    } else {
      toast.warning("Please fill all fields")

    }
  }

  const handleReset = async () => {
    setJobData({
      title: "",
      jType: "",
      qualification: "",
      location: "",
      salary: "",
      experience: "",
      description: ""
    })
  }

  const handleChange = (e) => {

    const { name, value } = e.target

    setJobData({
      ...jobData,
      [name]: value
    })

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
                <h2 className="text-3xl font-bold">Careers</h2>
                <p className="text-gray-400 text-sm mt-1">
                  Manage job postings and applicants
                </p>
              </div>

              {/* 🔹 TABS */}
              <div className="bg-gray-800 border border-gray-700 rounded-xl p-2 mb-6">
                <div className="flex gap-2">

                  <button
                    onClick={() => setActiveTab("jobs")}
                    className={`flex-1 py-3 rounded-lg text-sm font-medium transition ${activeTab === "jobs"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                      }`}
                  >
                    Job List
                  </button>

                  <button
                    onClick={() => setActiveTab("applicants")}
                    className={`flex-1 py-3 rounded-lg text-sm font-medium transition ${activeTab === "applicants"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                      }`}
                  >
                    View Applicants
                  </button>

                </div>
              </div>

              {/* 🔹 CONTENT */}
              <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">

                {/* ================= JOB LIST ================= */}
                {activeTab === "jobs" && (


                  <div>

                    {/* 🔹 TOP BAR */}
                    <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">

                      {/* Search */}
                      <div className="flex items-center bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 w-full sm:w-80">
                        <FaSearch className="text-gray-400 mr-2" />
                        <input
                          onChange={(e) => setSearchKey(e.target.value)}
                          type="text"
                          placeholder="Search jobs..."
                          className="bg-transparent outline-none text-sm w-full"
                        />
                      </div>

                      {/* Add Button */}
                      <button
                        onClick={() => setShowModal(true)}
                        className="flex items-center justify-center gap-2 bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-500 transition text-sm"
                      >
                        <FaPlus />
                        Add Job
                      </button>

                    </div>

                    {/* 🔹 JOB GRID */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

                      {/* 🔹 JOB CARD */}
                      {jobList.map(job => (
                        <div className="bg-gray-900 border border-gray-700 rounded-xl p-5 relative hover:shadow-xl transition">

                          {/* Delete Icon */}
                          <button
                            onClick={() => delJob(job._id)}
                            className="absolute top-3 right-3 p-2 rounded-full bg-gray-800 hover:bg-red-600 group">
                            <FaTrash className="text-gray-400 group-hover:text-white text-sm" />
                          </button>

                          <h3 className="text-xl font-semibold pr-10">
                            {job.title}
                          </h3>

                          <p className="text-gray-400 text-sm mt-1">
                            {job.jType} • {job.location}
                          </p>

                          <div className="border-t border-gray-700 my-3"></div>

                          <div className="grid grid-cols-2 gap-y-2 text-sm">
                            <p className="text-gray-400">Experience:</p>
                            <p>{job.experience} Years</p>

                            <p className="text-gray-400">Salary:</p>
                            <p className="text-green-400">${job.salary}</p>

                            <p className="text-gray-400">Qualification:</p>
                            <p>{job.qualification}</p>

                            <p className="text-gray-400">Job Type:</p>
                            <p>{job.jType}</p>
                          </div>

                          <div className="mt-4">
                            <p className="text-gray-400 text-sm mb-1">Description:</p>
                            <p className="text-gray-300 text-sm">
                              {job.description}
                            </p>
                          </div>


                        </div>
                      ))}

                    </div>

                    {/* 🔹 MODAL */}
                    {showModal && (
                      <div className="fixed inset-0 bg-black/50 flex items-center justify-center px-4 z-50">

                        <div className="bg-gray-900 border border-gray-700 rounded-xl w-full max-w-3xl p-6 relative">

                          {/* Close */}
                          <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-3 right-4 text-gray-400 text-lg hover:text-gray-500"
                          >
                            ✕
                          </button>

                          <h3 className="text-xl font-semibold mb-6">
                            Add New Job
                          </h3>

                          {/* FORM */}
                          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <input
                              onChange={(e) => handleChange(e)}
                              value={jobData.title}
                              name="title"
                              type="text"
                              placeholder="Job Title"
                              className="bg-gray-800 px-3 py-2 rounded-lg outline-none"
                            />

                            <input
                              onChange={(e) => handleChange(e)}
                              value={jobData.location}
                              name="location"
                              type="text"
                              placeholder="Location"
                              className="bg-gray-800 px-3 py-2 rounded-lg outline-none"
                            />

                            <input
                              onChange={(e) => handleChange(e)}
                              value={jobData.jType}
                              name="jType"
                              type="text"
                              placeholder="Job Type"
                              className="bg-gray-800 px-3 py-2 rounded-lg outline-none"
                            />

                            <input
                              onChange={(e) => handleChange(e)}
                              value={jobData.salary}
                              name="salary"
                              type="text"
                              placeholder="Salary"
                              className="bg-gray-800 px-3 py-2 rounded-lg outline-none"
                            />

                            <input
                              onChange={(e) => handleChange(e)}
                              value={jobData.qualification}
                              name="qualification"
                              type="text"
                              placeholder="Qualification"
                              className="bg-gray-800 px-3 py-2 rounded-lg outline-none"
                            />

                            <input
                              onChange={(e) => handleChange(e)}
                              value={jobData.experience}
                              name="experience"
                              type="text"
                              placeholder="Experience"
                              className="bg-gray-800 px-3 py-2 rounded-lg outline-none"
                            />

                            {/* Description full width */}
                            <textarea
                              onChange={(e) => handleChange(e)}
                              value={jobData.description}
                              name='description'
                              placeholder="Description"
                              rows="3"
                              className="md:col-span-2 bg-gray-800 px-3 py-2 rounded-lg outline-none resize-none"
                            ></textarea>

                            {/* Buttons */}
                            <div className="md:col-span-2 flex justify-end gap-4 mt-4">

                              <button
                                type="button"
                                onClick={handleReset}
                                className="px-4 py-2 border border-gray-600 rounded-lg hover:bg-gray-800"
                              >
                                Cancel
                              </button>

                              <button
                                type="button"
                                onClick={addJob}
                                className="px-5 py-2 bg-blue-600 rounded-lg hover:bg-blue-500"
                              >
                                Add Job
                              </button>

                            </div>

                          </form>

                        </div>

                      </div>
                    )}

                  </div>

                )}

                {/* ================= APPLICANTS TABLE ================= */}
                {activeTab === "applicants" && (


                  <div className="overflow-x-auto">

                    <table className="w-full text-sm text-left border-collapse">

                      {/* 🔹 TABLE HEADER */}
                      <thead>
                        <tr className="bg-gray-700 text-gray-300">
                          <th className="p-3">SL No.</th>
                          <th className="p-3">Name</th>
                          <th className="p-3">Email</th>
                          <th className="p-3">Phone</th>
                          <th className="p-3">Job Role</th>
                          <th className="p-3">Qualification</th>
                          <th className="p-3 text-center">Resume</th>
                          <th className="p-3 text-center">Actions</th>
                        </tr>
                      </thead>

                      {/* 🔹 TABLE BODY */}
                      <tbody>

                        {
                          appsList.length > 0 &&
                          appsList.map(app => (
                            <tr className="border-b border-gray-700 hover:bg-gray-700/40">
                              <td className="p-3">1</td>
                              <td className="p-3">{app.name}</td>
                              <td className="p-3">{app.email}</td>
                              <td className="p-3">{app.phone}</td>
                              <td className="p-3">{app.jTitle}</td>
                              <td className="p-3">{app.qualification}</td>

                              {/* Resume */}
                              <td className="p-3 text-center">
                                <a
                                  href={`${SERVER_URL}/pdf/${app.resume}`}
                                  target='_blank'
                                  className="px-3 py-1 bg-blue-600 rounded-lg text-xs hover:bg-blue-500"
                                >
                                  View
                                </a>
                              </td>

                              {/* 🔹 ACTIONS */}
                              <td className="p-3 text-center">
                                <div className="flex justify-center gap-3">

                                  {/* Accept */}
                                  <button className="p-2 bg-green-600 rounded-full hover:bg-green-500 transition">
                                    <FaCheck className="text-white text-xs" />
                                  </button>

                                  {/* Reject */}
                                  <button className="p-2 bg-red-600 rounded-full hover:bg-red-500 transition">
                                    <FaTimes className="text-white text-xs" />
                                  </button>

                                </div>
                              </td>

                            </tr>
                          ))
                        }

                      </tbody>

                    </table>

                  </div>
                )}

              </div>

            </div>
          </div>

        </div>

      </div>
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
  )
}

export default AdminCareers