import { useState } from 'react'
import Navbar from './components/Navbar';
import Side from "./components/Side";


import './App.css'

function App() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      <Navbar onToggle={() => setIsOpen(!isOpen)} />
      <Side isOpen={isOpen} />
      
    </>
  )
}

export default App
