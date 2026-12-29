import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Products from './sections/Products'
import Specials from './sections/specials'
import SectionHeading from './components/SectionHeadings'

import productImg from './assets/product-img.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  
  return (
    <>
      <Navbar/>
        <main id="home">
          <Hero/>
          <About/>
          <Products/>
          <Specials/>
        </main>
      <Footer/>
    </>
  )
}

export default App
