import { useState } from 'react'
import './App.css'
import { Tebra } from './Tebra'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Tebra></Tebra>
    </>
  )
}

export default App
