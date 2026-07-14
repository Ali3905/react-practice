import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav>
        <p className='bg-blue-500'>LOGO</p>

        <div className='cont'>
            <Link to="/about">About</Link>
            <input type="text" placeholder='Search you job' className='search'/>
        </div>
    </nav>
  )
}

export default Navbar