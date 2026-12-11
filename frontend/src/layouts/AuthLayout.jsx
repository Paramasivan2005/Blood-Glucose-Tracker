import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import NavigationProgress from '../components/NavigationProgress'
import ScrollToTop from '../components/ScrollToTop'

const AuthLayout = () => {
  return (
    <div>
      <Navbar />
      <NavigationProgress />
      <ScrollToTop />
      <Outlet />
    </div>
  )
}

export default AuthLayout