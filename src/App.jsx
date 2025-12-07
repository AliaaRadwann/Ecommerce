import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Products from './components/Products/Products'
import Login from './components/Login/Login'
import Register from './components/Register/Register'
import Brands from './components/Brands/Brands'
import Carts from './components/Carts/Carts'
import Home from './components/Home/Home'
import Notfound from './components/Notfound/Notfound'
import UserContextProvider from './context/userContext'
import ProtectedRoutes from './components/ProtectedRoutes/ProtectedRoutes'
import ProductDetails from './components/ProductDetails/ProductDetails'
import CartContextProvider, { cartContext } from './context/cartContext';
import { Toaster } from 'react-hot-toast'
import Checkout from './components/Checkout/Checkout'
import Allorders from './components/Allorders/Allorders'

function App() {

  let routers = createBrowserRouter([
    {path:'' , element:<Layout/> , children:[
    {index:true , element:<Home/>},
    {path:'products' , element:<ProtectedRoutes><Products/></ProtectedRoutes>},
    {path:'productDetails/:id' ,element:<ProtectedRoutes><ProductDetails/></ProtectedRoutes>},
    {path:'login' , element:<Login/>},
    {path:'register' , element:<Register/>},
    {path:'brands' , element:<ProtectedRoutes><Brands/></ProtectedRoutes>},
    {path:'carts' , element:<ProtectedRoutes><Carts/></ProtectedRoutes>},
    {path:'checkout/:cartId', element:<ProtectedRoutes><Checkout/></ProtectedRoutes>},
    {path:'allorders' , element:<ProtectedRoutes><Allorders/></ProtectedRoutes>},
    {path:'*' , element:<Notfound/>}
    ]}
  ])


  return (
    <>
      <CartContextProvider>
      <UserContextProvider>
        <RouterProvider router = {routers}></RouterProvider>
        <Toaster />       
      </UserContextProvider>
      </CartContextProvider>
    </>
  )
}

export default App
