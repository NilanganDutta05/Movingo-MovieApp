import React from 'react'
import { Link } from 'react-router-dom';

const NavBar = () => {
  return (
    <nav className="navbar flex items-center justify-between p-4 bg-gray-800 text-white">
      <div>
        <Link to="/" className="text-xl font-bold hover:text-blue-300">Movingo</Link>
      </div>
      <div className="nav-links flex gap-4">
        <Link to="/" className="hover:text-blue-300">Home</Link>
        <Link to="/favorites" className="hover:text-blue-300">Favorites</Link>
      </div>
    </nav>
  )
}

export default NavBar