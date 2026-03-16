import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'

const Navbar = () => {
  const { user, setUser, setShowLogin, logout, credit } = useContext(AppContext)
  const navigate = useNavigate()

  return (
    <div className="flex items-center justify-between px-10 py-6 fixed top-0 left-0 w-full z-10 bg-white shadow">

      <Link to="/">
        <img src={assets.logo} alt="logo" className="w-24" />
      </Link>

      <div>
        {user ? (
          <div className="flex items-center gap-6 sm:gap-3">

            <button
              onClick={() => navigate('/buy-credit')}
              className="flex items-center gap-2 bg-blue-100 px-4 sm:px-6 py-1.5 sm:py-3 rounded-full hover:scale-105 transition-all duration-700"
            >
              <img className="w-5" src={assets.credit_star} alt="" />
              <p className="text-xs sm:text-sm font-medium text-gray-600">
                Credits left: {credit}
              </p>
            </button>

            <p className="text-gray-600 max-sm:hidden pl-4">Hi,{user.name}</p>

            <div className="relative group">
              <img src={assets.profile_icon} alt="user" className="w-10 drop-shadow cursor-pointer" />

              <div className="absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-12">
                <ul className="bg-white shadow rounded px-4 py-2">
                  <li
                    onClick={logout}
                    className="cursor-pointer hover:text-red-500"
                  >
                    Logout
                  </li>
                </ul>
              </div>
            </div>

          </div>
        ) : (
          <div className="flex items-center gap-2 sm:gap-5">
            <p onClick={() => navigate('/buy-credit')} className="cursor-pointer">
              Pricing
            </p>

            <button
              className="bg-zinc-800 text-white px-7 py-2 sm:px-10 text-sm rounded-full"
              onClick={() => setShowLogin(true)}
            >
              Login
            </button>
          </div>
        )}
      </div>

    </div>
  )
}

export default Navbar
