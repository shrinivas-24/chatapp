import React from 'react'
import { RiLogoutCircleLine } from "react-icons/ri";
import { useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie'
import toast from 'react-hot-toast';
const Logout = () => {
  const [loading, setLoading] = useState(false)
  const handleLogout = async() => {

    setLoading(true)
    try {
     const res= await axios.post("/api/user/logout")
     localStorage.removeItem("Chatapp")
     Cookies.remove("jwt")
     setLoading(false)
     toast.success("loged out")
     window.location.reload()
    } catch(error) {
      console.log("error in logout",error)
      toast.error("error")
    }




  }
  return (
    <div className='h-[10vh]'>
      <div>

        <RiLogoutCircleLine className='text-5xl text-white hover:bg-slate-700 
            duration-300 cursor-pointer rounded-full p-2 ml-2 mt-1 
             ' onClick={handleLogout} />
      </div>

    </div>
  )
}

export default Logout