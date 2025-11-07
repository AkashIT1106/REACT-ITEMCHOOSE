import React from 'react';
import '../Component/Display.css';
import { Navigate, useNavigate } from 'react-router-dom';
function Display() {
  const [are,setAre]=React.useState(0);
  const Navigate=useNavigate();
  let [count,setCount]=React.useState(0);
  function tom(e){
    setAre(are+1);
    setCount(count+e);
  }
  function remove(e){
    if(are>0){
      setAre(are-1);
      setCount(count-e);
    }
  }
  function cart(){
    localStorage.setItem("items",are);
    localStorage.setItem("cost",count);
    Navigate('/cart');
  }
  return (
    <>
      <div>
        <br /><br />
        <div className='cart'>
        <button onClick={() => {cart()}}>Cart ({are})</button>
        </div>
        <section className="grid">
          <section className="tap">
            <img
              src="https://m.media-amazon.com/images/I/619xMvtqClL._SY741_.jpg"
            />
            <h1>Pinkmint Men Cotton Soild Spread Collar Long Sleeve Shirt Formal Wear Purple Rs.432</h1>
             <button onClick={() =>tom(432)}>Add TO Cart</button> 
             <button onClick={() => remove(432)}>Remove from Cart</button>             
          </section>
          <section className="tap">          
            <img
              src="https://m.media-amazon.com/images/I/61Ub-hj6sHL._SX522_.jpg"
            />
            <h1>Pinkmint Cotton Blend Casual Shirt for Men Combo Shirt for Formal Wear, Regular Home Wear Rs.563</h1>
            <button onClick={() =>tom(563)}>Add TO Cart</button>
            <button onClick={() => remove(563)}>Remove from Cart</button>
          </section>
          <section className="tap">          
            <img
              src="https://m.media-amazon.com/images/I/61yp3ndG1JL._SY741_.jpg"
              alt=""
            />
            <h1>A plain, formal-leaning shirt but still casual-appropriate; good for work & home wear Rs.478</h1>
            <button onClick={() =>tom(478)}>Add TO Cart</button>
            <button onClick={() => remove(478)}>Remove from Cart</button>
          </section>
          <section className="tap">         
            <img
              src="https://m.media-amazon.com/images/I/61yp3ndG1JL._SY741_.jpg"
              alt=""
            />
            <h1>: Basic cotton regular fit shirt — simpler fabric (100% cotton maybe) but less “combo” focused. Rs.783</h1>
            <button onClick={() => tom(783)}>Add TO Cart</button>
            <button onClick={() => remove(783)}>Remove from Cart</button>
          </section>          
          <section className="tap">         
            <img
              src="https://m.media-amazon.com/images/I/619xRo1K2AL._SX679_.jpg"
              alt=""
            />
            <h1>A combo pack in cotton-blend fabric, similar in concept to your original pick. Good if you want multiple shirts in one go.

Men’s Crown Combo Cotton Shirt Rs.423</h1>
<button onClick={() => tom(423)}>Add TO Cart</button>
<button onClick={() => remove(423)}>Remove from Cart</button>
          </section>
          <section className="tap">
            <img
              src="https://m.media-amazon.com/images/I/71gxzNP0V3L._SY606_.jpg"
            />
            <h1>: Another checks option, branding emphasises casual style. Rs.653</h1>
            <button onClick={() => tom(653)}>Add TO Cart</button>
            <button onClick={() => remove(653)}>Remove from Cart</button>
          </section>
          <section className="tap">
            <img
            src='https://m.media-amazon.com/images/I/61fScC033bL._SY606_.jpg'
            />
            <h1>Solid colour, full sleeve — versatile for both home wear and formal casual settings. Rs.560</h1>
            <button onClick={() => tom(560)}>Add TO Cart</button>
            <button onClick={() => remove(560)}>Remove from Cart</button>
          </section>
          <section className="tap">          
            <img
              src="https://m.media-amazon.com/images/I/61UwVGQZs2L._SY741_.jpg"             
            />
            <h1>Slightly higher end combo cotton shirt, maybe with more premium finish. Rs.300</h1>
            <button onClick={() => tom(300)}>Add TO Cart</button>
            <button onClick={() => remove(300)}>Remove from Cart</button>
          </section>
          <section className="tap">
            <img
              src="https://m.media-amazon.com/images/I/61fScC033bL._SY606_.jpg"
              alt=""
            />
            <h1>A plain, formal-leaning shirt but still casual-appropriate; good for work & home wear. Rs.600</h1>
            <button onClick={() => tom(600)}>Add TO Cart</button>
            <button onClick={() => remove(600)}>Remove from Cart</button>
          </section>
        </section>
      </div>
    </>
  );
}

export default Display;
