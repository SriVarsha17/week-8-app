import React, { Children } from 'react'
import { createBrowserRouter,RouterProvider } from 'react-router'
import RootLayout from './Components/RootLayout'
import Header from './Components/Header'
import Home from './Components/Home'
import Product from './Components/Product'
import ContactUs from './Components/ContactUs'
import ProductList from './Components/ProductList'
export default function App() {
  const routerObj=createBrowserRouter([
    {
      path:"/",
      element:<RootLayout/>,
      children:[
       {
         path:"",
      element:<Home/>,     
      },
       {
         path:"productlist",
      element:<ProductList/>,     
      },
      {
        path:"product",
        element:<Product/>
      },
      {
         path:"contactus",
      element:<ContactUs/>,     
      }
  ]
}
])

  return <RouterProvider router={routerObj} />
}
