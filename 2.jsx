// Components & Props
// Components are the building blocks of React. 
// A component is just a function that returns JSX. 
// Props let you pass data from a parent component to a child.

function App() {
  // Add your state here
const UserCard=({name,role})=>{
  return(
    
  <div className="user-card">
    <h2>{name}</h2>
    <p>{role}</p>
  </div>
  )
}
  return (
    <div>
      <UserCard name="Alice" role="Developer"/>
      <UserCard name="Bob" role="Designer"/>
      {/* <userCard></userCard> */}
    </div>
  );
}

