import React from 'react'
import Navbar from '../components/Navbar'
import LandingPage from '../pages/LandingPage'
import { Outlet } from 'react-router-dom'
import NavigationProgress from '../components/NavigationProgress'
import ScrollToTop from '../components/ScrollToTop'

const RootLayout = () => {
  return (
    <div>
        <Navbar />
        <NavigationProgress />
        <ScrollToTop />
        <Outlet />
    </div>
  )
}

export default RootLayout