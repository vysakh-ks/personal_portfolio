import { useState } from 'react'
// import './App.css'
import Navbar from './components/navbar'
import Hero from './components/hero'
import About from './components/about'
import Skills from './components/skills'
import Projects from './components/project'
import Contact from './components/contact'
import Footer from './components/footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="bg-[#0B1120] text-white min-h-screen">
      <Navbar/>

      <Hero />

      <About />

      <Skills />

      <Projects />

      <Contact />

      <Footer />

    </div>
  )
}

export default App
