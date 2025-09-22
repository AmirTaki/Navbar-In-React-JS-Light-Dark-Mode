import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar/Navbar'

function App() {
  const current_theme = localStorage.getItem('')
  const [theme, setTheme]  =  useState('light')
  return (
    <div className={`container ${theme}`}>
      <Navbar theme = {theme} setTheme = {setTheme}/>
    </div>
  )
}

export default App
