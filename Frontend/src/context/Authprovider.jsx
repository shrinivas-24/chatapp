import React, { createContext, useContext } from 'react'
import Cookies from 'js-cookie'
import { useState } from 'react'
export const AuthContext= createContext()

export  const Authprovider = ({children}) => {
    const initialUserState=Cookies.get("jwt") ||localStorage.getItem("Chatapp")

    // parse the user data and storing in state
    const [authUser, setauthUser] = useState(initialUserState ? JSON.parse(initialUserState) : undefined) 
  return (
   <AuthContext.Provider value={[authUser,setauthUser]}>
    {/* “Make some data available to all nested components” */}
    {children}
   </AuthContext.Provider>
  )
}

export const useAuth=()=>useContext(AuthContext);