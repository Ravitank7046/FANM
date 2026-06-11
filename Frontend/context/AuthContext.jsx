/* eslint-disable react-refresh/only-export-components */

import { useSelector } from 'react-redux'
import { UserSlicePath } from '../redux/slice/user.slice'
import { createContext, useContext, useEffect } from 'react'

const AuthContext = createContext()
export const useAuthContext = () => useContext(AuthContext)

export const AuthContextProvider = ({children}) => {
  const fetchUserProfile = async () => {
    const token = localStorage.getItem("token") || ""
    if (!token) return 
  }
  useEffect({
    fetchUserProfile()
  },[])
  const user = useSelector(UserSlicePath)
  return (
    <AuthContext.Provider value={user}>
      {children}
    </AuthContext.Provider>
  )
}
