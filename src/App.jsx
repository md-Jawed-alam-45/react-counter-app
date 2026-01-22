import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [num, setNum] = useState(0);
  const increase = ()=>{
    setNum(num+1);
  }
  const decrease = ()=>{
    setNum(num-1)
  }
  const zero = ()=>{
    setNum(0)
    
  }
  return (
    <div className="main">
      <h1>{num}</h1>
      <div className="buttons">
        <button onClick={increase}>+</button>
        <button onClick={decrease}>-</button>
        <button onClick={zero}>0</button>
      </div>
    </div>
  );
};

export default App;
