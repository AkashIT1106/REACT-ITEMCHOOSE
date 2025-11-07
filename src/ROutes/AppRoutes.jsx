import React from 'react'
import Diisplay from '../Pages/Display.jsx'
import Login from '../Pages/Login.jsx'
import Cart from '../Pages/Cart.jsx'
import Payment from '../Pages/Payment.jsx'
import { Route, Routes } from 'react-router-dom'
import Navbar from '../Component/Header.jsx'

export default function AppRoutes() {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/home" element={<Diisplay />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/payment" element={<Payment />} />
      </Routes>
    </div>
  )
}
