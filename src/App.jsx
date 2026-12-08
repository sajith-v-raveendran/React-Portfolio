import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from './pages/Navbar'
import Home from './pages/Home'
import Works from './pages/Works'
import Projects from './pages/Projects'
import About from './pages/About'
import Footer from './pages/Footer'

function App() {

  return (
    <div className="min-h-screen bg-gray-100">
      
        <Navbar/>
        <Home/>
        <Works/>
        <Projects/>
        <About/>
        <Footer/>

    </div>
  )
}

export default App
