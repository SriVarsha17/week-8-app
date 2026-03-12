import React from 'react'
import { NavLink } from 'react-router'
export default function Header() {
  return (
    <div className='flex justify-between px-10 items-center bg-gray-400'>
        <img src="https://th.bing.com/th/id/OIP.a8Un0OdiUvcFrSFZgpbi-AHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" width='80px' className='p-2 rounded-[50%]' />
        <ul className='flex justify-between gap-10'>
            <li>
                <NavLink to="" className={({isActive})=>isActive?"text-pink-600 bg-pink-200 p-2 rounded-2xl font-bold":""}>Home</NavLink>
            </li>
            <li>
                <NavLink to="productlist" className={({isActive})=>isActive?"text-pink-600 bg-pink-200 p-2 rounded-2xl font-bold":""}>ProductList</NavLink>
            </li>
            <li>
                <NavLink to="contactus" className={({isActive})=>isActive?"text-pink-600 bg-pink-200 p-2 rounded-2xl font-bold":""}>ContactUs</NavLink>
            </li>
        </ul>
    </div>
  )
}
