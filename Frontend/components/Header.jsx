import { Link } from "react-router-dom"
import {CiShoppingCart} from 'react-icons/ci'
import Logo from "./Logo"
const Header = () => {
  return (
    <>
      <header className="text-gray-600 body-font">
        <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
          <Logo className="mb-4 md:mb-0" />
          <nav className="md:mr-auto md:ml-4 md:py-1 md:pl-4 md:border-l md:border-gray-400	flex flex-wrap items-center text-base justify-center">
            <Link to={'/'} className="mr-5 hover:text-gray-900">Home</Link>
            <Link to={'/'} className="mr-5 hover:text-gray-900">About</Link>
            <Link to={'/sign-in'} className="mr-5 hover:text-gray-900">Login</Link>
          </nav>
          <Link
            to="/cart"
            className="relative inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
          >
            <CiShoppingCart className="text-xl" />
            <span>Cart</span>
            <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-bold text-white">
              0
            </span>
          </Link>
        </div>
      </header>
    </>
  )
}

export default Header