import React from 'react'
import './Navbar.css'

export default function Navbar() {
  return (
    <div className="navbar">
      <div className="navdiv">
        <ul>
          <li><a href="/home">Home</a></li>
          <li><a href="/login">Login</a></li>
          <li><a href="/cart">Cart</a></li>
        </ul>
      </div>
    </div>
  )
}
