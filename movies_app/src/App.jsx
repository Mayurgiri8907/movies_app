import { useState } from 'react'
import Home from './components/Home'
import './App.css'
// import Singlecard from './components/Singlecard'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Home/>
      {/* <Singlecard/> */}
    </>
  )
}

export default App
