import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/navbar/Navbar'
import Footer from '../components/footer/Footer'
import { Toaster } from 'react-hot-toast'


function HomeLayout() {
  return (
    <div className="flex flex-col min-h-screen font-sans selection:bg-primary selection:text-white">
      <Toaster position="top-center" />
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default HomeLayout