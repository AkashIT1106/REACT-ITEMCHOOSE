import React, { useState } from "react";

function App() {
  const [isLiked, setIsLiked] = useState(true);
  function like() {
    setIsLiked(!isLiked);
  }
  return (
    <div>
      <br />
      <button onClick={like}>
        {isLiked ? 'Subscribe' : 'UnSubscribe'}
      </button>
    </div>
  );
}
export default App;
