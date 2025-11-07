import React from 'react'
import '../Component/Cart.css'

import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const navigate=useNavigate();
  const items=JSON.parse(localStorage.getItem("items"));
  const cost=JSON.parse(localStorage.getItem("cost"));
  return (
    <div><br /><br />
      <h1>YOUR WISHLIST</h1>
      <br /><br />
      <h1>You Have Selected {items}</h1>
      <h1>The Total Cost is {cost} </h1>
      <h1>Want to buy it...Click to proceed</h1>
      <button onClick={() => navigate('/payment')}>
        GO TO PAYMENT
      </button>
    </div>
  )
}
