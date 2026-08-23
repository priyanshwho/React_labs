// const [count, setCount] = useState(0);
// //     ^          ^                ^
// //   value    setter fn     initial value

import {useState} from "react";


function App() {
  // Add your state here
  const [count ,setCount]=useState(0);
  

  return (
    <div>
      <h2 id="count">Count: {count}</h2>
      <button id="increment" onClick={()=>{
        setCount(count+1)
      }}>
      Increament
      </button>
      
      <button id="decrement" onClick={()=>{
        setCount(count-1)
      }}>
      Decreament
      </button>
      
      <button id="reset" onClick={()=>{setCount(0)}}>
      Reset
      </button>
      {/* Add your buttons */}
    </div>
  );
}