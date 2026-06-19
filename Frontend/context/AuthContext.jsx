/* eslint-disable react-refresh/only-export-components */

import { useDispatch, useSelector } from 'react-redux'
import { setUser, UserSlicePath } from '../redux/slice/user.slice'
import { createContext, useContext, useEffect } from 'react'
import { axiosClient } from '../utils/axiosClient'

const AuthContext = createContext()
export const useAuthContext = () => useContext(AuthContext)

export const AuthContextProvider = ({ children }) => {
  const user = useSelector(UserSlicePath)
  const dispatch = useDispatch()
  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem("token") || ""
      if (!token) return
      const response = await axiosClient.get("/auth/profile", {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      const data = response.data
      dispatch(setUser(data))
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => { fetchUserProfile() }, [])

  return (
    <AuthContext.Provider value={user}>
      {children}
    </AuthContext.Provider>
  )
}
