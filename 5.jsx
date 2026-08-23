// // Runs after every render
// useEffect(() => { ... });

// // Runs only on mount (empty deps)
// useEffect(() => { ... }, []);

// // Runs when "count" changes
// useEffect(() => { ... }, [count]);

// // Cleanup function (runs before next effect or unmount)
// useEffect(() => {
//   const timer = setInterval(...);
//   return () => clearInterval(timer); // cleanup
// }, []);


import {useEffect , useState} from "react";


function App() {
  const [count, setCount] = useState(0);
  const [mountMsg, setMountMsg] = useState('');

  // Add your useEffect hooks here
  useEffect(()=>{
    document.title=`Count: ${count}`
  },[count]);

  useEffect(()=>{
    setMountMsg("Component is mounted!")
  })
  return (
    <div>
      <h2 id="count">Count : ${count}</h2>
      <button id="increment" onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <p id="mounted">{mountMsg}</p>
    </div>
  );
}