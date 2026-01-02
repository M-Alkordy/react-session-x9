import { useState } from 'react'
import './App.css'
import Card from './components/Card/Card'
import State from './components/State/State'
import { title } from './style'
import NavBar from './components/NavBar/NavBar'
import Effcect from './components/Effcect/Effcect'
import Ref from './components/Ref/Ref'

function App() {
  const [count , setCount] = useState(0)
  const cards = [
    {
        image : "/assets/img/react.svg",
        title : "react js",
        description : "react description",
        price : 250,
        show : true
    },
    {
        image : "/assets/img/vite.svg",
        title : "vite js",
        description : "vite description",
        price : 300,
        show : true
    }
  ]
/* list rendering */
  return (
    <>
{/*       <h1 style={title}>hello world</h1>
      <p>my name is mohammed</p>
      {cards.map((card , index) => {
        return (
          <Card key={index} image={card.image} price={card.price} title={card.title} description={card.description} show={card.show} />
        )
      })} */}

      {/* <NavBar />

      <p>{count}</p>
      <State changeCount={setCount}/> */}

      {/* <Effcect /> */}
      <Ref />
    </>
  )
}

export default App
