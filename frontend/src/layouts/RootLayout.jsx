import React from 'react'
import Navbar from '../components/Navbar'
import LandingPage from '../pages/LandingPage'

const RootLayout = () => {
  return (
    <div>
        <Navbar />
        <LandingPage />
    </div>
  )
}

export default RootLayout