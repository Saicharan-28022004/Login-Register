import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
function LandingPage() {
  return (
    <div>
      <Navbar/>
      <Outlet/>
    </div>
  )
}

export default LandingPage
