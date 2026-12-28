import { useEffect,useReducer } from 'react';
import './App.css'
// import man from './images/man.png'

function Header({name, year}) {
  return (
    <header>
    <h1>{name}'s Kitchen</h1>
    <p>Copyright {year}</p>
    </header>
  );
}

const items=[
  "Mac and Cheese",
  "Salmon",
  "Tofu",
  "VegeRice"
];

const dishObjects=items.map((dish,i)=>({
  id: i,
  title: dish
}))

function Main({dishes, openStatus, toggle}) {
  return (
    <>
    <div>
      <button onClick={console.log(toggle)}>Open/Close</button>
      <h2>
        Welcome to this beautiful restaurant! {openStatus ? "Open":"Closed"}
      </h2>
    </div>
      {/* <img src={man} height={250} alt="man" /> */}
      <ul>
        {
          dishes.map((dish)=>(
            <li key={dish.id} style={{listStyle: "none", fontWeight: "bold"}}>{dish.title}</li>
          ))
        }
      </ul>
    </>
  )
}

function App() {
  const [status,toggle]=useReducer((status)=>!status, true);

  useEffect(()=> {
    console.log(`The restaurant is ${status?"open":"closed"}`)
  },[status])
  return (
    <>
      <h1>
        The restaurant is currently{" "}
        {status? "open":"closed"}.
      </h1>
      <button onClick={toggle} 
                        style={{padding: "1rem", marginInline: "42%", borderRadius:"1rem"}}
                        >{status?"Close":"Open"} Restaurant</button>
      <Header name="Alex" year={new Date().getFullYear()}/>
      <Main
        dishes={dishObjects} 
        openStatus={status}
        onStatus={toggle}
      />
    </>
  );
}

export default App
