import React from 'react'
import Navbar from './components/Navbar/Navbarr';
import Hero from './components/Hero/Hero'
import About from './components/About/About';
import Project from './components/projects/project';
import Contact from './components/Contact/Contact';
import Footer from './components/footer/Footer'




const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <About />
      <Project />
      <Contact />
      <Footer/>
    </div>
  )
}

export default App