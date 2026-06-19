import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Outlet } from 'react-router-dom'
import { UserSlicePath } from '../redux/slice/user.slice'
import { useNavigate } from 'react-router-dom'
import ScreenLoader from '../components/ScreenLoader'
const Authlayout = () => {
  const user = useSelector(UserSlicePath)
  const navigate = useNavigate()
  const loading = user ? true : false

  useEffect(() => {
    if(user){
      navigate("/dashboard")
    }
  }, [user, navigate])

  if (loading) {
    return <>
      <ScreenLoader/>
    </>
  }
  return (
    <>
      <Outlet />
    </>
  )
}

export default Authlayout
