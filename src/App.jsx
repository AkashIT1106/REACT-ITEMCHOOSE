// import React, { useState } from 'react';
// import'./App.css';

// function App() {
//   const [isClicked, setIsClicked] = useState(0);
//   function minus() {
//     if (isClicked > 0) setIsClicked(isClicked => isClicked - 1);
//   }
//   function plus() {
//     setIsClicked(isClicked => isClicked + 1);
//   }
//   function like() {
//     return alert("You liked this post");
//   }
//   function unlike() {
//     return alert("You unliked this post");
//   }
//   return (
//   <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '50px' }}>
//       <button onClick={plus}>+</button>&nbsp;
//       <div>{isClicked}</div>
//       <button onClick={minus}>-</button>

//       <br /><br />
//       <button onClick={like}>Like</button>
//       <button onClick={unlike}>Unlike</button>
//     </div>
//   );
// }

// export default App;


import React from 'react'
import AppRoutes from './ROutes/AppRoutes'

function App() {
  return (
    <div>
      <h1></h1>
      <AppRoutes />
    </div>
  )
}

export default App
