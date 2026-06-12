import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import Header from "./components/Header";
import Hero from "./components/Hero";
import Results from "./components/Results";
import HappySmilers from "./components/HappySmilers"
import Faq from "./components/Faq";
import Footer from "./components/Footer";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
       <Hero />
      <Results />
      <HappySmilers />
      <Faq />
      <Footer />
    </>
  )
}

export default App
