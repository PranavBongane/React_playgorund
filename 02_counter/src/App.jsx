import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

  let [counter, setCounter] = useState(10)
  // let counter = 5
  const addValue = () => {
    console.log('value added', Math.random())
    counter = counter + 1;
    setCounter(counter)
    console.log(counter)
  }

  const removeValue = () => {
    console.log('value added', Math.random())
    counter = counter - 1;
    setCounter(counter)
    console.log(counter)
  }
  return (
    <>
      <h1>Prana aur react</h1>
      <h2>Counter value: {counter}</h2>

      <button
        onClick={addValue}>Add Value</button>
      <br />
      <button onClick={removeValue}>Remove value</button>
      <p>futter:{counter}</p>
    </>
  )
}

export default App
