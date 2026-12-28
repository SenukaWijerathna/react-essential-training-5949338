import './App.css'
import man from './images/man.png'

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

function Main({dishes}) {
  return (
    <>
      <img src={man} height={250} alt="man" />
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
  return (
    <div>
      <Header name="Alex" year={new Date().getFullYear()}/>
      <Main dishes={dishObjects}/>
    </div>
  );
}

export default App
