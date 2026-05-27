import React, { useContext, useEffect, useState } from "react";
import Header from "../Components/UserHeader";
import { searchKeyContext } from "../../../context/Contextshare";
import { addJobAPI, applyJobAPI, getJobsAPI } from "../../services/allAPI";
import { toast, ToastContainer } from "react-toastify";


function Careers() {

  const [selectedJob, setSelectedJob] = useState(null);
  const [jobList, setJobList] = useState([])
  const { searchKey, setSearchKey } = useContext(searchKeyContext)
  const [appDetails, setAppDetails] = useState({
    name: "",
    email: "",
    qualification: "",
    phone: "",
    letter: "",
    resume: ""
  })
  const [jobTitle, setJobTitle] = useState("");


  useEffect(() => {

    const token = sessionStorage.getItem('token')
    getJobs(token)

    if (selectedJob) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [selectedJob, searchKey]);

  const [search, setSearch] = useState("");




  const handleReset = () => {
    setAppDetails({
      name: "",
      email: "",
      qualification: "",
      phone: "",
      letter: "",
      resume: "",
    })

    document.getElementById('pdf-upload').value = "";
  }

  const addJobApp = async () => {


    const { name, email, qualification, phone, letter, resume } = appDetails;



    if (name && email && qualification && phone && letter && resume && jobTitle) {

      const token = sessionStorage.getItem('token');

      const reqHeader = {
        "Authorization": `bearer ${token}`
      }

      const reqBody = new FormData();

      reqBody.append("jTitle", jobTitle)
      for (let key in appDetails) {

        reqBody.append(key, appDetails[key])

      }

      try {
        const result = await applyJobAPI(reqBody, reqHeader);
        if (result.status == 200) {
          toast.success("Job application added Successfully");
          handleReset();
          
        }
        if(result.status == 409) {
          toast.warning(result.data)
        }

      } catch (err) {
        console.log(err)
        if(err.response.status == 409) {
          handleReset();
        }
      }
    } else {
      toast.warning("Please fill all fields")

    }
  }

  const getJobs = async (token) => {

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

  const handleChange = (e) => {

    const { name, value } = e.target

    setAppDetails({
      ...appDetails,
      [name]: value
    })

  }


  const jobs = [
    {
      id: 1,
      title: "Frontend Developer",
      type: "Full Time",
      salary: "$800 - $1200 / month",
      experience: "1-3 years",
      qualification: "Bachelor's in Computer Science or related field",
      location: "Remote",
      description:
        "Build responsive and user-friendly interfaces using React. Work closely with designers to create seamless user experiences.",
    },
    {
      id: 2,
      title: "Backend Developer",
      type: "Full Time",
      salary: "$1000 - $1500 / month",
      experience: "2-4 years",
      qualification: "Bachelor's in Computer Science",
      location: "Bangalore",
      description:
        "Develop scalable APIs and manage databases. Ensure high performance and responsiveness of backend services.",
    },
    {
      id: 3,
      title: "UI/UX Designer",
      type: "Part Time",
      salary: "$500 - $900 / month",
      experience: "1-2 years",
      qualification: "Design degree or equivalent experience",
      location: "Remote",
      description:
        "Design intuitive and engaging user interfaces. Conduct user research and improve overall product experience.",
    },
  ];

  // 🔍 Filter jobs
  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Header />
      <div className="bg-gray-50 min-h-screen">

        {/* 🔹 HERO */}
        <div className="bg-black text-white text-center py-16 px-6">
          <h2 className="text-4xl font-bold">Careers at BookStore</h2>

          <p className="mt-4 max-w-2xl mx-auto text-gray-300">
            Join a passionate team dedicated to connecting readers with stories that matter.
            At BookStore, we believe in innovation, creativity, and building meaningful experiences.
          </p>

          <p className="mt-2 max-w-2xl mx-auto text-gray-400">
            Explore opportunities to grow your career while making an impact.
          </p>
        </div>

        {/* 🔹 SEARCH */}
        <div className="flex justify-center mt-8 px-6">
          <input
            type="search"
            placeholder="Search job title..."
            value={searchKey}
            onChange={(e) => setSearchKey(e.target.value)}
            className="w-full max-w-md px-4 py-2 border rounded-lg outline-none shadow-sm"
          />
        </div>

        {/* 🔹 JOB LIST */}
        <div className="px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {jobList.length > 0 ? (
            jobList.map((job) => (
              <div
                key={job.id}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
              >
                <h3 className="text-xl font-bold">{job.title}</h3>
                <p className="text-gray-500 mt-1">{job.location}</p>

                {/* Details */}
                <div className="mt-3 text-sm text-gray-600 space-y-1">
                  <p><span className="font-medium">Type:</span> {job.jType}</p>
                  <p><span className="font-medium">Salary:</span> {job.salary}</p>
                  <p><span className="font-medium">Experience:</span> {job.experience}</p>
                  <p><span className="font-medium">Qualification:</span> {job.qualification}</p>
                </div>

                {/* Description */}
                <p className="mt-4 text-gray-600 text-sm leading-relaxed">
                  {job.description}
                </p>

                {/* Apply Button */}
                <button
                  onClick={() => {
                    setSelectedJob(job)
                    setJobTitle(job.title)

                  }}
                  className="mt-5 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
                >
                  Apply Now
                </button>
              </div>
            ))
          ) : (
            <p className="text-center col-span-full text-gray-500">
              No jobs found
            </p>
          )}

        </div>

        {/* 🔹 MODAL */}
        {selectedJob && (
          <div className="fixed inset-0 bg-black/50 flex items-start justify-center pt-20 px-4 z-50">

            <div className="bg-white w-full max-w-4xl rounded-2xl shadow-xl p-6 relative">

              {/* 🔹 Close */}
              <button
                onClick={() => setSelectedJob(null)}
                className="absolute top-3 right-4 text-gray-500 text-xl hover:text-black"
              >
                ✕
              </button>

              {/* 🔹 Title */}
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Job Application
              </h3>

              {/* 🔹 Form */}
              <form className="flex flex-col gap-3">

                {/* Row 1 */}
                <div className="grid grid-cols-2 gap-4">
                  <input
                    name="name"
                    onChange={(e) => handleChange(e)}
                    value={appDetails.name}
                    type="text"
                    placeholder="Full Name"
                    className="bg-gray-100 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-black"
                  />
                  <input
                    name="email"
                    onChange={(e) => handleChange(e)}
                    value={appDetails.email}
                    type="email"
                    placeholder="Email Address"
                    className="bg-gray-100 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-2 gap-4">
                  <input
                    name="phone"
                    onChange={(e) => handleChange(e)}
                    value={appDetails.phone}
                    type="tel"
                    placeholder="Phone Number"
                    className="bg-gray-100 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-black"
                  />
                  <input
                    name="qualification"
                    onChange={(e) => handleChange(e)}
                    value={appDetails.qualification}
                    type="text"
                    placeholder="Qualification"
                    className="bg-gray-100 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-black"
                  />
                </div>

                {/* Row 3 */}
                <textarea
                  name="letter"
                  onChange={(e) => handleChange(e)}
                  value={appDetails.letter}
                  placeholder="Cover Letter (optional)"
                  rows="2"
                  className="bg-gray-100 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-black resize-none"
                ></textarea>
                <input
                  type="file"

                  type="file"
                  accept=".pdf"
                  onChange={(e) =>
                    setAppDetails({
                      ...appDetails,
                      resume: e.target.files[0]
                    })
                  }
                  id="pdf-upload"
                  className="bg-gray-100 px-3 py-2 rounded-lg"
                />

                {/* Buttons */}
                <div className="flex justify-end gap-3 mt-2">
                  <button
                    type="button"
                    onClick={() => handleReset()}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={() => addJobApp()}
                    className="px-5 py-2 bg-black text-white rounded-lg shadow hover:bg-gray-800"
                  >
                    Submit
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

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

  );
}

export default Careers;