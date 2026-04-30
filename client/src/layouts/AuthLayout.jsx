import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/navbar/Navbar'
import Footer from '../components/footer/Footer'


function AuthLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-base-100">
      <Navbar />
      
      {/* 
        This main area uses flex-grow to push the footer down,
        and items-center to keep the login card in the middle.
      */}
      <main className="flex-grow flex items-center justify-center py-16 px-4 bg-base-200/30">
        <div className="w-full max-w-lg">
          <Outlet />
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AuthLayout