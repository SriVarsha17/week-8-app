import React from 'react'
import Footer from './Footer'
import Header from './Header'
import ContactUs from './ContactUs'
import Product from './Product'
import { Outlet } from 'react-router'
export default function RootLayout() {
  return (
    <div>
        <Header/>
        <div className='mx-20  min-h-screen'>
            <Outlet/>
        </div>
        <Footer/>
    </div>
  )
}
