import React from 'react'
import { Link } from 'react-router-dom'
function Navbar() {
  return (
    <div className='nav'>
      
      <Link to='/'>Home</Link>
      <Link to='/login'>Login</Link>
      <Link to='/reg'>Registration</Link>
      
    
    </div>
  )
}

export default Navbar
