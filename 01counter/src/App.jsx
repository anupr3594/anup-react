import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {

  const[counter , setcounter] = useState(15)
  // let counter = 5 
  
  const addValue = () =>{
    console.log("clicked", counter)
    // counter = counter + 1;
    setcounter(counter + 1)
    
  }

  const removevalue = () =>{
    setcounter(counter - 1);
  }

  return (
    <>
      <h1>COUNTER</h1>
      <h2>Countervalue:= {counter}</h2>

      <button
      onClick={addValue}>Add Value</button>
      <br/>
      <button
      onClick={removevalue}>Remove value</button>
      <p></p>
    </>
  )
}

export default App
