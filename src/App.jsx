import { faHouse } from "@fortawesome/free-regular-svg-icons"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { useContext, useEffect, useState } from "react"
import { Route, Routes } from "react-router-dom"
import Preloader from "./components/Preloader"
import Home from './User/pages/Home.jsx'
import Auth from "./pages/Auth.jsx"
import AllBook from "./User/pages/AllBook.jsx"
import Careers from "./User/pages/Careers.jsx"
import Contact from "./User/pages/Contact.jsx"
import Dashboard from "./Admin/pages/Dashboard.jsx"
import Settings from "./Admin/pages/Settings.jsx"
import Resources from "./Admin/pages/Resources.jsx"
import AdminCareers from "./Admin/pages/AdminCareers.jsx"
import Pnf from "./pages/Pnf.jsx"
import UserProfile from "./User/pages/UserProfile.jsx"
import ViewBooks from "./User/pages/ViewBooks.jsx"
import "./index.css"
import Footer from "./components/Footer.jsx"
import PaymentSuccess from "./User/pages/PaymentSuccess.jsx"
import PaymentFailed from "./User/pages/PaymentFailed.jsx"
import { userAuthContext } from "../context/AuthContext.jsx"



function App() {

  const [loading, setLoading] = useState(false)
  const { role } = useContext(userAuthContext)



  return (
    <>

      <Routes>

        <Route path='/' element={loading ? <Preloader /> : <Home />} />
        <Route path='/register' element={<Auth />} />
        <Route path='/login' element={<Auth isLogin />} />
        <Route path='/all-books' element={<AllBook />} />
        {
          role == 'User' &&
          <>
            <Route path='/view/book/:id' element={<ViewBooks />} />
            <Route path='/profile' element={<UserProfile />} />
            <Route path='/user-careers' element={<Careers />} />
            <Route path='/payment-success' element={<PaymentSuccess />} />
            <Route path='/payment-failed' element={<PaymentFailed />} />
          </>

        }
        {
          role == "Admin" &&
          <>
            <Route path='/contact' element={<Contact />} />
            <Route path='/dashboard' element={<Dashboard />} />
            <Route path='/settings' element={<Settings />} />
            <Route path='/resources' element={<Resources />} />
            <Route path='/admin-careers' element={<AdminCareers />} />
          </>

        }


        <Route path='/*' element={<Pnf />} />

      </Routes>

      <Footer />

    </>
  )
}

export default App
