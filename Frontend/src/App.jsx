import { Routes, Route } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import NotificationsSystem, { atalhoTheme, dismissNotification } from 'reapop'
import HomePage from '../pages/HomePage'
import LoginUser from '../pages/auth/LoginPage'
import RegisterUser from '../pages/auth/RegisterPage'
import mainlayout from '../layout/MainLayout'

const App = () => {
  const dispatch = useDispatch()
  const notifications = useSelector((state) => state.notifications)

  return (
    <>
      {/* Reapop notifications — pure app ke liye ek hi jagah */}
      <NotificationsSystem
        notifications={notifications}
        dismissNotification={(id) => dispatch(dismissNotification(id))}
        theme={atalhoTheme}
      />

      <Routes>
        <Route path='/' Component={mainlayout}>
          <Route index Component={HomePage} />
        </Route>
        <Route path='/sign-in' Component={LoginUser} />
        <Route path='/sign-up' Component={RegisterUser} />
      </Routes>
    </>
  )
}

export default App
