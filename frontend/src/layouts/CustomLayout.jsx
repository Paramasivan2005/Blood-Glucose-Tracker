import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router-dom'
import NavigationProgress from '../components/NavigationProgress'

const CustomLayout = () => {
  return (
    <div>
        <Navbar />
        <NavigationProgress />
        <Outlet />
    </div>
  )
}

export default CustomLayout