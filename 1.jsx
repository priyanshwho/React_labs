// JSX Basics
// JSX looks like HTML but lives inside JavaScript. 
// Under the hood, <h1>Hello</h1> becomes 
// React.createElement('h1', null, 'Hello').

function App() {
  // Add your state here
const year=2026
  return (
    <div>
      <h1>Hello, React!</h1>
      <p>{year}</p>
      <p className="subtitle">anything</p>
    </div>
  );
}