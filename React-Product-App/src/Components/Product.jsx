import React from 'react'
import { useLocation } from 'react-router'
export default function Product() {
    const {state}=useLocation()
    console.log(state?.product)
  return (
    <div className='flex justify-between mt-14 flex-col sm:flex-row' >
        <div className='w-2/5'>
        <img src={state?.product?.image} className="w-96"/>
        </div>
        <div className='w-3/5'>
        <p className='text-4xl font-bold mb-5 p-5'>{state?.product?.title}</p>
        <p className='text-2xl p-5'>{state?.product?.description}</p>
        <p className='text-2xl p-5 font-bold'>{state?.product?.price}</p>
        <p className='text-2xl p-5'>{state?.product?.category}</p>
        </div>
    </div>
  )
}
