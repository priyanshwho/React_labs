// // Inline handler
// <button onClick={() => alert('clicked!')}>Click</button>

// // Named handler
// function handleClick() { alert('clicked!'); }
// <button onClick={handleClick}>Click</button>

// // With event object
// <input onChange={(e) => setValue(e.target.value)} />

function App() {
  const [inputValue, setInputValue] = useState('');
  const [items, setItems] = useState([]);
function handlechange(e) {
  setInputValue(e.target.value)
}
function handleadd(){
  setItems([...items,inputValue]);
  setInputValue("");
}
  return (
    <div>
      {/* Add input, button, and list here */}
      <input 
        id="item-input"
        value={inputValue}
          onChange={handlechange}
        />

    <button id="add-btn" onClick={handleadd} >
      add to list
    </button>

    <ul id="item-list">
    {items.map((item,index)=>(
      <li key={index}>{item}</li>
              ))}
    </ul>
    </div>
  );
}
